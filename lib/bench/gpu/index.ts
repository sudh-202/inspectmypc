import { API_LABEL, type ApiChoice, type GpuApi, type GpuBackend } from "./common";
import { createWebGLBackend } from "./webgl";
import { createWebGPUBackend, webgpuRoot } from "./webgpu";
import { errorMessage } from "../util";

export * from "./common";

export interface BackendHandle {
  backend: GpuBackend;
  canvas: HTMLCanvasElement;
  /** Set when the first-choice API could not be used and another one was. */
  note: string | null;
}

function newCanvas(mount: HTMLElement): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.setAttribute("aria-label", "Benchmark render output");
  c.setAttribute("role", "img");
  c.style.cssText = "display:block;width:100%;height:auto;aspect-ratio:16/9";
  mount.replaceChildren(c);
  return c;
}

/**
 * Create a canvas inside `mount` and a rendering back end for it.
 * "auto" prefers WebGPU and falls back to WebGL 2. A canvas can only ever
 * hold one kind of context, so each attempt gets a fresh canvas.
 */
export async function createBackend(choice: ApiChoice, mount: HTMLElement): Promise<BackendHandle> {
  const order: GpuApi[] = choice === "auto" ? (webgpuRoot() ? ["webgpu", "webgl2"] : ["webgl2"]) : [choice];
  let note: string | null = null;
  let lastError: unknown = null;
  for (const api of order) {
    const canvas = newCanvas(mount);
    try {
      const backend = api === "webgpu" ? await createWebGPUBackend(canvas) : createWebGLBackend(canvas);
      return { backend, canvas, note };
    } catch (e) {
      lastError = e;
      mount.replaceChildren();
      if (order.length > 1 && api !== order[order.length - 1]) note = `${API_LABEL[api]} could not start (${errorMessage(e)}), so this run used ${API_LABEL[order[order.length - 1]]}.`;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("No GPU rendering API is available in this browser.");
}

export function releaseBackend(h: BackendHandle | null, mount: HTMLElement | null) {
  if (!h) return;
  h.backend.onLost = null;
  h.backend.destroy();
  if (mount && h.canvas.parentNode === mount) mount.replaceChildren();
}
