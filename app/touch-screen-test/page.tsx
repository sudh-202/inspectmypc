import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import TouchScreenTest from "@/components/tools/touch/TouchScreenTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/touch-screen-test/";
const DESC = "Test your touch screen online: see every touch point with pressure and size, find dead zones with a draw-and-trace grid, and check multi-touch limits.";
export const metadata = pageMeta({ title: "Touch Screen Test: Multi-Touch, Dead Zones and Draw Trace", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test my touch screen for dead zones?", a: "Choose Dead-zone grid, switch to full screen if your device offers it, and drag your finger across the whole screen. Any cell that stays empty was never registered, so repeat over that spot a few times before deciding it is faulty." },
  { q: "How many touch points should my screen support?", a: "The page shows the number your device reports through navigator.maxTouchPoints; many phones and tablets report 5 or 10. Press that many fingers down at once and check that Most at once reaches it." },
  { q: "Why does the screen register touches that I didn't make?", a: "Common causes are moisture, a dirty or cracked screen, a poorly fitted screen protector, a charger that adds electrical noise, or a palm resting on the glass. Clean and dry the screen, try a different charger, and test again." },
  { q: "Does pressure or contact size always show up?", a: "No. Many touch screens don't report pressure and the browser then shows a fixed default of 0.5. Contact size is also missing on some devices. The page tells you which of the two your device provides." },
  { q: "Can I use this with a mouse or pen?", a: "Yes. A mouse counts as a single point while the button is held, and a pen works like a touch with pressure if it reports it. Multi-touch needs a touch screen." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Touch screen test"
      intro={<>See every finger the browser reports, draw to find dead or jumpy areas, and check how many points your screen tracks at once. It also works with a mouse, one point at a time.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/dead-pixel-test/", "/screen-resolution/", "/gamepad-tester/", "/mouse-test/", "/sensor-test/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The page uses Pointer Events, the standard way browsers report touch, pen and mouse input. Each finger on the glass is drawn with a ring, crosshair and id number, and
            listed in the table with its position, pressure and contact size.
          </p>
          <h3>Touch points and the maximum</h3>
          <p>
            <strong>Most at once</strong>{" "}is the highest number of fingers down together during this session. Compare it with the maximum your device reports. If you press five
            fingers and it stops at three, the screen or the system is dropping contacts. Some operating systems also reserve multi-finger swipes for gestures, which can cancel
            the touches; the Cancelled by system counter shows when that happens.
          </p>
          <h3>Draw and trace</h3>
          <p>
            Drag slowly and then quickly along straight lines and curves. A clean test gives smooth lines. Breaks, wobble, or lines that jump to a different spot point to a dead
            area, electrical noise or a faulty digitiser.
          </p>
          <h3>Dead-zone grid</h3>
          <p>
            The screen is split into cells that turn green when the reported touch passes through them. Sweep across the full screen in rows, then look for cells that never
            turned green. Check the edges and corners too, because that is where problems often start. A cell that stays empty after repeated, deliberate passes is worth a
            closer look. The grid only tracks the reported point, not the full size of your fingertip.
          </p>
          <h3>Pressure and contact size</h3>
          <p>
            Pressure runs from 0 to 1. Many touch screens don&apos;t measure it and the browser reports a fixed 0.5, which the page flags. Contact size is the width and height the
            device estimates for the touch. Both depend on the hardware and the browser, so absence doesn&apos;t mean a fault.
          </p>
          <h2>If something looks wrong</h2>
          <ul>
            <li>Clean and dry the screen, and take off the screen protector to see whether it is the cause.</li>
            <li>Unplug the charger and test on battery, since a poor charger can add noise.</li>
            <li>Restart the device and install system updates.</li>
            <li>On Windows, the calibration tool is under Tablet PC Settings in Control Panel. On Android, Developer options has a Pointer location overlay for a second opinion.</li>
            <li>If a dead zone is consistent, the problem is probably hardware. Check your warranty.</li>
          </ul>
          <p>
            For the display itself, run the <Link href="/dead-pixel-test/">dead pixel test</Link>. If your device has motion sensors, the <Link href="/sensor-test/">sensor test</Link>{" "}covers those.
          </p>
        </>
      }
    >
      <TouchScreenTest />
    </ToolPage>
  );
}
