/* Types, scene parameters and camera math shared by the WebGL 2 and WebGPU back ends. */

export type GpuApi = "webgpu" | "webgl2";
export type ApiChoice = "auto" | GpuApi;
export type SceneId = "cubes" | "particles" | "raymarch";

/** Every scene renders at this fixed internal resolution, whatever the window size. */
export const RENDER_W = 1920;
export const RENDER_H = 1080;

export interface SceneInfo {
  id: SceneId;
  name: string;
  detail: string;
}

export const SCENES: SceneInfo[] = [
  { id: "cubes", name: "Instanced geometry", detail: "250,000 lit, animated cubes (3 million triangles) with a depth buffer." },
  { id: "particles", name: "Particles and post-processing", detail: "300,000 blended particles, then a two-pass 25-tap blur and tone mapping." },
  { id: "raymarch", name: "Ray-marched scene", detail: "96 distance-field steps per pixel plus soft shadows and ambient occlusion." },
];

export const API_LABEL: Record<GpuApi, string> = { webgpu: "WebGPU", webgl2: "WebGL 2" };

/** Work per frame for a scene at a load multiplier (1 = the benchmark's standard load). */
export function sceneParams(scene: SceneId, load: number) {
  const l = Math.max(0.05, load);
  if (scene === "cubes") {
    const count = Math.max(64, Math.round(250000 * l));
    const cols = Math.ceil(Math.sqrt(count));
    return { count, cols, extent: cols * 1.15, steps: 0, shadowSteps: 0 };
  }
  if (scene === "particles") return { count: Math.max(64, Math.round(300000 * l)), cols: 0, extent: 0, steps: 0, shadowSteps: 0 };
  return { count: 0, cols: 0, extent: 0, steps: Math.max(8, Math.round(96 * l)), shadowSteps: Math.max(4, Math.round(24 * l)) };
}

export interface GpuBackend {
  readonly api: GpuApi;
  /** GPU name as this context reports it, if it reports one. */
  readonly renderer: string | null;
  /** True when the context is a CPU rasteriser (SwiftShader, llvmpipe, WARP ...). */
  readonly software: boolean;
  /** Draw one frame. `time` is scene time in seconds; `load` scales the work (1 = standard). */
  draw(scene: SceneId, time: number, load: number): void;
  /** Resolves once the GPU has finished everything drawn so far. */
  finish(): Promise<void>;
  /** True after the context or device has been lost. */
  isLost(): boolean;
  /** Called at most once per loss. */
  onLost: ((reason: string) => void) | null;
  /**
   * After a loss: wait for the browser to give the context back and rebuild
   * every resource. Resolves false if that doesn't happen in time.
   */
  recover(timeoutMs: number): Promise<boolean>;
  destroy(): void;
}

export const SOFTWARE_RE = /swiftshader|llvmpipe|software|basic render|warp|softpipe/i;

/* ---------- Minimal column-major 4×4 math ---------- */

export function perspective(fovY: number, aspect: number, near: number, far: number, zeroToOne: boolean): Float32Array {
  const f = 1 / Math.tan(fovY / 2);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[11] = -1;
  if (zeroToOne) {
    /* WebGPU clip space: z from 0 to 1. */
    m[10] = far / (near - far);
    m[14] = (far * near) / (near - far);
  } else {
    /* WebGL clip space: z from -1 to 1. */
    m[10] = (far + near) / (near - far);
    m[14] = (2 * far * near) / (near - far);
  }
  return m;
}

export function lookAt(eye: number[], target: number[]): Float32Array {
  let fx = eye[0] - target[0], fy = eye[1] - target[1], fz = eye[2] - target[2];
  const fl = Math.hypot(fx, fy, fz) || 1;
  fx /= fl; fy /= fl; fz /= fl;
  /* right = up × forward, with up = +Y */
  let rx = fz, ry = 0, rz = -fx;
  const rl = Math.hypot(rx, ry, rz) || 1;
  rx /= rl; ry /= rl; rz /= rl;
  const ux = fy * rz - fz * ry, uy = fz * rx - fx * rz, uz = fx * ry - fy * rx;
  const m = new Float32Array(16);
  m[0] = rx; m[1] = ux; m[2] = fx;
  m[4] = ry; m[5] = uy; m[6] = fy;
  m[8] = rz; m[9] = uz; m[10] = fz;
  m[12] = -(rx * eye[0] + ry * eye[1] + rz * eye[2]);
  m[13] = -(ux * eye[0] + uy * eye[1] + uz * eye[2]);
  m[14] = -(fx * eye[0] + fy * eye[1] + fz * eye[2]);
  m[15] = 1;
  return m;
}

export function multiply(a: Float32Array, b: Float32Array): Float32Array {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return o;
}

/** Camera for the cube field: a slow orbit that keeps the whole field in view. */
export function cubesCamera(time: number, extent: number, zeroToOne: boolean): { vp: Float32Array; eye: number[] } {
  const ang = time * 0.07;
  const eye = [Math.cos(ang) * extent * 0.6, extent * 0.2, Math.sin(ang) * extent * 0.6];
  const proj = perspective((55 * Math.PI) / 180, RENDER_W / RENDER_H, Math.max(0.5, extent * 0.004), extent * 4, zeroToOne);
  return { vp: multiply(proj, lookAt(eye, [0, -extent * 0.03, 0])), eye };
}

/** Scene time wraps hourly so shader math keeps its precision in very long stress runs. */
export function sceneTime(seconds: number): number {
  return seconds % 3600;
}
