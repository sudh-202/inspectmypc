import {
  RENDER_H, RENDER_W, SOFTWARE_RE, cubesCamera, sceneParams, sceneTime, type GpuBackend, type SceneId,
} from "./common";
import {
  GL_BLUR_FS, GL_CUBES_FS, GL_CUBES_VS, GL_FULLSCREEN_VS, GL_PARTICLES_FS, GL_PARTICLES_VS, GL_POST_FS, GL_RAYMARCH_FS,
} from "./shaders";

interface Prog {
  p: WebGLProgram;
  vp: WebGLUniformLocation | null;
  eye: WebGLUniformLocation | null;
  a: WebGLUniformLocation | null;
  tex: WebGLUniformLocation | null;
  tex2: WebGLUniformLocation | null;
}

interface Resources {
  cubes: Prog;
  raymarch: Prog;
  particles: Prog;
  blur: Prog;
  post: Prog;
  vao: WebGLVertexArrayObject | null;
  texA: WebGLTexture;
  texB: WebGLTexture;
  fbA: WebGLFramebuffer;
  fbB: WebGLFramebuffer;
}

function compile(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader {
  const s = gl.createShader(type);
  if (!s) throw new Error("WebGL could not create a shader.");
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    const log = gl.getShaderInfoLog(s) || "unknown error";
    gl.deleteShader(s);
    throw new Error("Shader failed to compile: " + log.slice(0, 300));
  }
  return s;
}

function program(gl: WebGL2RenderingContext, vs: string, fs: string): Prog {
  const p = gl.createProgram();
  if (!p) throw new Error("WebGL could not create a program.");
  const v = compile(gl, gl.VERTEX_SHADER, vs);
  const f = compile(gl, gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
    const log = gl.getProgramInfoLog(p) || "unknown error";
    gl.deleteProgram(p);
    throw new Error("Shader program failed to link: " + log.slice(0, 300));
  }
  const u = (n: string) => gl.getUniformLocation(p, n);
  return { p, vp: u("u_vp"), eye: u("u_eye"), a: u("u_a"), tex: u("u_tex"), tex2: u("u_tex2") };
}

function target(gl: WebGL2RenderingContext): { tex: WebGLTexture; fb: WebGLFramebuffer } {
  const tex = gl.createTexture();
  const fb = gl.createFramebuffer();
  if (!tex || !fb) throw new Error("WebGL could not create a render target.");
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, RENDER_W, RENDER_H);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && !gl.isContextLost()) {
    throw new Error("WebGL could not set up an off-screen render target.");
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { tex, fb };
}

function build(gl: WebGL2RenderingContext): Resources {
  const a = target(gl);
  const b = target(gl);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  return {
    cubes: program(gl, GL_CUBES_VS, GL_CUBES_FS),
    raymarch: program(gl, GL_FULLSCREEN_VS, GL_RAYMARCH_FS),
    particles: program(gl, GL_PARTICLES_VS, GL_PARTICLES_FS),
    blur: program(gl, GL_FULLSCREEN_VS, GL_BLUR_FS),
    post: program(gl, GL_FULLSCREEN_VS, GL_POST_FS),
    vao,
    texA: a.tex, fbA: a.fb, texB: b.tex, fbB: b.fb,
  };
}

/** WebGL 2 back end. Throws if the context or any shader can't be created. */
export function createWebGLBackend(canvas: HTMLCanvasElement): GpuBackend {
  canvas.width = RENDER_W;
  canvas.height = RENDER_H;
  const ctx = canvas.getContext("webgl2", {
    alpha: false, antialias: false, depth: true, stencil: false, premultipliedAlpha: false,
    preserveDrawingBuffer: false, powerPreference: "high-performance",
  });
  if (!ctx) throw new Error("WebGL 2 isn't available. Check that hardware acceleration is turned on in the browser settings.");
  const gl: WebGL2RenderingContext = ctx;

  let rendererName: string | null = null;
  try {
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    rendererName = (dbg ? (gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) as string) : null) || (gl.getParameter(gl.RENDERER) as string) || null;
  } catch {
    rendererName = null;
  }

  let res: Resources = build(gl);
  let lost = false;
  let destroyed = false;
  let restoredWaiters: ((ok: boolean) => void)[] = [];
  const px = new Uint8Array(4);

  const backend: GpuBackend = {
    api: "webgl2",
    renderer: rendererName,
    software: !!rendererName && SOFTWARE_RE.test(rendererName),
    onLost: null,
    isLost: () => lost || gl.isContextLost(),
    draw(scene: SceneId, time: number, load: number) {
      if (lost || destroyed || gl.isContextLost()) return;
      const t = sceneTime(time);
      const prm = sceneParams(scene, load);
      gl.viewport(0, 0, RENDER_W, RENDER_H);
      if (scene === "cubes") {
        const cam = cubesCamera(t, prm.extent, false);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.disable(gl.BLEND);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LESS);
        gl.depthMask(true);
        gl.clearColor(0.03, 0.04, 0.07, 1);
        gl.clearDepth(1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(res.cubes.p);
        gl.uniformMatrix4fv(res.cubes.vp, false, cam.vp);
        gl.uniform4f(res.cubes.eye, cam.eye[0], cam.eye[1], cam.eye[2], t);
        gl.uniform4f(res.cubes.a, prm.extent, 0, prm.cols, prm.count);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, prm.count);
      } else if (scene === "raymarch") {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.disable(gl.BLEND);
        gl.disable(gl.DEPTH_TEST);
        gl.useProgram(res.raymarch.p);
        gl.uniform4f(res.raymarch.eye, 0, 0, 0, t);
        gl.uniform4f(res.raymarch.a, RENDER_W, RENDER_H, prm.steps, prm.shadowSteps);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else {
        gl.disable(gl.DEPTH_TEST);
        /* Pass 1: additive particles into target A. */
        gl.bindFramebuffer(gl.FRAMEBUFFER, res.fbA);
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.useProgram(res.particles.p);
        gl.uniform4f(res.particles.eye, 0, 0, 0, t);
        gl.uniform4f(res.particles.a, RENDER_W, RENDER_H, 0, prm.count);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, prm.count);
        gl.disable(gl.BLEND);
        /* Pass 2: horizontal blur of A into B. */
        gl.bindFramebuffer(gl.FRAMEBUFFER, res.fbB);
        gl.useProgram(res.blur.p);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, res.texA);
        gl.uniform1i(res.blur.tex, 0);
        gl.uniform4f(res.blur.a, RENDER_W, RENDER_H, 1 / RENDER_W, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        /* Pass 3: vertical blur of B, added to A, tone mapped to the canvas. */
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(res.post.p);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, res.texB);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, res.texA);
        gl.uniform1i(res.post.tex, 0);
        gl.uniform1i(res.post.tex2, 1);
        gl.uniform4f(res.post.a, RENDER_W, RENDER_H, 0, 1 / RENDER_H);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, null);
      }
    },
    finish() {
      /* Reading one pixel back makes the driver complete every queued draw before it returns. */
      if (!lost && !destroyed && !gl.isContextLost()) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      }
      return Promise.resolve();
    },
    recover(timeoutMs: number) {
      if (destroyed) return Promise.resolve(false);
      if (!lost && !gl.isContextLost()) return Promise.resolve(true);
      return new Promise<boolean>((resolve) => {
        let timer = 0;
        const done = (ok: boolean) => {
          window.clearTimeout(timer);
          resolve(ok);
        };
        timer = window.setTimeout(() => {
          restoredWaiters = restoredWaiters.filter((w) => w !== done);
          resolve(false);
        }, timeoutMs);
        restoredWaiters.push(done);
      });
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      restoredWaiters.forEach((w) => w(false));
      restoredWaiters = [];
      /* Hand the context back straight away instead of waiting for garbage collection. */
      try {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        /* already lost */
      }
    },
  };

  function onContextLost(e: Event) {
    /* preventDefault tells the browser we will handle a restored context. */
    e.preventDefault();
    if (lost || destroyed) return;
    lost = true;
    backend.onLost?.("The WebGL context was lost.");
  }
  function onContextRestored() {
    if (destroyed) return;
    let ok = true;
    try {
      res = build(gl);
      lost = false;
    } catch {
      ok = false;
    }
    const waiters = restoredWaiters;
    restoredWaiters = [];
    waiters.forEach((w) => w(ok));
  }
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  return backend;
}
