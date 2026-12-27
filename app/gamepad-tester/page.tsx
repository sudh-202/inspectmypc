import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { GamepadTester } from "@/components/tools/MediaTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/gamepad-tester/";
const DESC = "Test your controller online: every button, trigger pressure, analog stick position and drift, plus vibration. Works with Xbox, PlayStation and most USB or Bluetooth gamepads.";
export const metadata = pageMeta({ title: "Gamepad Tester — Test Controller Buttons, Sticks & Drift", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test my controller on PC?", a: "Connect it by USB or Bluetooth, open this page and press any button. The controller appears with live stick positions, trigger values and every button. Buttons you've pressed turn green so you can work through them all." },
  { q: "How do I check for stick drift?", a: "Let go of both sticks and read the offset under each one. A healthy stick rests very close to 0, usually under about 0.05. A value that stays well above that, or a dot that wanders on its own, is drift." },
  { q: "Why isn't my controller detected?", a: "Browsers only reveal a controller after you press a button on it, so press one with this tab in front. If it still doesn't show, check that Windows sees it (Settings > Bluetooth & devices), try another USB cable that carries data, and close apps like Steam that can take exclusive control." },
  { q: "Why are the button names wrong?", a: "When the browser recognises a controller it uses the 'standard' layout and we show Xbox and PlayStation names. Other controllers report a non-standard mapping with numbered buttons, which is still fine for checking every button works." },
  { q: "Does the vibration test work in every browser?", a: "Vibration works in Chrome and Edge with most Xbox and PlayStation controllers. Firefox does not offer it, and Safari's support varies. If the button says No vibration API, the browser can't drive the motors." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Gamepad tester"
      intro={<>Check every button, trigger and stick on your controller, measure stick drift and test the vibration motors, straight from the browser.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/keyboard-tester/", "/mouse-test/", "/refresh-rate-test/", "/check-my-pc-performance/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Sticks</h3>
          <p>
            Each stick shows its x and y position from −1 to 1, with up being negative y. The dashed inner circle marks a
            0.1 radius, about the size of the dead zone many games use. Three things to check:
          </p>
          <ul>
            <li><strong>Rest position:</strong> let go and read the offset. Close to zero is healthy. A resting offset above roughly 0.1 will register in games without a generous dead zone; that&apos;s stick drift.</li>
            <li><strong>Full range:</strong> roll each stick slowly around its edge. The dot should reach the outer circle in every direction. Many sticks overshoot slightly on the diagonals, which is normal.</li>
            <li><strong>Smoothness:</strong> move slowly from centre to edge. Jumps or a dot that flickers point to a worn sensor.</li>
          </ul>
          <h3>Buttons and triggers</h3>
          <p>
            Digital buttons read 0 or 1. Triggers (LT/RT, L2/R2) are analog and should rise smoothly from 0 to 1 as you
            squeeze. If a trigger stops at 0.8 or never quite reaches 0, a game may not register full or no throttle.
            Pressed buttons stay green so you can be sure you&apos;ve covered them all.
          </p>
          <h3>Vibration</h3>
          <p>
            Test vibration plays a short dual-rumble on both motors. Xbox controllers also have motors in the
            triggers. This test doesn&apos;t use them, so they won&apos;t buzz here.
          </p>
          <h2>Dealing with stick drift</h2>
          <ol>
            <li>Update the controller firmware (Xbox Accessories app on Windows, or a PlayStation console) and recalibrate if your platform offers it.</li>
            <li>Blow compressed air around the base of the stick while rotating it; dust is a common cause.</li>
            <li>Raise the dead zone in the game or in Steam Input as a workaround.</li>
            <li>If the offset keeps growing, the stick module is worn; check whether the controller is still under warranty.</li>
          </ol>
          <p>Testing a full setup? The <Link href="/keyboard-tester/">keyboard tester</Link> and <Link href="/mouse-test/">mouse test</Link> cover the rest, and the <Link href="/refresh-rate-test/">refresh rate test</Link> checks your monitor.</p>
        </>
      }
    >
      <GamepadTester />
    </ToolPage>
  );
}
