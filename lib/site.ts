export const SITE_URL = "https://inspectmypc.com";
export const SITE_NAME = "InspectMyPC";
/** The byline of every guide. An organisation in structured data, never a person. */
export const AUTHOR_NAME = "InspectMyPC team";
export const GA_ID = "G-HS4KFGPHS4";
export const CONTACT_EMAIL = "support@inspectmypc.com";

/** Absolute URL for a site path. Paths must start and end with "/". */
export function abs(path: string) {
  return SITE_URL + path;
}

export type ToolCategory = "system" | "benchmark" | "hardware" | "display" | "input" | "network" | "privacy";

export interface ToolInfo {
  path: string;
  name: string;
  /** Short one-line description for cards. */
  blurb: string;
  category: ToolCategory;
  icon: string; // lucide icon name, resolved in components/Icon.tsx
}

export const TOOLS: ToolInfo[] = [
  { path: "/check-my-pc/", name: "Check My PC", blurb: "Full device health report with use-case scores.", category: "system", icon: "activity" },
  { path: "/check-my-pc-specs/", name: "PC Specs Checker", blurb: "Every spec your browser can read, on one sheet.", category: "system", icon: "clipboard" },
  { path: "/check-my-pc-performance/", name: "PC Performance Test", blurb: "Real CPU, multi-core and GPU benchmark in your browser.", category: "system", icon: "gauge" },
  { path: "/windows-11-compatibility-check/", name: "Windows 11 Check", blurb: "Which Windows 11 requirements this PC visibly meets.", category: "system", icon: "monitor-check" },
  { path: "/upgrade-advisor/", name: "PC Upgrade Advisor", blurb: "What to upgrade first, based on what's holding this PC back.", category: "system", icon: "trending-up" },
  { path: "/cpu-benchmark/", name: "CPU Benchmark", blurb: "Single-core and all-core score from six fixed workloads, with your run history.", category: "benchmark", icon: "cpu" },
  { path: "/gpu-benchmark/", name: "GPU Benchmark", blurb: "Rendered 3D scenes with average FPS, 1% lows and a score.", category: "benchmark", icon: "box" },
  { path: "/ram-benchmark/", name: "RAM Speed Test", blurb: "Memory read, write and copy throughput in GB/s.", category: "benchmark", icon: "memory-stick" },
  { path: "/storage-speed-test/", name: "Disk Speed Test", blurb: "Sequential and random read/write through the browser's file system.", category: "benchmark", icon: "hard-drive" },
  { path: "/cpu-stress-test/", name: "CPU Stress Test", blurb: "Load every core and watch for throttling over time.", category: "benchmark", icon: "flame" },
  { path: "/gpu-stress-test/", name: "GPU Stress Test", blurb: "Sustained GPU load with a live frame-rate stability graph.", category: "benchmark", icon: "thermometer" },
  { path: "/fps-calculator/", name: "FPS Calculator", blurb: "Frame budgets, resolution scaling, upscaler render sizes and 1% lows from your own numbers.", category: "benchmark", icon: "calculator" },
  { path: "/gpu-detector/", name: "GPU Detector", blurb: "Graphics card name, vendor and WebGL support.", category: "hardware", icon: "cpu" },
  { path: "/webgpu-check/", name: "WebGPU Check", blurb: "Is WebGPU on, which adapter and which limits.", category: "hardware", icon: "boxes" },
  { path: "/webgl-report/", name: "WebGL Report", blurb: "WebGL 1 and 2 limits, extensions and renderer details.", category: "hardware", icon: "shapes" },
  { path: "/sensor-test/", name: "Device Sensor Test", blurb: "Motion, orientation and light sensors on phones and tablets.", category: "hardware", icon: "smartphone" },
  { path: "/storage-converter/", name: "Drive Capacity Converter", blurb: "Why a 1 TB drive shows 931 GB: TB, GB, GiB and bytes.", category: "hardware", icon: "converter" },
  { path: "/ram-checker/", name: "RAM Checker", blurb: "How much memory your browser reports, and what it means.", category: "hardware", icon: "memory-stick" },
  { path: "/battery-checker/", name: "Battery Checker", blurb: "Charge level, charging state and time estimates.", category: "hardware", icon: "battery" },
  { path: "/screen-resolution/", name: "Screen Resolution", blurb: "Resolution, viewport, pixel ratio and color depth.", category: "display", icon: "maximize" },
  { path: "/refresh-rate-test/", name: "Refresh Rate Test", blurb: "Measure your monitor's real Hz and dropped frames.", category: "display", icon: "timer" },
  { path: "/dead-pixel-test/", name: "Dead Pixel Test", blurb: "Full-screen color fields to spot dead and stuck pixels.", category: "display", icon: "grid" },
  { path: "/hdr-check/", name: "HDR & Color Check", blurb: "HDR support, color gamut and contrast preferences.", category: "display", icon: "sun" },
  { path: "/screen-test/", name: "Screen Test", blurb: "Every monitor test pattern in one full-screen runner.", category: "display", icon: "monitor" },
  { path: "/screen-uniformity-test/", name: "Yellow Tint & Uniformity Test", blurb: "Spot yellow patches, tint and uneven brightness.", category: "display", icon: "square" },
  { path: "/backlight-bleed-test/", name: "Backlight Bleed Test", blurb: "Check for light leaking at the edges and IPS glow.", category: "display", icon: "moon" },
  { path: "/ghosting-test/", name: "Ghosting & Motion Blur Test", blurb: "Moving targets to reveal trailing and overshoot.", category: "display", icon: "move" },
  { path: "/color-banding-test/", name: "Color Banding Test", blurb: "Smooth gradients that expose banding and bit depth.", category: "display", icon: "layers" },
  { path: "/burn-in-test/", name: "Screen Burn-in Test", blurb: "Find image retention on OLED and LCD panels.", category: "display", icon: "scan" },
  { path: "/ppi-calculator/", name: "Screen Size & PPI Calculator", blurb: "Pixel density, physical size and sharp viewing distance.", category: "display", icon: "ruler" },
  { path: "/video-codec-support/", name: "Video Codec Support", blurb: "Which video, audio and HDR formats this browser can play.", category: "display", icon: "film" },
  { path: "/webcam-test/", name: "Webcam Test", blurb: "Live camera preview with resolution and frame rate.", category: "input", icon: "camera" },
  { path: "/speaker-test/", name: "Speaker & Headphone Test", blurb: "Left/right, stereo, bass and frequency sweep checks.", category: "input", icon: "volume" },
  { path: "/touch-screen-test/", name: "Touch Screen Test", blurb: "Multi-touch points, dead zones and draw-and-trace checks.", category: "input", icon: "hand" },
  { path: "/input-lag-test/", name: "Input Lag Test", blurb: "Browser-side delay from click or key press to the next frame.", category: "input", icon: "zap" },
  { path: "/reaction-time-test/", name: "Reaction Time Test", blurb: "Measure your reaction time, with display-latency caveats.", category: "input", icon: "timer" },
  { path: "/cps-test/", name: "Click Speed (CPS) Test", blurb: "Clicks per second over 5, 10 or 30 seconds, mouse or trackpad.", category: "input", icon: "pointer-click" },
  { path: "/mic-test/", name: "Mic Test", blurb: "Live input level meter with playback.", category: "input", icon: "mic" },
  { path: "/keyboard-tester/", name: "Keyboard Tester", blurb: "Press every key, check ghosting and rollover.", category: "input", icon: "keyboard" },
  { path: "/mouse-test/", name: "Mouse & Click Test", blurb: "Buttons, double-click faults, scroll and polling rate.", category: "input", icon: "mouse" },
  { path: "/gamepad-tester/", name: "Gamepad Tester", blurb: "Buttons, sticks, triggers, drift and vibration.", category: "input", icon: "gamepad" },
  { path: "/network-latency-test/", name: "Ping & Latency Test", blurb: "Ping, jitter and packet loss to Cloudflare's nearest server.", category: "network", icon: "radar" },
  { path: "/internet-speed-analysis/", name: "Internet Speed Test", blurb: "Download, upload, latency and jitter.", category: "network", icon: "wifi" },
  { path: "/browser-checker/", name: "Browser Checker", blurb: "Browser name, version, engine and feature support.", category: "privacy", icon: "globe" },
  { path: "/device-fingerprint/", name: "Device Fingerprint", blurb: "What a website can read to recognise your browser.", category: "privacy", icon: "fingerprint" },
];

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  system: "Whole-system checks",
  benchmark: "Benchmarks & stress tests",
  hardware: "Hardware",
  display: "Display & monitor",
  input: "Audio, camera & input devices",
  network: "Network",
  privacy: "Browser & privacy",
};

export function tool(path: string): ToolInfo {
  const t = TOOLS.find((x) => x.path === path);
  if (!t) throw new Error("Unknown tool " + path);
  return t;
}
