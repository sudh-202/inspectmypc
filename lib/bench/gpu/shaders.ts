/*
 * The three benchmark scenes, written twice: GLSL ES 3.00 for WebGL 2 and WGSL
 * for WebGPU. Both versions do the same math so the two back ends draw the
 * same picture and do the same amount of work per frame.
 *
 * No vertex buffers are used anywhere: cubes, quads and full-screen triangles
 * are generated from the vertex and instance index.
 *
 * Shared uniforms:
 *   vp   mat4   view-projection (cubes only)
 *   eye  vec4   xyz = camera position, w = time in seconds
 *   a    vec4   cubes:      x = field size, z = columns, w = cube count
 *               raymarch:   xy = resolution, z = march steps, w = shadow steps
 *               particles:  xy = resolution, w = particle count
 *               blur/post:  xy = resolution, zw = one-texel step for the blur
 *
 * Scene 1 "cubes": instanced cubes, four point lights plus a sun, depth test.
 *   Mostly vertex and triangle-setup work.
 * Scene 2 "particles": additive point sprites into an off-screen target, a
 *   25-tap horizontal blur, then a 25-tap vertical blur with tone mapping.
 *   Mostly blending, fill rate and texture sampling.
 * Scene 3 "raymarch": a signed-distance-field scene marched for a fixed
 *   number of steps per pixel with soft shadows and ambient occlusion.
 *   Pure per-pixel arithmetic; every pixel costs the same.
 */

/* ---------------------------------------------------------------- GLSL */

const GL_HEAD = `#version 300 es
precision highp float;
precision highp int;
`;

const GL_HASH = `
uint pcg(uint v){ uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float rnd(uint v){ return float(pcg(v) >> 8u) * (1.0 / 16777216.0); }
`;

export const GL_CUBES_VS = GL_HEAD + GL_HASH + `
uniform mat4 u_vp;
uniform vec4 u_eye;
uniform vec4 u_a;
out vec3 v_world;
flat out vec3 v_normal;
flat out vec3 v_color;
const vec2 QUAD[6] = vec2[6](vec2(-0.5, -0.5), vec2(0.5, -0.5), vec2(0.5, 0.5), vec2(-0.5, -0.5), vec2(0.5, 0.5), vec2(-0.5, 0.5));
vec3 axis(int a){ return vec3(float(a == 0), float(a == 1), float(a == 2)); }
void main(){
  int face = gl_VertexID / 6;
  int corner = gl_VertexID - face * 6;
  int ax = face / 2;
  float sgn = float(face - ax * 2) * 2.0 - 1.0;
  vec3 n = axis(ax) * sgn;
  vec2 q = QUAD[corner];
  vec3 p = n * 0.5 + axis((ax + 1) % 3) * q.x + axis((ax + 2) % 3) * q.y;
  uint id = uint(gl_InstanceID);
  int cols = int(u_a.z);
  int rows = (int(u_a.w) + cols - 1) / cols;
  int row = gl_InstanceID / cols;
  int col = gl_InstanceID - row * cols;
  float t = u_eye.w;
  float h1 = rnd(id * 3u + 1u), h2 = rnd(id * 3u + 2u), h3 = rnd(id * 3u + 3u);
  float ang = t * (0.4 + h1) + h2 * 6.2831853;
  float c = cos(ang), s = sin(ang);
  vec3 sc = vec3(0.62, 0.5 + 2.6 * h3, 0.62);
  p *= sc;
  vec3 pr = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
  vec3 nr = vec3(c * n.x + s * n.z, n.y, c * n.z - s * n.x);
  vec2 g = vec2(float(col), float(row)) - 0.5 * vec2(float(cols), float(rows));
  float wave = sin(g.x * 0.11 + t * 1.3) * cos(g.y * 0.09 - t * 0.9) * 2.2;
  vec3 world = pr + vec3(g.x * 1.15, wave + sc.y * 0.5, g.y * 1.15);
  v_world = world;
  v_normal = nr;
  v_color = 0.45 + 0.4 * cos(6.2831853 * (h1 + vec3(0.0, 0.33, 0.67)));
  gl_Position = u_vp * vec4(world, 1.0);
}`;

export const GL_CUBES_FS = GL_HEAD + `
uniform vec4 u_eye;
uniform vec4 u_a;
in vec3 v_world;
flat in vec3 v_normal;
flat in vec3 v_color;
out vec4 o;
void main(){
  float t = u_eye.w, ext = u_a.x;
  vec3 n = normalize(v_normal);
  vec3 v = normalize(u_eye.xyz - v_world);
  vec3 col = v_color * 0.07;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec3 lp = vec3(sin(t * 0.6 + fi * 1.7) * 0.33 * ext, 0.05 * ext, cos(t * 0.45 + fi * 2.3) * 0.33 * ext);
    vec3 l = lp - v_world;
    float d2 = dot(l, l);
    l *= inversesqrt(d2);
    float att = (0.02 * ext * ext) / (d2 + 0.004 * ext * ext);
    float diff = max(dot(n, l), 0.0);
    float spec = pow(max(dot(n, normalize(l + v)), 0.0), 32.0);
    vec3 lc = 0.55 + 0.45 * cos(vec3(0.0, 2.1, 4.2) + fi * 1.3);
    col += (v_color * diff + spec * 0.4) * lc * att;
  }
  col += v_color * max(dot(n, normalize(vec3(0.4, 0.8, 0.3))), 0.0) * 0.4;
  col = col / (1.0 + col);
  o = vec4(pow(col, vec3(0.4545)), 1.0);
}`;

/** Full-screen triangle; v_uv is 0..1 with (0,0) at the bottom-left. */
export const GL_FULLSCREEN_VS = GL_HEAD + `
out vec2 v_uv;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

export const GL_RAYMARCH_FS = GL_HEAD + `
uniform vec4 u_eye;
uniform vec4 u_a;
out vec4 o;
float map(vec3 p, float t){
  float ground = p.y + 1.0;
  vec2 cell = floor((p.xz + 2.0) / 4.0);
  vec3 q = vec3(p.x + 2.0 - 4.0 * floor((p.x + 2.0) / 4.0) - 2.0, p.y, p.z + 2.0 - 4.0 * floor((p.z + 2.0) / 4.0) - 2.0);
  float ph = cell.x * 1.7 + cell.y * 2.3;
  q.y -= 0.35 * sin(t * 1.2 + ph);
  float sph = length(q) - 0.85;
  float tor = length(vec2(length(q.xz) - 1.35, q.y)) - 0.16;
  float box = length(max(abs(q - vec3(0.0, 1.5 + 0.2 * sin(t + ph), 0.0)) - vec3(0.28), vec3(0.0))) - 0.05;
  float k = 0.45;
  float h = clamp(0.5 + 0.5 * (ground - sph) / k, 0.0, 1.0);
  float d = mix(ground, sph, h) - k * h * (1.0 - h);
  return min(d, min(tor, box));
}
void main(){
  vec2 res = u_a.xy;
  float t = u_eye.w;
  vec2 uv = (gl_FragCoord.xy * 2.0 - res) / res.y;
  vec3 ro = vec3(sin(t * 0.15) * 6.0, 2.2 + 0.6 * sin(t * 0.23), t * 1.5);
  vec3 ta = ro + vec3(sin(t * 0.1) * 0.6, -0.55, 1.0);
  vec3 f = normalize(ta - ro);
  vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), f));
  vec3 u = cross(f, r);
  vec3 rd = normalize(uv.x * r + uv.y * u + 1.6 * f);
  int steps = int(u_a.z);
  int ssteps = int(u_a.w);
  /* Fixed step count with no early exit, so every pixel costs the same on every frame. */
  float d = 0.0;
  for (int i = 0; i < steps; i++) { d = min(d + map(ro + rd * d, t) * 0.8, 60.0); }
  vec3 p = ro + rd * d;
  vec2 e = vec2(0.002, -0.002);
  vec3 n = normalize(e.xyy * map(p + e.xyy, t) + e.yyx * map(p + e.yyx, t) + e.yxy * map(p + e.yxy, t) + e.xxx * map(p + e.xxx, t));
  vec3 l = normalize(vec3(0.6, 0.75, -0.35));
  float sh = 1.0, st = 0.05;
  for (int i = 0; i < ssteps; i++) {
    float h = map(p + n * 0.01 + l * st, t);
    sh = min(sh, 10.0 * h / st);
    st += clamp(h, 0.03, 0.5);
  }
  sh = clamp(sh, 0.0, 1.0);
  float ao = 0.0, sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hr = 0.02 + 0.11 * float(i);
    ao += (hr - map(p + n * hr, t)) * sca;
    sca *= 0.75;
  }
  ao = clamp(1.0 - 1.6 * ao, 0.0, 1.0);
  float diff = max(dot(n, l), 0.0);
  vec3 base = 0.5 + 0.35 * cos(vec3(0.0, 1.2, 2.4) + p.x * 0.25 + p.z * 0.25);
  float chk = floor(p.x) + floor(p.z);
  vec3 gcol = vec3(0.3 + 0.1 * (chk - 2.0 * floor(chk / 2.0)));
  base = mix(base, gcol, step(p.y, -0.97));
  vec3 col = base * (0.2 * ao + diff * sh) + pow(max(dot(reflect(rd, n), l), 0.0), 24.0) * sh * 0.35;
  col = mix(col, vec3(0.55, 0.66, 0.8), 1.0 - exp(-0.0009 * d * d));
  o = vec4(pow(max(col, vec3(0.0)), vec3(0.4545)), 1.0);
}`;

export const GL_PARTICLES_VS = GL_HEAD + GL_HASH + `
uniform vec4 u_eye;
uniform vec4 u_a;
out vec2 v_q;
flat out vec3 v_color;
const vec2 QUAD[6] = vec2[6](vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, 1.0));
void main(){
  vec2 q = QUAD[gl_VertexID];
  uint id = uint(gl_InstanceID);
  float h1 = rnd(id * 4u + 1u), h2 = rnd(id * 4u + 2u), h3 = rnd(id * 4u + 3u), h4 = rnd(id * 4u + 4u);
  float t = u_eye.w;
  float r = 0.15 + 1.6 * sqrt(h1);
  float a = h2 * 6.2831853 + t * (0.25 + 0.5 * h3) / (0.35 + r);
  float y = (h4 - 0.5) * 0.5 * (1.0 + r) + 0.15 * sin(t * 0.7 + h1 * 40.0);
  vec3 pos = vec3(cos(a) * r, y, sin(a) * r);
  vec3 pv = vec3(pos.x, pos.y * 0.906 - pos.z * 0.423, pos.y * 0.423 + pos.z * 0.906);
  float w = 1.75 / (3.2 + pv.z);
  float aspect = u_a.y / u_a.x;
  vec2 c = pv.xy * w;
  vec2 off = q * (0.015 + 0.025 * h3) * w;
  v_q = q;
  v_color = (0.5 + 0.5 * cos(6.2831853 * (h1 * 0.6 + vec3(0.0, 0.33, 0.67)))) * (0.012 + 0.022 * h4);
  gl_Position = vec4((c.x + off.x) * aspect, c.y + off.y, 0.0, 1.0);
}`;

export const GL_PARTICLES_FS = GL_HEAD + `
in vec2 v_q;
flat in vec3 v_color;
out vec4 o;
void main(){
  float d = dot(v_q, v_q);
  float a = exp(-3.5 * d) * step(d, 1.0);
  o = vec4(v_color * a, 1.0);
}`;

export const GL_BLUR_FS = GL_HEAD + `
uniform sampler2D u_tex;
uniform vec4 u_a;
in vec2 v_uv;
out vec4 o;
void main(){
  vec3 s = vec3(0.0);
  float ws = 0.0;
  for (int i = -12; i <= 12; i++) {
    float fi = float(i);
    float w = exp(-fi * fi / 72.0);
    s += texture(u_tex, v_uv + u_a.zw * fi * 1.5).rgb * w;
    ws += w;
  }
  o = vec4(s / ws, 1.0);
}`;

export const GL_POST_FS = GL_HEAD + `
uniform sampler2D u_tex;
uniform sampler2D u_tex2;
uniform vec4 u_a;
in vec2 v_uv;
out vec4 o;
void main(){
  vec3 s = vec3(0.0);
  float ws = 0.0;
  for (int i = -12; i <= 12; i++) {
    float fi = float(i);
    float w = exp(-fi * fi / 72.0);
    s += texture(u_tex2, v_uv + u_a.zw * fi * 1.5).rgb * w;
    ws += w;
  }
  vec3 col = texture(u_tex, v_uv).rgb + (s / ws) * 1.2;
  col = 1.0 - exp(-col * 1.6);
  vec2 q = v_uv - 0.5;
  col *= 1.0 - dot(q, q) * 0.9;
  col += vec3(0.012, 0.014, 0.03);
  o = vec4(pow(col, vec3(0.4545)), 1.0);
}`;

/* ---------------------------------------------------------------- WGSL */

const WG_UNIFORMS = `
struct U { vp: mat4x4f, eye: vec4f, a: vec4f };
@group(0) @binding(0) var<uniform> u: U;
`;

const WG_HASH = `
fn pcg(v: u32) -> u32 { let s = v * 747796405u + 2891336453u; let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
fn rnd(v: u32) -> f32 { return f32(pcg(v) >> 8u) * (1.0 / 16777216.0); }
`;

export const WG_CUBES = WG_UNIFORMS + WG_HASH + `
struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) @interpolate(flat) normal: vec3f,
  @location(2) @interpolate(flat) color: vec3f,
};
fn axis(a: i32) -> vec3f { return vec3f(f32(a == 0), f32(a == 1), f32(a == 2)); }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var quad = array<vec2f, 6>(vec2f(-0.5, -0.5), vec2f(0.5, -0.5), vec2f(0.5, 0.5), vec2f(-0.5, -0.5), vec2f(0.5, 0.5), vec2f(-0.5, 0.5));
  let face = i32(vi) / 6;
  let corner = i32(vi) - face * 6;
  let ax = face / 2;
  let sgn = f32(face - ax * 2) * 2.0 - 1.0;
  let n = axis(ax) * sgn;
  let q = quad[corner];
  var p = n * 0.5 + axis((ax + 1) % 3) * q.x + axis((ax + 2) % 3) * q.y;
  let inst = i32(ii);
  let cols = i32(u.a.z);
  let rows = (i32(u.a.w) + cols - 1) / cols;
  let row = inst / cols;
  let col = inst - row * cols;
  let t = u.eye.w;
  let h1 = rnd(ii * 3u + 1u);
  let h2 = rnd(ii * 3u + 2u);
  let h3 = rnd(ii * 3u + 3u);
  let ang = t * (0.4 + h1) + h2 * 6.2831853;
  let c = cos(ang);
  let s = sin(ang);
  let sc = vec3f(0.62, 0.5 + 2.6 * h3, 0.62);
  p = p * sc;
  let pr = vec3f(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
  let nr = vec3f(c * n.x + s * n.z, n.y, c * n.z - s * n.x);
  let g = vec2f(f32(col), f32(row)) - 0.5 * vec2f(f32(cols), f32(rows));
  let wave = sin(g.x * 0.11 + t * 1.3) * cos(g.y * 0.09 - t * 0.9) * 2.2;
  let world = pr + vec3f(g.x * 1.15, wave + sc.y * 0.5, g.y * 1.15);
  var out: VOut;
  out.world = world;
  out.normal = nr;
  out.color = 0.45 + 0.4 * cos(6.2831853 * (h1 + vec3f(0.0, 0.33, 0.67)));
  out.pos = u.vp * vec4f(world, 1.0);
  return out;
}
@fragment fn fs(in: VOut) -> @location(0) vec4f {
  let t = u.eye.w;
  let ext = u.a.x;
  let n = normalize(in.normal);
  let v = normalize(u.eye.xyz - in.world);
  var col = in.color * 0.07;
  for (var i = 0; i < 4; i++) {
    let fi = f32(i);
    let lp = vec3f(sin(t * 0.6 + fi * 1.7) * 0.33 * ext, 0.05 * ext, cos(t * 0.45 + fi * 2.3) * 0.33 * ext);
    var l = lp - in.world;
    let d2 = dot(l, l);
    l = l * inverseSqrt(d2);
    let att = (0.02 * ext * ext) / (d2 + 0.004 * ext * ext);
    let diff = max(dot(n, l), 0.0);
    let spec = pow(max(dot(n, normalize(l + v)), 0.0), 32.0);
    let lc = 0.55 + 0.45 * cos(vec3f(0.0, 2.1, 4.2) + fi * 1.3);
    col = col + (in.color * diff + spec * 0.4) * lc * att;
  }
  col = col + in.color * max(dot(n, normalize(vec3f(0.4, 0.8, 0.3))), 0.0) * 0.4;
  col = col / (1.0 + col);
  return vec4f(pow(col, vec3f(0.4545)), 1.0);
}`;

/** Full-screen triangle; uv is 0..1 with (0,0) at the bottom-left of the image, like the GLSL version. */
const WG_FULLSCREEN = `
struct FOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) vi: u32) -> FOut {
  let p = vec2f(f32((vi << 1u) & 2u), f32(vi & 2u));
  var out: FOut;
  out.uv = p;
  out.pos = vec4f(p * 2.0 - 1.0, 0.0, 1.0);
  return out;
}
`;

export const WG_RAYMARCH = WG_UNIFORMS + WG_FULLSCREEN + `
fn map(p: vec3f, t: f32) -> f32 {
  let ground = p.y + 1.0;
  let cell = floor((p.xz + 2.0) / 4.0);
  var q = vec3f(p.x + 2.0 - 4.0 * floor((p.x + 2.0) / 4.0) - 2.0, p.y, p.z + 2.0 - 4.0 * floor((p.z + 2.0) / 4.0) - 2.0);
  let ph = cell.x * 1.7 + cell.y * 2.3;
  q.y = q.y - 0.35 * sin(t * 1.2 + ph);
  let sph = length(q) - 0.85;
  let tor = length(vec2f(length(q.xz) - 1.35, q.y)) - 0.16;
  let box = length(max(abs(q - vec3f(0.0, 1.5 + 0.2 * sin(t + ph), 0.0)) - vec3f(0.28), vec3f(0.0))) - 0.05;
  let k = 0.45;
  let h = clamp(0.5 + 0.5 * (ground - sph) / k, 0.0, 1.0);
  let d = mix(ground, sph, h) - k * h * (1.0 - h);
  return min(d, min(tor, box));
}
@fragment fn fs(in: FOut) -> @location(0) vec4f {
  let res = u.a.xy;
  let t = u.eye.w;
  /* WebGPU's pixel origin is the top-left; flip y so the picture matches WebGL. */
  let fc = vec2f(in.pos.x, res.y - in.pos.y);
  let uv = (fc * 2.0 - res) / res.y;
  let ro = vec3f(sin(t * 0.15) * 6.0, 2.2 + 0.6 * sin(t * 0.23), t * 1.5);
  let ta = ro + vec3f(sin(t * 0.1) * 0.6, -0.55, 1.0);
  let f = normalize(ta - ro);
  let r = normalize(cross(vec3f(0.0, 1.0, 0.0), f));
  let up = cross(f, r);
  let rd = normalize(uv.x * r + uv.y * up + 1.6 * f);
  let steps = i32(u.a.z);
  let ssteps = i32(u.a.w);
  var d = 0.0;
  for (var i = 0; i < steps; i++) { d = min(d + map(ro + rd * d, t) * 0.8, 60.0); }
  let p = ro + rd * d;
  let e = vec2f(0.002, -0.002);
  let n = normalize(e.xyy * map(p + e.xyy, t) + e.yyx * map(p + e.yyx, t) + e.yxy * map(p + e.yxy, t) + e.xxx * map(p + e.xxx, t));
  let l = normalize(vec3f(0.6, 0.75, -0.35));
  var sh = 1.0;
  var st = 0.05;
  for (var i = 0; i < ssteps; i++) {
    let h = map(p + n * 0.01 + l * st, t);
    sh = min(sh, 10.0 * h / st);
    st = st + clamp(h, 0.03, 0.5);
  }
  sh = clamp(sh, 0.0, 1.0);
  var ao = 0.0;
  var sca = 1.0;
  for (var i = 0; i < 5; i++) {
    let hr = 0.02 + 0.11 * f32(i);
    ao = ao + (hr - map(p + n * hr, t)) * sca;
    sca = sca * 0.75;
  }
  ao = clamp(1.0 - 1.6 * ao, 0.0, 1.0);
  let diff = max(dot(n, l), 0.0);
  var base = 0.5 + 0.35 * cos(vec3f(0.0, 1.2, 2.4) + p.x * 0.25 + p.z * 0.25);
  let chk = floor(p.x) + floor(p.z);
  let gcol = vec3f(0.3 + 0.1 * (chk - 2.0 * floor(chk / 2.0)));
  base = mix(base, gcol, step(p.y, -0.97));
  var col = base * (0.2 * ao + diff * sh) + pow(max(dot(reflect(rd, n), l), 0.0), 24.0) * sh * 0.35;
  col = mix(col, vec3f(0.55, 0.66, 0.8), 1.0 - exp(-0.0009 * d * d));
  return vec4f(pow(max(col, vec3f(0.0)), vec3f(0.4545)), 1.0);
}`;

export const WG_PARTICLES = WG_UNIFORMS + WG_HASH + `
struct POut {
  @builtin(position) pos: vec4f,
  @location(0) q: vec2f,
  @location(1) @interpolate(flat) color: vec3f,
};
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> POut {
  var quad = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let q = quad[vi];
  let h1 = rnd(ii * 4u + 1u);
  let h2 = rnd(ii * 4u + 2u);
  let h3 = rnd(ii * 4u + 3u);
  let h4 = rnd(ii * 4u + 4u);
  let t = u.eye.w;
  let r = 0.15 + 1.6 * sqrt(h1);
  let a = h2 * 6.2831853 + t * (0.25 + 0.5 * h3) / (0.35 + r);
  let y = (h4 - 0.5) * 0.5 * (1.0 + r) + 0.15 * sin(t * 0.7 + h1 * 40.0);
  let pos = vec3f(cos(a) * r, y, sin(a) * r);
  let pv = vec3f(pos.x, pos.y * 0.906 - pos.z * 0.423, pos.y * 0.423 + pos.z * 0.906);
  let w = 1.75 / (3.2 + pv.z);
  let aspect = u.a.y / u.a.x;
  let c = pv.xy * w;
  let off = q * (0.015 + 0.025 * h3) * w;
  var out: POut;
  out.q = q;
  out.color = (0.5 + 0.5 * cos(6.2831853 * (h1 * 0.6 + vec3f(0.0, 0.33, 0.67)))) * (0.012 + 0.022 * h4);
  out.pos = vec4f((c.x + off.x) * aspect, c.y + off.y, 0.0, 1.0);
  return out;
}
@fragment fn fs(in: POut) -> @location(0) vec4f {
  let d = dot(in.q, in.q);
  let a = exp(-3.5 * d) * step(d, 1.0);
  return vec4f(in.color * a, 1.0);
}`;

/* Off-screen targets are sampled with v flipped, because texture row 0 is the top in WebGPU. */
export const WG_BLUR = WG_UNIFORMS + WG_FULLSCREEN + `
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var tex: texture_2d<f32>;
@fragment fn fs(in: FOut) -> @location(0) vec4f {
  let uv = vec2f(in.uv.x, 1.0 - in.uv.y);
  let stepv = vec2f(u.a.z, -u.a.w);
  var s = vec3f(0.0);
  var ws = 0.0;
  for (var i = -12; i <= 12; i++) {
    let fi = f32(i);
    let w = exp(-fi * fi / 72.0);
    s = s + textureSampleLevel(tex, samp, uv + stepv * fi * 1.5, 0.0).rgb * w;
    ws = ws + w;
  }
  return vec4f(s / ws, 1.0);
}`;

export const WG_POST = WG_UNIFORMS + WG_FULLSCREEN + `
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var tex: texture_2d<f32>;
@group(0) @binding(3) var tex2: texture_2d<f32>;
@fragment fn fs(in: FOut) -> @location(0) vec4f {
  let uv = vec2f(in.uv.x, 1.0 - in.uv.y);
  let stepv = vec2f(u.a.z, -u.a.w);
  var s = vec3f(0.0);
  var ws = 0.0;
  for (var i = -12; i <= 12; i++) {
    let fi = f32(i);
    let w = exp(-fi * fi / 72.0);
    s = s + textureSampleLevel(tex2, samp, uv + stepv * fi * 1.5, 0.0).rgb * w;
    ws = ws + w;
  }
  var col = textureSampleLevel(tex, samp, uv, 0.0).rgb + (s / ws) * 1.2;
  col = 1.0 - exp(-col * 1.6);
  let q = in.uv - 0.5;
  col = col * (1.0 - dot(q, q) * 0.9);
  col = col + vec3f(0.012, 0.014, 0.03);
  return vec4f(pow(col, vec3f(0.4545)), 1.0);
}`;
