import {
  RENDER_H, RENDER_W, SOFTWARE_RE, cubesCamera, sceneParams, sceneTime, type GpuBackend, type SceneId,
} from "./common";
import { WG_BLUR, WG_CUBES, WG_PARTICLES, WG_POST, WG_RAYMARCH } from "./shaders";

/*
 * TypeScript's DOM library doesn't ship WebGPU types and this project adds no
 * dependencies, so these are the few shapes this file needs and nothing more.
 */
interface GpuTextureView { readonly __view?: never }
interface GpuTexture { createView(): GpuTextureView; destroy(): void }
interface GpuBuffer { destroy(): void }
interface GpuBindGroup { readonly __bg?: never }
interface GpuBindGroupLayout { readonly __bgl?: never }
interface GpuSampler { readonly __s?: never }
interface GpuShaderModule { getCompilationInfo?: () => Promise<{ messages: { type: string; message: string; lineNum: number }[] }> }
interface GpuPipeline { getBindGroupLayout(i: number): GpuBindGroupLayout }
interface GpuPass {
  setPipeline(p: GpuPipeline): void;
  setBindGroup(i: number, g: GpuBindGroup): void;
  draw(vertices: number, instances?: number): void;
  end(): void;
}
interface GpuEncoder { beginRenderPass(desc: object): GpuPass; finish(): object }
interface GpuQueue {
  writeBuffer(b: GpuBuffer, offset: number, data: BufferSource): void;
  submit(cmds: object[]): void;
  onSubmittedWorkDone(): Promise<void>;
}
interface GpuDevice {
  queue: GpuQueue;
  lost: Promise<{ reason?: string; message: string }>;
  createShaderModule(d: { code: string }): GpuShaderModule;
  createRenderPipeline(d: object): GpuPipeline;
  createBuffer(d: { size: number; usage: number }): GpuBuffer;
  createTexture(d: object): GpuTexture;
  createSampler(d: object): GpuSampler;
  createBindGroup(d: { layout: GpuBindGroupLayout; entries: object[] }): GpuBindGroup;
  createCommandEncoder(): GpuEncoder;
  pushErrorScope(filter: string): void;
  popErrorScope(): Promise<{ message: string } | null>;
  destroy(): void;
}
interface GpuAdapter {
  info?: { vendor?: string; architecture?: string; device?: string; description?: string };
  isFallbackAdapter?: boolean;
  requestDevice(d?: object): Promise<GpuDevice>;
}
interface GpuRoot {
  requestAdapter(o?: object): Promise<GpuAdapter | null>;
  getPreferredCanvasFormat(): string;
}
interface GpuCanvasContext {
  configure(d: object): void;
  unconfigure(): void;
  getCurrentTexture(): GpuTexture;
}

/* GPUBufferUsage / GPUTextureUsage flag values from the WebGPU specification. */
const BUFFER_UNIFORM = 0x40, BUFFER_COPY_DST = 0x08;
const TEXTURE_BINDING = 0x04, RENDER_ATTACHMENT = 0x10;

export function webgpuRoot(): GpuRoot | null {
  if (typeof navigator === "undefined") return null;
  const g = (navigator as Navigator & { gpu?: GpuRoot }).gpu;
  return g && typeof g.requestAdapter === "function" ? g : null;
}

interface Resources {
  device: GpuDevice;
  renderer: string | null;
  software: boolean;
  depth: GpuTexture;
  texA: GpuTexture;
  texB: GpuTexture;
  viewA: GpuTextureView;
  viewB: GpuTextureView;
  depthView: GpuTextureView;
  ubMain: GpuBuffer;
  ubBlur: GpuBuffer;
  ubPost: GpuBuffer;
  cubes: GpuPipeline;
  raymarch: GpuPipeline;
  particles: GpuPipeline;
  blur: GpuPipeline;
  post: GpuPipeline;
  bgCubes: GpuBindGroup;
  bgRaymarch: GpuBindGroup;
  bgParticles: GpuBindGroup;
  bgBlur: GpuBindGroup;
  bgPost: GpuBindGroup;
}

async function build(gpu: GpuRoot, ctx: GpuCanvasContext): Promise<Resources> {
  const adapter = await gpu.requestAdapter({ powerPreference: "high-performance" });
  if (!adapter) throw new Error("WebGPU is present but returned no adapter.");
  const device = await adapter.requestDevice();
  const format = gpu.getPreferredCanvasFormat();
  ctx.configure({ device, format, alphaMode: "opaque" });

  device.pushErrorScope("validation");
  const mod = (code: string) => device.createShaderModule({ code });
  const pipeline = (code: string, targetFormat: string, opts: { depth?: boolean; additive?: boolean } = {}) => {
    const m = mod(code);
    return device.createRenderPipeline({
      layout: "auto",
      vertex: { module: m, entryPoint: "vs" },
      fragment: {
        module: m,
        entryPoint: "fs",
        targets: [
          opts.additive
            ? {
                format: targetFormat,
                blend: {
                  color: { srcFactor: "one", dstFactor: "one", operation: "add" },
                  alpha: { srcFactor: "one", dstFactor: "one", operation: "add" },
                },
              }
            : { format: targetFormat },
        ],
      },
      primitive: { topology: "triangle-list", cullMode: "none" },
      ...(opts.depth ? { depthStencil: { format: "depth24plus", depthWriteEnabled: true, depthCompare: "less" } } : {}),
    });
  };
  const size = [RENDER_W, RENDER_H];
  const depth = device.createTexture({ size, format: "depth24plus", usage: RENDER_ATTACHMENT });
  const texA = device.createTexture({ size, format: "rgba8unorm", usage: RENDER_ATTACHMENT | TEXTURE_BINDING });
  const texB = device.createTexture({ size, format: "rgba8unorm", usage: RENDER_ATTACHMENT | TEXTURE_BINDING });
  const viewA = texA.createView();
  const viewB = texB.createView();
  const sampler = device.createSampler({ magFilter: "linear", minFilter: "linear", addressModeU: "clamp-to-edge", addressModeV: "clamp-to-edge" });
  /* mat4 + 2 × vec4 = 96 bytes. One buffer per pass that needs different values in the same frame. */
  const ub = () => device.createBuffer({ size: 96, usage: BUFFER_UNIFORM | BUFFER_COPY_DST });
  const ubMain = ub(), ubBlur = ub(), ubPost = ub();

  const cubes = pipeline(WG_CUBES, format, { depth: true });
  const raymarch = pipeline(WG_RAYMARCH, format);
  const particles = pipeline(WG_PARTICLES, "rgba8unorm", { additive: true });
  const blur = pipeline(WG_BLUR, "rgba8unorm");
  const post = pipeline(WG_POST, format);
  const bg = (p: GpuPipeline, entries: object[]) => device.createBindGroup({ layout: p.getBindGroupLayout(0), entries });
  const res: Resources = {
    device,
    renderer: null,
    software: false,
    depth, texA, texB, viewA, viewB, depthView: depth.createView(),
    ubMain, ubBlur, ubPost,
    cubes, raymarch, particles, blur, post,
    bgCubes: bg(cubes, [{ binding: 0, resource: { buffer: ubMain } }]),
    bgRaymarch: bg(raymarch, [{ binding: 0, resource: { buffer: ubMain } }]),
    bgParticles: bg(particles, [{ binding: 0, resource: { buffer: ubMain } }]),
    bgBlur: bg(blur, [{ binding: 0, resource: { buffer: ubBlur } }, { binding: 1, resource: sampler }, { binding: 2, resource: viewA }]),
    bgPost: bg(post, [{ binding: 0, resource: { buffer: ubPost } }, { binding: 1, resource: sampler }, { binding: 2, resource: viewA }, { binding: 3, resource: viewB }]),
  };
  const err = await device.popErrorScope();
  if (err) {
    device.destroy();
    throw new Error("WebGPU rejected the benchmark shaders: " + err.message.slice(0, 300));
  }
  const info = adapter.info;
  if (info) {
    const name = info.description || [info.vendor, info.architecture, info.device].filter(Boolean).join(" ");
    res.renderer = name || null;
  }
  res.software = !!adapter.isFallbackAdapter || (!!res.renderer && SOFTWARE_RE.test(res.renderer));
  return res;
}

/** WebGPU back end. Rejects if there is no adapter or the pipelines fail validation. */
export async function createWebGPUBackend(canvas: HTMLCanvasElement): Promise<GpuBackend> {
  const gpu = webgpuRoot();
  if (!gpu) throw new Error("WebGPU isn't available in this browser.");
  canvas.width = RENDER_W;
  canvas.height = RENDER_H;
  const ctx = canvas.getContext("webgpu") as unknown as GpuCanvasContext | null;
  if (!ctx) throw new Error("The browser refused a WebGPU canvas context.");

  let res = await build(gpu, ctx);
  let lost = false;
  let destroyed = false;
  const uniforms = new Float32Array(24);

  const write = (buf: GpuBuffer, vp: Float32Array | null, eye: number[], a: number[]) => {
    if (vp) uniforms.set(vp, 0);
    uniforms.set(eye, 16);
    uniforms.set(a, 20);
    res.device.queue.writeBuffer(buf, 0, uniforms);
  };

  const backend: GpuBackend = {
    api: "webgpu",
    renderer: res.renderer,
    software: res.software,
    onLost: null,
    isLost: () => lost,
    draw(scene: SceneId, time: number, load: number) {
      if (lost || destroyed) return;
      const t = sceneTime(time);
      const prm = sceneParams(scene, load);
      const device = res.device;
      const enc = device.createCommandEncoder();
      const canvasView = ctx.getCurrentTexture().createView();
      if (scene === "cubes") {
        const cam = cubesCamera(t, prm.extent, true);
        write(res.ubMain, cam.vp, [cam.eye[0], cam.eye[1], cam.eye[2], t], [prm.extent, 0, prm.cols, prm.count]);
        const pass = enc.beginRenderPass({
          colorAttachments: [{ view: canvasView, clearValue: { r: 0.03, g: 0.04, b: 0.07, a: 1 }, loadOp: "clear", storeOp: "store" }],
          depthStencilAttachment: { view: res.depthView, depthClearValue: 1, depthLoadOp: "clear", depthStoreOp: "discard" },
        });
        pass.setPipeline(res.cubes);
        pass.setBindGroup(0, res.bgCubes);
        pass.draw(36, prm.count);
        pass.end();
      } else if (scene === "raymarch") {
        write(res.ubMain, null, [0, 0, 0, t], [RENDER_W, RENDER_H, prm.steps, prm.shadowSteps]);
        const pass = enc.beginRenderPass({ colorAttachments: [{ view: canvasView, loadOp: "clear", storeOp: "store", clearValue: { r: 0, g: 0, b: 0, a: 1 } }] });
        pass.setPipeline(res.raymarch);
        pass.setBindGroup(0, res.bgRaymarch);
        pass.draw(3);
        pass.end();
      } else {
        write(res.ubMain, null, [0, 0, 0, t], [RENDER_W, RENDER_H, 0, prm.count]);
        write(res.ubBlur, null, [0, 0, 0, t], [RENDER_W, RENDER_H, 1 / RENDER_W, 0]);
        write(res.ubPost, null, [0, 0, 0, t], [RENDER_W, RENDER_H, 0, 1 / RENDER_H]);
        const black = { r: 0, g: 0, b: 0, a: 1 };
        let pass = enc.beginRenderPass({ colorAttachments: [{ view: res.viewA, loadOp: "clear", storeOp: "store", clearValue: black }] });
        pass.setPipeline(res.particles);
        pass.setBindGroup(0, res.bgParticles);
        pass.draw(6, prm.count);
        pass.end();
        pass = enc.beginRenderPass({ colorAttachments: [{ view: res.viewB, loadOp: "clear", storeOp: "store", clearValue: black }] });
        pass.setPipeline(res.blur);
        pass.setBindGroup(0, res.bgBlur);
        pass.draw(3);
        pass.end();
        pass = enc.beginRenderPass({ colorAttachments: [{ view: canvasView, loadOp: "clear", storeOp: "store", clearValue: black }] });
        pass.setPipeline(res.post);
        pass.setBindGroup(0, res.bgPost);
        pass.draw(3);
        pass.end();
      }
      device.queue.submit([enc.finish()]);
    },
    finish() {
      if (lost || destroyed) return Promise.resolve();
      /* Resolves when the GPU has completed every command submitted so far. A lost device just resolves. */
      return res.device.queue.onSubmittedWorkDone().catch(() => undefined);
    },
    async recover(timeoutMs: number) {
      if (destroyed) return false;
      if (!lost) return true;
      const deadline = performance.now() + timeoutMs;
      /* The old device is gone for good: ask for a new adapter and device and rebuild everything. */
      for (;;) {
        try {
          const next = await build(gpu, ctx);
          if (destroyed) {
            next.device.destroy();
            return false;
          }
          res = next;
          lost = false;
          watch(next.device);
          return true;
        } catch {
          if (destroyed || performance.now() + 500 > deadline) return false;
          await new Promise((r) => setTimeout(r, 500));
        }
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      try {
        res.depth.destroy();
        res.texA.destroy();
        res.texB.destroy();
        res.ubMain.destroy();
        res.ubBlur.destroy();
        res.ubPost.destroy();
        res.device.destroy();
        ctx.unconfigure();
      } catch {
        /* already gone */
      }
    },
  };

  function watch(device: GpuDevice) {
    void device.lost.then((info) => {
      /* "destroyed" is our own clean-up; anything else is a real loss. */
      if (destroyed || device !== res.device || info.reason === "destroyed") return;
      lost = true;
      backend.onLost?.(info.message || "The WebGPU device was lost.");
    });
  }
  watch(res.device);
  return backend;
}
