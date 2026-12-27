"use client";

/**
 * Browser-side device detection. Everything here reads standard Web APIs
 * locally; nothing is sent anywhere. Every field can be null when the
 * browser does not expose it, and callers must say so rather than guess.
 */

export interface UAInfo {
  os: string;
  osVersion: string | null;
  browser: string;
  browserVersion: string | null;
  engine: string;
  deviceType: "Desktop" | "Laptop or desktop" | "Tablet" | "Phone";
  architecture: string | null;
  bitness: string | null;
  model: string | null;
  mobile: boolean;
  /** True when the OS version came from Client Hints (more reliable than the UA string). */
  highEntropy: boolean;
}

type UAData = {
  brands?: { brand: string; version: string }[];
  mobile?: boolean;
  platform?: string;
  getHighEntropyValues?: (hints: string[]) => Promise<Record<string, unknown>>;
};

function nav(): Navigator & Record<string, unknown> {
  return navigator as Navigator & Record<string, unknown>;
}

export async function getUA(): Promise<UAInfo> {
  const ua = navigator.userAgent;
  let os = "Unknown";
  let osVersion: string | null = null;
  if (/Windows NT/.test(ua)) {
    os = "Windows";
    const v = ua.match(/Windows NT ([\d.]+)/)?.[1];
    osVersion = v === "10.0" ? "10 or 11" : v === "6.3" ? "8.1" : v === "6.2" ? "8" : v === "6.1" ? "7" : v ?? null;
  } else if (/CrOS/.test(ua)) {
    os = "ChromeOS";
  } else if (/Android/.test(ua)) {
    os = "Android";
    osVersion = ua.match(/Android ([\d.]+)/)?.[1] ?? null;
  } else if (/iPhone|iPad|iPod/.test(ua)) {
    os = /iPad/.test(ua) ? "iPadOS" : "iOS";
    osVersion = ua.match(/OS (\d+[_\d]*)/)?.[1]?.replace(/_/g, ".") ?? null;
  } else if (/Mac OS X|Macintosh/.test(ua)) {
    // iPadOS 13+ pretends to be a Mac; touch points give it away.
    if (navigator.maxTouchPoints > 1) {
      os = "iPadOS";
    } else {
      os = "macOS";
      // Browsers freeze this at 10.15.7, so only trust it if it's older.
      const v = ua.match(/Mac OS X (\d+[_.\d]*)/)?.[1]?.replace(/_/g, ".") ?? null;
      osVersion = v && v !== "10.15.7" ? v : null;
    }
  } else if (/Linux/.test(ua)) {
    os = "Linux";
  }

  let browser = "Unknown";
  let browserVersion: string | null = null;
  const tests: [string, RegExp][] = [
    ["Edge", /Edg(?:e|A|iOS)?\/([\d.]+)/],
    ["Opera", /(?:OPR|Opera)\/([\d.]+)/],
    ["Samsung Internet", /SamsungBrowser\/([\d.]+)/],
    ["Vivaldi", /Vivaldi\/([\d.]+)/],
    ["Yandex Browser", /YaBrowser\/([\d.]+)/],
    ["Firefox", /(?:Firefox|FxiOS)\/([\d.]+)/],
    ["Chrome", /(?:Chrome|CriOS)\/([\d.]+)/],
    ["Safari", /Version\/([\d.]+).*Safari/],
  ];
  for (const [name, re] of tests) {
    const m = ua.match(re);
    if (m) {
      browser = name;
      browserVersion = m[1];
      break;
    }
  }
  const uaData = nav().userAgentData as UAData | undefined;
  if (uaData?.brands?.some((b) => b.brand === "Brave")) browser = "Brave";

  let engine = "Unknown";
  if (/iPhone|iPad|iPod/.test(ua) || (browser === "Safari")) engine = "WebKit";
  else if (/Gecko\/|Firefox\//.test(ua)) engine = "Gecko";
  else if (/Chrome\/|Chromium/.test(ua)) engine = "Blink";
  else if (/AppleWebKit/.test(ua)) engine = "WebKit";

  const mobile = uaData?.mobile ?? /Mobi|Android.+Mobile|iPhone/.test(ua);
  let deviceType: UAInfo["deviceType"] = "Laptop or desktop";
  if (mobile) deviceType = "Phone";
  else if (/iPad|Tablet/.test(ua) || os === "iPadOS" || (os === "Android" && !/Mobile/.test(ua))) deviceType = "Tablet";

  let architecture: string | null = null;
  let bitness: string | null = null;
  let model: string | null = null;
  let highEntropy = false;
  if (uaData?.getHighEntropyValues) {
    try {
      const he = await uaData.getHighEntropyValues(["platformVersion", "architecture", "bitness", "model", "fullVersionList"]);
      highEntropy = true;
      architecture = (he.architecture as string) || null;
      bitness = (he.bitness as string) || null;
      model = (he.model as string) || null;
      const pv = he.platformVersion as string | undefined;
      if (pv && os === "Windows") {
        const major = parseInt(pv.split(".")[0], 10);
        // Microsoft: platformVersion major >= 13 means Windows 11, 1–10 means Windows 10.
        osVersion = major >= 13 ? "11" : major > 0 ? "10" : "7, 8 or 8.1";
      } else if (pv && os === "macOS") {
        osVersion = pv.split(".").slice(0, 2).join(".");
      } else if (pv && (os === "Android" || os === "ChromeOS")) {
        osVersion = pv;
      }
      const full = he.fullVersionList as { brand: string; version: string }[] | undefined;
      const match = full?.find((b) => b.brand.replace(/\s/g, "").toLowerCase().includes(browser.replace(/\s/g, "").toLowerCase()));
      if (match) browserVersion = match.version;
    } catch {
      /* hints refused: keep UA-string values */
    }
  }
  if (!architecture) {
    if (/arm64|aarch64/i.test(ua)) architecture = "arm";
    else if (/x86_64|Win64|x64|amd64|WOW64/i.test(ua)) architecture = "x86";
  }
  if (!bitness && /Win64|x64|x86_64|WOW64|amd64|aarch64|arm64/i.test(ua)) bitness = "64";

  return { os, osVersion, browser, browserVersion, engine, deviceType, architecture, bitness, model, mobile, highEntropy };
}

export interface GPUInfo {
  vendor: string | null;
  renderer: string | null;
  /** Renderer with ANGLE / driver noise stripped, e.g. "NVIDIA GeForce RTX 3060". */
  cleanName: string | null;
  webgl1: boolean;
  webgl2: boolean;
  maxTextureSize: number | null;
  maxRenderbufferSize: number | null;
  maxViewport: string | null;
  maxAnisotropy: number | null;
  extensions: number;
  shadingLanguage: string | null;
  backend: string | null; // Direct3D11, Metal, OpenGL, Vulkan …
  software: boolean;
  masked: boolean;
}

export function cleanRenderer(r: string): { name: string; backend: string | null } {
  let s = r;
  let backend: string | null = null;
  const angle = s.match(/^ANGLE \((.*)\)$/);
  if (angle) {
    const parts = angle[1].split(", ");
    // ANGLE (Vendor, Device string, Backend)
    if (parts.length >= 2) {
      s = parts[1];
      backend = parts[2] ?? null;
    } else {
      s = angle[1];
    }
  }
  s = s
    .replace(/ANGLE Metal Renderer: /, "")
    .replace(/\(0x[0-9a-f]+\)/gi, "")
    .replace(/\s(Direct3D\d+|vs_\d_\d|ps_\d_\d|D3D\d+).*$/i, "")
    .replace(/\/PCIe\/SSE2/i, "")
    .replace(/,?\s*(OpenGL|Unspecified Version).*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
  if (backend) {
    backend = backend.replace(/vs_.*$/, "").trim();
    if (/D3D11|Direct3D11/i.test(backend)) backend = "Direct3D 11";
    else if (/D3D9/i.test(backend)) backend = "Direct3D 9";
    else if (/Metal/i.test(backend)) backend = "Metal";
    else if (/Vulkan/i.test(backend)) backend = "Vulkan";
    else if (/OpenGL/i.test(backend)) backend = "OpenGL";
  } else if (/Metal/i.test(r)) backend = "Metal";
  return { name: s, backend };
}

export function getGPU(): GPUInfo {
  const out: GPUInfo = {
    vendor: null, renderer: null, cleanName: null, webgl1: false, webgl2: false, maxTextureSize: null,
    maxRenderbufferSize: null, maxViewport: null, maxAnisotropy: null, extensions: 0, shadingLanguage: null,
    backend: null, software: false, masked: false,
  };
  try {
    const c = document.createElement("canvas");
    const gl2 = c.getContext("webgl2") as WebGL2RenderingContext | null;
    out.webgl2 = !!gl2;
    const gl = (gl2 ?? c.getContext("webgl") ?? c.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return out;
    out.webgl1 = true;
    let vendor = gl.getParameter(gl.VENDOR) as string;
    let renderer = gl.getParameter(gl.RENDERER) as string;
    // Firefox already returns the (sanitised) real renderer in RENDERER and
    // deprecates the debug extension; Chromium needs the extension.
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (dbg && !/Firefox/.test(navigator.userAgent)) {
      vendor = (gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) as string) || vendor;
      renderer = (gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) as string) || renderer;
    }
    out.vendor = vendor || null;
    out.renderer = renderer || null;
    if (renderer) {
      const { name, backend } = cleanRenderer(renderer);
      out.cleanName = name;
      out.backend = backend;
    }
    out.masked = !renderer || /^(WebKit WebGL|Mozilla|Apple GPU|Generic Renderer)$/i.test(renderer.trim());
    out.software = /SwiftShader|llvmpipe|softpipe|Software|Basic Render|Microsoft Basic/i.test(renderer ?? "");
    out.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
    out.maxRenderbufferSize = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number;
    const vp = gl.getParameter(gl.MAX_VIEWPORT_DIMS) as Int32Array;
    out.maxViewport = vp ? `${vp[0]} × ${vp[1]}` : null;
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    out.maxAnisotropy = aniso ? (gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number) : null;
    out.extensions = gl.getSupportedExtensions()?.length ?? 0;
    out.shadingLanguage = gl.getParameter(gl.SHADING_LANGUAGE_VERSION) as string;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    /* WebGL blocked */
  }
  return out;
}

export type GpuClass = "software" | "integrated" | "apple" | "discrete" | "unknown";

export function classifyGpu(name: string | null): GpuClass {
  if (!name) return "unknown";
  const n = name.toLowerCase();
  if (/swiftshader|llvmpipe|softpipe|basic render|software/.test(n)) return "software";
  if (/apple m\d|apple a\d/.test(n)) return "apple";
  if (/geforce|quadro|rtx|gtx|radeon rx|radeon pro|arc a\d|arc b\d|\barc\(tm\)|firepro|tesla|radeon r9|radeon hd \d{4}/.test(n)) return "discrete";
  if (/intel|uhd|iris|hd graphics|radeon\(tm\) graphics|radeon graphics|vega \d+ graphics|adreno|mali|powervr|apple gpu|xclipse/.test(n)) return "integrated";
  return "unknown";
}

export interface ScreenInfo {
  width: number;
  height: number;
  availWidth: number;
  availHeight: number;
  dpr: number;
  physicalWidth: number;
  physicalHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  colorDepth: number;
  orientation: string | null;
  touchPoints: number;
}

export function getScreen(): ScreenInfo {
  const dpr = window.devicePixelRatio || 1;
  return {
    width: screen.width,
    height: screen.height,
    availWidth: screen.availWidth,
    availHeight: screen.availHeight,
    dpr,
    physicalWidth: Math.round(screen.width * dpr),
    physicalHeight: Math.round(screen.height * dpr),
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    colorDepth: screen.colorDepth,
    orientation: screen.orientation?.type ?? null,
    touchPoints: navigator.maxTouchPoints ?? 0,
  };
}

export interface NetInfo {
  online: boolean;
  effectiveType: string | null;
  downlink: number | null;
  rtt: number | null;
  saveData: boolean | null;
  type: string | null;
}

export function getNetwork(): NetInfo {
  const c = nav().connection as
    | { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean; type?: string }
    | undefined;
  return {
    online: navigator.onLine,
    effectiveType: c?.effectiveType ?? null,
    downlink: typeof c?.downlink === "number" ? c.downlink : null,
    rtt: typeof c?.rtt === "number" ? c.rtt : null,
    saveData: typeof c?.saveData === "boolean" ? c.saveData : null,
    type: c?.type ?? null,
  };
}

export interface BatteryInfo {
  supported: boolean;
  level: number | null; // 0..1
  charging: boolean | null;
  chargingTime: number | null; // seconds, Infinity when unknown
  dischargingTime: number | null;
}

type BatteryManagerLike = {
  level: number;
  charging: boolean;
  chargingTime: number;
  dischargingTime: number;
  addEventListener: (t: string, cb: () => void) => void;
  removeEventListener: (t: string, cb: () => void) => void;
};

export async function getBatteryManager(): Promise<BatteryManagerLike | null> {
  const fn = nav().getBattery as (() => Promise<BatteryManagerLike>) | undefined;
  if (typeof fn !== "function") return null;
  try {
    return await fn.call(navigator);
  } catch {
    return null;
  }
}

export function readBattery(b: BatteryManagerLike | null): BatteryInfo {
  if (!b) return { supported: false, level: null, charging: null, chargingTime: null, dischargingTime: null };
  return { supported: true, level: b.level, charging: b.charging, chargingTime: b.chargingTime, dischargingTime: b.dischargingTime };
}

export interface StorageInfo {
  quota: number | null;
  usage: number | null;
  persisted: boolean | null;
}

export async function getStorage(): Promise<StorageInfo> {
  try {
    if (!navigator.storage?.estimate) return { quota: null, usage: null, persisted: null };
    const e = await navigator.storage.estimate();
    const persisted = navigator.storage.persisted ? await navigator.storage.persisted() : null;
    return { quota: e.quota ?? null, usage: e.usage ?? null, persisted };
  } catch {
    return { quota: null, usage: null, persisted: null };
  }
}

export interface WebGPUInfo {
  available: boolean; // navigator.gpu exists
  adapter: boolean; // an adapter was returned
  vendor: string | null;
  architecture: string | null;
  device: string | null;
  description: string | null;
  isFallback: boolean | null;
  features: string[];
  limits: Record<string, number>;
  error: string | null;
}

export async function getWebGPU(): Promise<WebGPUInfo> {
  const out: WebGPUInfo = {
    available: false, adapter: false, vendor: null, architecture: null, device: null, description: null,
    isFallback: null, features: [], limits: {}, error: null,
  };
  const gpu = nav().gpu as { requestAdapter: (o?: unknown) => Promise<unknown> } | undefined;
  if (!gpu) return out;
  out.available = true;
  try {
    const adapter = (await gpu.requestAdapter({ powerPreference: "high-performance" })) as {
      info?: Record<string, string | boolean>;
      requestAdapterInfo?: () => Promise<Record<string, string>>;
      features: Set<string>;
      limits: Record<string, number>;
      isFallbackAdapter?: boolean;
    } | null;
    if (!adapter) return out;
    out.adapter = true;
    let info: Record<string, string | boolean> | undefined = adapter.info;
    if (!info && adapter.requestAdapterInfo) info = await adapter.requestAdapterInfo();
    out.vendor = (info?.vendor as string) || null;
    out.architecture = (info?.architecture as string) || null;
    out.device = (info?.device as string) || null;
    out.description = (info?.description as string) || null;
    out.isFallback = typeof info?.isFallbackAdapter === "boolean" ? (info.isFallbackAdapter as boolean) : adapter.isFallbackAdapter ?? null;
    out.features = Array.from(adapter.features ?? []).sort();
    const keys = [
      "maxTextureDimension2D", "maxTextureDimension3D", "maxTextureArrayLayers", "maxBindGroups",
      "maxBufferSize", "maxStorageBufferBindingSize", "maxUniformBufferBindingSize", "maxComputeWorkgroupSizeX",
      "maxComputeInvocationsPerWorkgroup", "maxComputeWorkgroupStorageSize", "maxColorAttachments", "maxVertexBuffers",
    ];
    for (const k of keys) {
      const v = adapter.limits?.[k];
      if (typeof v === "number") out.limits[k] = v;
    }
  } catch (e) {
    out.error = e instanceof Error ? e.message : String(e);
  }
  return out;
}

export function formatBytes(n: number | null | undefined): string {
  if (n == null || !isFinite(n)) return "—";
  const u = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  let v = n;
  while (v >= 1024 && i < u.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v >= 100 || i === 0 ? Math.round(v) : v.toFixed(1)} ${u[i]}`;
}

export function formatDuration(sec: number | null): string {
  if (sec == null || !isFinite(sec) || sec <= 0) return "—";
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  return h ? `${h} h ${m} min` : `${m} min`;
}

/**
 * The most memory this browser will report, in GB. Chromium 147 raised it from 8 to 32, except on Android
 * (https://developer.chrome.com/release-notes/147). A reading at the cap means "this much or more".
 */
export function memoryCap(): number {
  const ua = nav().userAgent;
  const version = Number(/Chrome\/(\d+)/.exec(ua)?.[1] ?? 0);
  return version >= 147 && !/Android/.test(ua) ? 32 : 8;
}

export function deviceMemory(): number | null {
  const m = nav().deviceMemory;
  return typeof m === "number" ? m : null;
}
