import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { MouseTest } from "@/components/tools/InputTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/mouse-test/";
const DESC = "Test your mouse online: every button including side buttons, double-click faults, scroll wheel and tilt, plus an estimate of your mouse polling rate in Hz.";
export const metadata = pageMeta({ title: "Mouse Test — Click Test, Double-Click Fault & Polling Rate", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test if my mouse double-clicks by itself?", a: "Single-click the left button inside the box 30 to 50 times at a normal pace. If 'Fast doubles' goes up, the mouse sent a second click within 80 ms of releasing the first, which is the classic sign of a worn switch." },
  { q: "How do I check my mouse polling rate?", a: "Move the mouse quickly in circles inside the test area for a few seconds and read the polling rate. Common settings are 125, 500 and 1000 Hz; some gaming mice go higher. The browser may cap the reading, so a result close to your setting is a good sign." },
  { q: "Why don't my side buttons register?", a: "Some mouse software remaps side buttons to keyboard shortcuts, which this page won't see as mouse buttons. Reset them to Back and Forward in the mouse software and test again." },
  { q: "Does the scroll test detect a jumpy wheel?", a: "Scroll down slowly one notch at a time. Each notch should add to 'down' only. If 'up' also increases while you scroll down, the wheel's encoder is skipping, which is usually dust or wear." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Mouse and click test"
      intro={<>Check every mouse button, catch a switch that double-clicks on its own, test the scroll wheel and estimate the polling rate.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/keyboard-tester/", "/gamepad-tester/", "/refresh-rate-test/", "/check-my-pc-performance/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Clicks and fast doubles</h3>
          <p>
            Each button has its own counter. <strong>Fast doubles</strong>{" "}counts presses that arrive less than 80 ms
            after the same button was released. A deliberate double-click by a fast human is usually well above that,
            so a fast double almost always means the switch bounced. If you see one or two during a long session, keep
            testing; if they climb steadily, the switch is failing. The recent click gaps list shows the time between
            left clicks so you can see the bad ones.
          </p>
          <h3>Polling rate</h3>
          <p>
            Polling rate is how often the mouse reports its position. We count position events over half-second
            windows while you move. A 1000 Hz mouse should read close to 1000 when moving fast, but readings vary with
            the browser, USB port and power settings, and some browsers deliver fewer events than the mouse sends. Use
            the result to confirm a setting change (125 vs 1000 Hz) rather than as an exact spec.
          </p>
          <h3>Wheel and tilt</h3>
          <p>
            Counts go up once per scroll event. Mice with free-spinning or high-resolution wheels send many small
            events per notch, which is normal. Tilt left/right appears only on wheels that click sideways or on
            touchpads scrolling horizontally.
          </p>
          <h2>Fixing common mouse problems</h2>
          <ul>
            <li><strong>Double-clicking:</strong> try a different USB port and update the mouse software. For mechanical switches the reliable fix is a new switch or a warranty claim. Some gaming mice have a &quot;debounce time&quot; setting; raising it slightly can mask chatter.</li>
            <li><strong>Erratic tracking:</strong> clean the sensor window and use a mousepad; glass and glossy desks confuse optical sensors.</li>
            <li><strong>Wireless lag or drops:</strong> move the receiver to a front USB port or use an extension cable so it&apos;s closer, and replace or charge the battery.</li>
          </ul>
          <p>Test your <Link href="/keyboard-tester/">keyboard</Link> too, and check your monitor&apos;s <Link href="/refresh-rate-test/">refresh rate</Link> if motion looks choppy.</p>
        </>
      }
    >
      <MouseTest />
    </ToolPage>
  );
}
