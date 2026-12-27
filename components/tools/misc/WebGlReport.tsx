"use client";

import { useEffect, useState } from "react";
import { Panel, Stat, Row, Badge, Note, Button } from "@/components/ui";
import { CopyTextButton, Skeleton, downloadText } from "./common";

/* ---------------- Data model ---------------- */

interface ParamRow { group: string; name: string; value: string }
interface PrecisionRow { shader: string; type: string; text: string }

interface GlReport {
  version: 1 | 2;
  supported: boolean;
  /** True when a context with failIfMajorPerformanceCaveat was refused although a normal one worked. */
  perfCaveat: boolean | null;
  vendor: string | null;
  renderer: string | null;
  unmaskedVendor: string | null;
  unmaskedRenderer: string | null;
  debugInfoExposed: boolean;
  versionString: string | null;
  shadingLanguage: string | null;
  antialias: boolean | null;
  params: ParamRow[];
  msaaCounts: string | null;
  precision: PrecisionRow[];
  extensions: string[];
  anisotropy: number | null;
  astcProfiles: string[] | null;
}

type GlAny = WebGLRenderingContext | WebGL2RenderingContext;
type Consts = Record<string, number>;

/** [group, label, constant name on the context]. Constants missing on the context are skipped. */
const PARAMS_COMMON: [string, string, string][] = [
  ["Textures", "Max texture size", "MAX_TEXTURE_SIZE"],
  ["Textures", "Max cube map size", "MAX_CUBE_MAP_TEXTURE_SIZE"],
  ["Textures", "Texture units (fragment)", "MAX_TEXTURE_IMAGE_UNITS"],
  ["Textures", "Texture units (vertex)", "MAX_VERTEX_TEXTURE_IMAGE_UNITS"],
  ["Textures", "Texture units (combined)", "MAX_COMBINED_TEXTURE_IMAGE_UNITS"],
  ["Framebuffers", "Max renderbuffer size", "MAX_RENDERBUFFER_SIZE"],
  ["Framebuffers", "Max viewport", "MAX_VIEWPORT_DIMS"],
  ["Framebuffers", "Default framebuffer samples", "SAMPLES"],
  ["Framebuffers", "Depth bits", "DEPTH_BITS"],
  ["Framebuffers", "Stencil bits", "STENCIL_BITS"],
  ["Vertex stage", "Max vertex attributes", "MAX_VERTEX_ATTRIBS"],
  ["Vertex stage", "Max vertex uniform vectors", "MAX_VERTEX_UNIFORM_VECTORS"],
  ["Fragment stage", "Max varying vectors", "MAX_VARYING_VECTORS"],
  ["Fragment stage", "Max fragment uniform vectors", "MAX_FRAGMENT_UNIFORM_VECTORS"],
  ["Rasterisation", "Aliased line width range", "ALIASED_LINE_WIDTH_RANGE"],
  ["Rasterisation", "Aliased point size range", "ALIASED_POINT_SIZE_RANGE"],
  ["Rasterisation", "Subpixel bits", "SUBPIXEL_BITS"],
];

const PARAMS_GL2: [string, string, string][] = [
  ["Textures", "Max 3D texture size", "MAX_3D_TEXTURE_SIZE"],
  ["Textures", "Max array texture layers", "MAX_ARRAY_TEXTURE_LAYERS"],
  ["Textures", "Max texture LOD bias", "MAX_TEXTURE_LOD_BIAS"],
  ["Textures", "Min texel offset", "MIN_PROGRAM_TEXEL_OFFSET"],
  ["Textures", "Max texel offset", "MAX_PROGRAM_TEXEL_OFFSET"],
  ["Framebuffers", "Max draw buffers", "MAX_DRAW_BUFFERS"],
  ["Framebuffers", "Max colour attachments", "MAX_COLOR_ATTACHMENTS"],
  ["Framebuffers", "Max MSAA samples", "MAX_SAMPLES"],
  ["Vertex stage", "Max vertex uniform components", "MAX_VERTEX_UNIFORM_COMPONENTS"],
  ["Vertex stage", "Max vertex uniform blocks", "MAX_VERTEX_UNIFORM_BLOCKS"],
  ["Vertex stage", "Max vertex output components", "MAX_VERTEX_OUTPUT_COMPONENTS"],
  ["Vertex stage", "Max element index", "MAX_ELEMENT_INDEX"],
  ["Vertex stage", "Max elements indices", "MAX_ELEMENTS_INDICES"],
  ["Vertex stage", "Max elements vertices", "MAX_ELEMENTS_VERTICES"],
  ["Fragment stage", "Max fragment uniform components", "MAX_FRAGMENT_UNIFORM_COMPONENTS"],
  ["Fragment stage", "Max fragment uniform blocks", "MAX_FRAGMENT_UNIFORM_BLOCKS"],
  ["Fragment stage", "Max fragment input components", "MAX_FRAGMENT_INPUT_COMPONENTS"],
  ["Fragment stage", "Max varying components", "MAX_VARYING_COMPONENTS"],
  ["Uniform buffers", "Max combined uniform blocks", "MAX_COMBINED_UNIFORM_BLOCKS"],
  ["Uniform buffers", "Max uniform buffer bindings", "MAX_UNIFORM_BUFFER_BINDINGS"],
  ["Uniform buffers", "Max uniform block size", "MAX_UNIFORM_BLOCK_SIZE"],
  ["Uniform buffers", "Uniform buffer offset alignment", "UNIFORM_BUFFER_OFFSET_ALIGNMENT"],
  ["Uniform buffers", "Max combined vertex uniform components", "MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS"],
  ["Uniform buffers", "Max combined fragment uniform components", "MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS"],
  ["Transform feedback", "Interleaved components", "MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS"],
  ["Transform feedback", "Separate attributes", "MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS"],
  ["Transform feedback", "Separate components", "MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS"],
];

function fmtVal(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "number") return Number.isInteger(v) ? v.toLocaleString("en-US") : String(Math.round(v * 1000) / 1000);
  if (ArrayBuffer.isView(v)) return Array.from(v as unknown as ArrayLike<number>).map((n) => fmtVal(n)).join(" to ");
  return String(v);
}

interface ExtInfo { name: string; what: string; v1: boolean; v2: boolean; core2?: boolean }

/** Commonly used extensions. `core2` means WebGL 2 builds it in, so it is not listed there (Khronos WebGL 2.0 spec). */
const COMMON_EXTS: ExtInfo[] = [
  { name: "ANGLE_instanced_arrays", what: "Instanced drawing", v1: true, v2: true, core2: true },
  { name: "EXT_blend_minmax", what: "MIN and MAX blend equations", v1: true, v2: true, core2: true },
  { name: "EXT_frag_depth", what: "Write depth from fragment shaders", v1: true, v2: true, core2: true },
  { name: "EXT_shader_texture_lod", what: "Explicit texture LOD in shaders", v1: true, v2: true, core2: true },
  { name: "EXT_sRGB", what: "sRGB textures and framebuffers", v1: true, v2: true, core2: true },
  { name: "OES_element_index_uint", what: "32-bit index buffers", v1: true, v2: true, core2: true },
  { name: "OES_fbo_render_mipmap", what: "Render to mipmap levels", v1: true, v2: true, core2: true },
  { name: "OES_standard_derivatives", what: "dFdx / dFdy in shaders", v1: true, v2: true, core2: true },
  { name: "OES_texture_float", what: "32-bit float textures", v1: true, v2: true, core2: true },
  { name: "OES_texture_half_float", what: "16-bit float textures", v1: true, v2: true, core2: true },
  { name: "OES_texture_half_float_linear", what: "Linear filtering of 16-bit float", v1: true, v2: true, core2: true },
  { name: "OES_vertex_array_object", what: "Vertex array objects", v1: true, v2: true, core2: true },
  { name: "WEBGL_depth_texture", what: "Depth textures", v1: true, v2: true, core2: true },
  { name: "WEBGL_draw_buffers", what: "Multiple render targets", v1: true, v2: true, core2: true },
  { name: "OES_texture_float_linear", what: "Linear filtering of 32-bit float", v1: true, v2: true },
  { name: "EXT_color_buffer_half_float", what: "Render to 16-bit float", v1: true, v2: true },
  { name: "WEBGL_color_buffer_float", what: "Render to 32-bit float (WebGL 1)", v1: true, v2: false },
  { name: "EXT_color_buffer_float", what: "Render to float formats (WebGL 2)", v1: false, v2: true },
  { name: "EXT_float_blend", what: "Blend into 32-bit float targets", v1: true, v2: true },
  { name: "EXT_texture_filter_anisotropic", what: "Anisotropic filtering", v1: true, v2: true },
  { name: "EXT_texture_norm16", what: "16-bit normalised textures", v1: false, v2: true },
  { name: "EXT_disjoint_timer_query", what: "GPU timing queries (WebGL 1)", v1: true, v2: false },
  { name: "EXT_disjoint_timer_query_webgl2", what: "GPU timing queries (WebGL 2)", v1: false, v2: true },
  { name: "KHR_parallel_shader_compile", what: "Compile shaders without blocking", v1: true, v2: true },
  { name: "OES_draw_buffers_indexed", what: "Per-target blend state", v1: false, v2: true },
  { name: "OVR_multiview2", what: "Multiview rendering for VR", v1: false, v2: true },
  { name: "WEBGL_clip_cull_distance", what: "Clip and cull distances", v1: false, v2: true },
  { name: "WEBGL_multi_draw", what: "Batched draw calls", v1: true, v2: true },
  { name: "WEBGL_provoking_vertex", what: "Provoking vertex control", v1: false, v2: true },
  { name: "WEBGL_compressed_texture_s3tc", what: "S3TC / DXT compressed textures", v1: true, v2: true },
  { name: "WEBGL_compressed_texture_s3tc_srgb", what: "S3TC with sRGB", v1: true, v2: true },
  { name: "EXT_texture_compression_bptc", what: "BPTC (BC6H / BC7) textures", v1: true, v2: true },
  { name: "EXT_texture_compression_rgtc", what: "RGTC (BC4 / BC5) textures", v1: true, v2: true },
  { name: "WEBGL_compressed_texture_etc", what: "ETC2 / EAC textures", v1: true, v2: true },
  { name: "WEBGL_compressed_texture_etc1", what: "ETC1 textures", v1: true, v2: true },
  { name: "WEBGL_compressed_texture_astc", what: "ASTC textures", v1: true, v2: true },
  { name: "WEBGL_compressed_texture_pvrtc", what: "PVRTC textures", v1: true, v2: true },
  { name: "WEBGL_debug_renderer_info", what: "Unmasked vendor and renderer", v1: true, v2: true },
  { name: "WEBGL_debug_shaders", what: "Translated shader source", v1: true, v2: true },
  { name: "WEBGL_lose_context", what: "Force and restore context loss", v1: true, v2: true },
];

/* ---------------- Gathering ---------------- */

function gatherOne(version: 1 | 2): GlReport {
  const out: GlReport = {
    version, supported: false, perfCaveat: null, vendor: null, renderer: null, unmaskedVendor: null, unmaskedRenderer: null,
    debugInfoExposed: false, versionString: null, shadingLanguage: null, antialias: null, params: [], msaaCounts: null,
    precision: [], extensions: [], anisotropy: null, astcProfiles: null,
  };
  let gl: GlAny | null = null;
  try {
    const c = document.createElement("canvas");
    gl = (version === 2 ? c.getContext("webgl2") : c.getContext("webgl") ?? c.getContext("experimental-webgl")) as GlAny | null;
  } catch { /* blocked */ }
  if (!gl) return out;
  out.supported = true;

  try {
    const c2 = document.createElement("canvas");
    const strict = c2.getContext(version === 2 ? "webgl2" : "webgl", { failIfMajorPerformanceCaveat: true });
    out.perfCaveat = !strict;
    (strict as GlAny | null)?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch { /* leave null */ }

  const consts = gl as unknown as Consts;
  const get = (p: number): unknown => { try { return gl!.getParameter(p); } catch { return null; } };
  out.vendor = (get(gl.VENDOR) as string) ?? null;
  out.renderer = (get(gl.RENDERER) as string) ?? null;
  out.versionString = (get(gl.VERSION) as string) ?? null;
  out.shadingLanguage = (get(gl.SHADING_LANGUAGE_VERSION) as string) ?? null;
  out.antialias = gl.getContextAttributes()?.antialias ?? null;
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  if (dbg) {
    out.debugInfoExposed = true;
    out.unmaskedVendor = (get(dbg.UNMASKED_VENDOR_WEBGL) as string) || null;
    out.unmaskedRenderer = (get(dbg.UNMASKED_RENDERER_WEBGL) as string) || null;
  }

  const list = version === 2 ? [...PARAMS_COMMON, ...PARAMS_GL2] : PARAMS_COMMON;
  for (const [group, name, key] of list) {
    const c = consts[key];
    if (typeof c !== "number") continue;
    const v = get(c);
    if (v == null) continue;
    out.params.push({ group, name, value: fmtVal(v) });
  }
  if (version === 1) {
    const db = gl.getExtension("WEBGL_draw_buffers") as (Record<string, number> & object) | null;
    if (db) {
      out.params.push({ group: "Framebuffers", name: "Max draw buffers", value: fmtVal(get(db.MAX_DRAW_BUFFERS_WEBGL)) });
      out.params.push({ group: "Framebuffers", name: "Max colour attachments", value: fmtVal(get(db.MAX_COLOR_ATTACHMENTS_WEBGL)) });
    }
  }
  const an = gl.getExtension("EXT_texture_filter_anisotropic");
  if (an) {
    out.anisotropy = get(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number;
    out.params.push({ group: "Textures", name: "Max anisotropy", value: `${out.anisotropy}x` });
  }
  if (version === 2) {
    try {
      const g2 = gl as WebGL2RenderingContext;
      const s = g2.getInternalformatParameter(g2.RENDERBUFFER, g2.RGBA8, g2.SAMPLES) as Int32Array | null;
      out.msaaCounts = s && s.length ? Array.from(s).sort((a, b) => a - b).join(", ") : "none";
    } catch { /* leave null */ }
  }

  for (const [sName, sType] of [["Vertex", gl.VERTEX_SHADER], ["Fragment", gl.FRAGMENT_SHADER]] as const) {
    for (const [tName, tType] of [
      ["Low float", gl.LOW_FLOAT], ["Medium float", gl.MEDIUM_FLOAT], ["High float", gl.HIGH_FLOAT],
      ["Low int", gl.LOW_INT], ["Medium int", gl.MEDIUM_INT], ["High int", gl.HIGH_INT],
    ] as const) {
      const f = gl.getShaderPrecisionFormat(sType, tType);
      let text = "Not reported";
      if (f) {
        text = tName.endsWith("float")
          ? `2^${f.rangeMin} to 2^${f.rangeMax}, ${f.precision} bit mantissa`
          : `2^${f.rangeMin} to 2^${f.rangeMax}`;
        if (f.rangeMin === 0 && f.rangeMax === 0 && f.precision === 0) text = "Not supported";
      }
      out.precision.push({ shader: sName, type: tName, text });
    }
  }

  out.extensions = [...(gl.getSupportedExtensions() ?? [])].sort();
  const astc = gl.getExtension("WEBGL_compressed_texture_astc") as { getSupportedProfiles?: () => string[] } | null;
  if (astc?.getSupportedProfiles) out.astcProfiles = astc.getSupportedProfiles();

  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return out;
}

interface Gathered { v1: GlReport; v2: GlReport; ua: string; at: string }

function gather(): Gathered {
  return { v1: gatherOne(1), v2: gatherOne(2), ua: navigator.userAgent, at: new Date().toISOString() };
}

/* ---------------- Derived views ---------------- */

type ExtState = "yes" | "core" | "no";

function extState(r: GlReport, e: ExtInfo): ExtState {
  if (r.extensions.includes(e.name)) return "yes";
  if (r.version === 2 && e.core2) return "core";
  return "no";
}

interface FeatureRow { label: string; state: ExtState; detail?: string; hint?: string }

function features(r: GlReport): FeatureRow[] {
  const has = (n: string) => r.extensions.includes(n);
  const v2 = r.version === 2;
  const yn = (b: boolean): ExtState => (b ? "yes" : "no");
  const rows: FeatureRow[] = [
    { label: "Anisotropic filtering", state: yn(has("EXT_texture_filter_anisotropic")), detail: r.anisotropy ? `up to ${r.anisotropy}x` : undefined },
    { label: "Float textures (sampling)", state: v2 ? "core" : yn(has("OES_texture_float")) },
    { label: "Float texture linear filtering", state: yn(has("OES_texture_float_linear")) },
    { label: "Half-float textures", state: v2 ? "core" : yn(has("OES_texture_half_float")) },
    { label: "Render to float textures", state: yn(has(v2 ? "EXT_color_buffer_float" : "WEBGL_color_buffer_float")) },
    { label: "Render to half-float textures", state: yn(has("EXT_color_buffer_half_float") || (v2 && has("EXT_color_buffer_float"))) },
    { label: "S3TC / DXT compression", state: yn(has("WEBGL_compressed_texture_s3tc")), hint: "Desktop GPUs" },
    { label: "BPTC (BC6H / BC7)", state: yn(has("EXT_texture_compression_bptc")), hint: "Desktop GPUs" },
    { label: "RGTC (BC4 / BC5)", state: yn(has("EXT_texture_compression_rgtc")), hint: "Desktop GPUs" },
    { label: "ETC2 / EAC compression", state: yn(has("WEBGL_compressed_texture_etc")), hint: "Mobile GPUs" },
    { label: "ETC1 compression", state: yn(has("WEBGL_compressed_texture_etc1")), hint: "Mobile GPUs" },
    { label: "ASTC compression", state: yn(has("WEBGL_compressed_texture_astc")), detail: r.astcProfiles?.length ? r.astcProfiles.join(", ").toUpperCase() : undefined, hint: "Mobile GPUs, Apple silicon" },
    { label: "PVRTC compression", state: yn(has("WEBGL_compressed_texture_pvrtc")), hint: "PowerVR GPUs" },
  ];
  return rows;
}

function stateBadge(s: ExtState) {
  return s === "yes" ? <Badge tone="ok">Supported</Badge> : s === "core" ? <Badge tone="accent">Built in</Badge> : <Badge tone="neutral">Not supported</Badge>;
}

function reportText(g: Gathered): string {
  const lines: string[] = ["WebGL report from InspectMyPC (inspectmypc.com/webgl-report/)", `Generated: ${g.at}`, `User agent: ${g.ua}`, ""];
  for (const r of [g.v1, g.v2]) {
    lines.push(`=== WebGL ${r.version} ===`);
    if (!r.supported) { lines.push("Not available in this browser or with the current settings.", ""); continue; }
    lines.push(`Vendor (masked): ${r.vendor ?? "n/a"}`, `Renderer (masked): ${r.renderer ?? "n/a"}`);
    lines.push(`Vendor (unmasked): ${r.unmaskedVendor ?? "not exposed"}`, `Renderer (unmasked): ${r.unmaskedRenderer ?? "not exposed"}`);
    lines.push(`Version: ${r.versionString ?? "n/a"}`, `Shading language: ${r.shadingLanguage ?? "n/a"}`);
    if (r.perfCaveat != null) lines.push(`Major performance caveat: ${r.perfCaveat ? "yes (browser treats this as slow or software rendering)" : "no"}`);
    if (r.msaaCounts) lines.push(`MSAA sample counts (RGBA8 renderbuffer): ${r.msaaCounts}`);
    lines.push("", "Parameters:");
    for (const p of r.params) lines.push(`  ${p.name}: ${p.value}`);
    lines.push("", "Shader precision:");
    for (const p of r.precision) lines.push(`  ${p.shader} ${p.type}: ${p.text}`);
    lines.push("", "Features:");
    for (const f of features(r)) lines.push(`  ${f.label}: ${f.state === "yes" ? "supported" : f.state === "core" ? "built in" : "not supported"}${f.detail ? ` (${f.detail})` : ""}`);
    lines.push("", `Extensions (${r.extensions.length}):`);
    for (const e of r.extensions) lines.push(`  ${e}`);
    const missing = COMMON_EXTS.filter((e) => (r.version === 2 ? e.v2 : e.v1) && extState(r, e) === "no").map((e) => e.name);
    lines.push("", `Common extensions not supported (${missing.length}):`);
    for (const e of missing) lines.push(`  ${e}`);
    lines.push("");
  }
  return lines.join("\n");
}

/* ---------------- UI ---------------- */

function groupBy<T>(items: T[], key: (t: T) => string): [string, T[]][] {
  const m = new Map<string, T[]>();
  for (const i of items) { const k = key(i); m.set(k, [...(m.get(k) ?? []), i]); }
  return Array.from(m.entries());
}

function VersionView({ r }: { r: GlReport }) {
  if (!r.supported) {
    return (
      <Note tone="bad">
        <strong>WebGL {r.version} is not available.</strong>{" "}The browser refused to create a context. Check that hardware acceleration is on in the browser settings, update the graphics driver and restart the browser. See the guide below.
      </Note>
    );
  }
  const common = COMMON_EXTS.filter((e) => (r.version === 2 ? e.v2 : e.v1));
  const commonNames = new Set(COMMON_EXTS.map((e) => e.name));
  const other = r.extensions.filter((e) => !commonNames.has(e));
  const supportedCount = common.filter((e) => extState(r, e) !== "no").length;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Renderer and version">
          <dl>
            <Row label="Vendor (masked)" value={<span className="text-xs">{r.vendor ?? "—"}</span>} />
            <Row label="Renderer (masked)" value={<span className="text-xs">{r.renderer ?? "—"}</span>} />
            <Row label="Vendor (unmasked)" value={<span className="text-xs">{r.debugInfoExposed ? (r.unmaskedVendor ?? "—") : "Not exposed by this browser"}</span>} />
            <Row label="Renderer (unmasked)" value={<span className="text-xs">{r.debugInfoExposed ? (r.unmaskedRenderer ?? "—") : "Not exposed by this browser"}</span>} />
            <Row label="Version" value={<span className="text-xs">{r.versionString ?? "—"}</span>} />
            <Row label="Shading language" value={<span className="text-xs">{r.shadingLanguage ?? "—"}</span>} />
            <Row label="Default antialiasing" value={r.antialias == null ? null : r.antialias ? "Granted" : "Not granted"} />
            <Row label="Major performance caveat" value={r.perfCaveat == null ? "Not tested" : r.perfCaveat ? "Yes" : "No"} />
            {r.msaaCounts && <Row label="MSAA sample counts (RGBA8)" value={r.msaaCounts} />}
          </dl>
          {r.perfCaveat && (
            <div className="mt-3"><Note tone="warn">A context that refuses slow renderers could not be created, while a normal one could. That usually means the browser is falling back to software rendering.</Note></div>
          )}
        </Panel>
        <Panel title="Features">
          <dl>
            {features(r).map((f) => (
              <Row
                key={f.label}
                label={<span title={f.hint}>{f.label}</span>}
                mono={false}
                value={<span className="inline-flex flex-wrap items-center justify-end gap-2">{f.detail && <span className="font-mono text-xs text-muted">{f.detail}</span>}{stateBadge(f.state)}</span>}
              />
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">&quot;Built in&quot; means WebGL 2 includes the feature in its core, so no extension is listed for it. Compressed formats depend on the GPU: desktop cards expose the S3TC and BPTC family, phones and Apple silicon expose ETC2 and ASTC.</p>
        </Panel>
      </div>

      <Panel title={`Limits (${r.params.length} values)`}>
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
          {groupBy(r.params, (p) => p.group).map(([group, items]) => (
            <div key={group}>
              <p className="mb-1 text-xs font-medium text-muted">{group}</p>
              <dl>{items.map((p) => <Row key={p.name} label={p.name} value={p.value} />)}</dl>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Shader precision">
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
          {["Vertex", "Fragment"].map((s) => (
            <div key={s}>
              <p className="mb-1 text-xs font-medium text-muted">{s} shader</p>
              <dl>{r.precision.filter((p) => p.shader === s).map((p) => <Row key={p.type} label={p.type} value={<span className="text-xs">{p.text}</span>} />)}</dl>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">Ranges are powers of two. High-precision floats in the fragment shader are what most modern 3D content expects. Some older mobile GPUs report none.</p>
      </Panel>

      <Panel title={`Common extensions: ${supportedCount} of ${common.length} available`} actions={<span className="text-xs text-muted">{r.extensions.length} exposed in total</span>}>
        <div className="grid gap-x-8 md:grid-cols-2">
          {common.map((e) => (
            <div key={e.name} className="flex items-center justify-between gap-3 border-b border-line py-2">
              <div className="min-w-0">
                <p className="break-all font-mono text-xs">{e.name}</p>
                <p className="text-xs text-muted">{e.what}</p>
              </div>
              <span className="shrink-0">{stateBadge(extState(r, e))}</span>
            </div>
          ))}
        </div>
        {other.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 text-xs font-medium text-muted">Other extensions this browser exposes ({other.length})</p>
            <div className="flex flex-wrap gap-1.5">
              {other.map((e) => <span key={e} className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px]">{e}</span>)}
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}

export function WebGlReport() {
  const [data, setData] = useState<Gathered | null>(null);
  const [tab, setTab] = useState<1 | 2>(2);
  const [run, setRun] = useState(0);

  useEffect(() => {
    // Defer so the skeleton paints first; context creation can take a moment on some machines.
    const t = setTimeout(() => {
      const g = gather();
      setData(g);
      setTab(g.v2.supported ? 2 : 1);
    }, 30);
    return () => clearTimeout(t);
  }, [run]);

  if (!data) return <Skeleton h={420} />;
  const active = tab === 2 ? data.v2 : data.v1;
  const best = data.v2.supported ? data.v2 : data.v1;
  const name = best.unmaskedRenderer ?? best.renderer;
  return (
    <div className="space-y-4">
      {!data.v1.supported && !data.v2.supported ? (
        <Note tone="bad"><strong>WebGL is not available in this browser.</strong> Neither WebGL 1 nor WebGL 2 could create a context. The usual causes are hardware acceleration switched off, an outdated graphics driver, or a GPU on the browser&apos;s blocklist.</Note>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="WebGL 2" value={data.v2.supported ? "Available" : "Not available"} />
          <Stat label="WebGL 1" value={data.v1.supported ? "Available" : "Not available"} />
          <Stat label="Renderer" value={<span className="text-sm">{name ?? "—"}</span>} sub={best.debugInfoExposed ? "Unmasked" : "As reported (may be masked)"} />
          <Stat label="Extensions exposed" value={`${data.v1.extensions.length} / ${data.v2.extensions.length}`} sub="WebGL 1 / WebGL 2" />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="WebGL version" className="inline-flex rounded-lg border border-line bg-surface p-1">
          {([2, 1] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={tab === v}
              onClick={() => setTab(v)}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${tab === v ? "bg-accent text-on-accent" : "text-muted hover:text-ink"}`}
            >
              WebGL {v}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyTextButton text={() => reportText(data)} />
          <Button variant="secondary" onClick={() => downloadText("webgl-report.txt", reportText(data))}>Download .txt</Button>
          <Button variant="secondary" onClick={() => { setData(null); setRun((n) => n + 1); }}>Run again</Button>
        </div>
      </div>

      <VersionView r={active} />
      <p className="text-xs text-muted">Everything above was read in your browser. Nothing is uploaded; the report only leaves this page if you copy or download it.</p>
    </div>
  );
}
