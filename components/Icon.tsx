import {
  Activity, ClipboardList, Gauge, MonitorCheck, Cpu, Boxes, MemoryStick, Battery, Maximize, Timer,
  Grid3x3, Sun, Camera, Mic, Keyboard, Mouse, Gamepad2, Wifi, Globe, Fingerprint, type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  activity: Activity, clipboard: ClipboardList, gauge: Gauge, "monitor-check": MonitorCheck, cpu: Cpu,
  boxes: Boxes, "memory-stick": MemoryStick, battery: Battery, maximize: Maximize, timer: Timer,
  grid: Grid3x3, sun: Sun, camera: Camera, mic: Mic, keyboard: Keyboard, mouse: Mouse, gamepad: Gamepad2,
  wifi: Wifi, globe: Globe, fingerprint: Fingerprint,
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  const C = MAP[name] ?? Activity;
  return <C className={className} aria-hidden="true" strokeWidth={1.75} />;
}
