export const SITE_URL = "https://inspectmypc.com";
export const SITE_NAME = "InspectMyPC";
export const GA_ID = "G-HS4KFGPHS4";
export const CONTACT_EMAIL = "support@inspectmypc.com";

/** Absolute URL for a site path. Paths must start and end with "/". */
export function abs(path: string) {
  return SITE_URL + path;
}

export type ToolCategory = "system" | "hardware" | "display" | "input" | "network" | "privacy";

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
  { path: "/gpu-detector/", name: "GPU Detector", blurb: "Graphics card name, vendor and WebGL support.", category: "hardware", icon: "cpu" },
  { path: "/webgpu-check/", name: "WebGPU Check", blurb: "Is WebGPU on, which adapter and which limits.", category: "hardware", icon: "boxes" },
  { path: "/ram-checker/", name: "RAM Checker", blurb: "How much memory your browser reports, and what it means.", category: "hardware", icon: "memory-stick" },
  { path: "/battery-checker/", name: "Battery Checker", blurb: "Charge level, charging state and time estimates.", category: "hardware", icon: "battery" },
  { path: "/screen-resolution/", name: "Screen Resolution", blurb: "Resolution, viewport, pixel ratio and color depth.", category: "display", icon: "maximize" },
  { path: "/refresh-rate-test/", name: "Refresh Rate Test", blurb: "Measure your monitor's real Hz and dropped frames.", category: "display", icon: "timer" },
  { path: "/dead-pixel-test/", name: "Dead Pixel Test", blurb: "Full-screen color fields to spot dead and stuck pixels.", category: "display", icon: "grid" },
  { path: "/hdr-check/", name: "HDR & Color Check", blurb: "HDR support, color gamut and contrast preferences.", category: "display", icon: "sun" },
  { path: "/webcam-test/", name: "Webcam Test", blurb: "Live camera preview with resolution and frame rate.", category: "input", icon: "camera" },
  { path: "/mic-test/", name: "Mic Test", blurb: "Live input level meter with playback.", category: "input", icon: "mic" },
  { path: "/keyboard-tester/", name: "Keyboard Tester", blurb: "Press every key, check ghosting and rollover.", category: "input", icon: "keyboard" },
  { path: "/mouse-test/", name: "Mouse & Click Test", blurb: "Buttons, double-click faults, scroll and polling rate.", category: "input", icon: "mouse" },
  { path: "/gamepad-tester/", name: "Gamepad Tester", blurb: "Buttons, sticks, triggers, drift and vibration.", category: "input", icon: "gamepad" },
  { path: "/internet-speed-analysis/", name: "Internet Speed Test", blurb: "Download, upload, latency and jitter.", category: "network", icon: "wifi" },
  { path: "/browser-checker/", name: "Browser Checker", blurb: "Browser name, version, engine and feature support.", category: "privacy", icon: "globe" },
  { path: "/device-fingerprint/", name: "Device Fingerprint", blurb: "What a website can read to recognise your browser.", category: "privacy", icon: "fingerprint" },
];

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  system: "Whole-system checks",
  hardware: "Hardware",
  display: "Display & monitor",
  input: "Camera, mic & input devices",
  network: "Network",
  privacy: "Browser & privacy",
};

export function tool(path: string): ToolInfo {
  const t = TOOLS.find((x) => x.path === path);
  if (!t) throw new Error("Unknown tool " + path);
  return t;
}
