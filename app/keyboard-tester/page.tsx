import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { KeyboardTester } from "@/components/tools/InputTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/keyboard-tester/";
const DESC = "Free online keyboard tester: press every key to check it registers, see key codes, measure how many keys work at once (rollover/ghosting) and catch chattering keys.";
export const metadata = pageMeta({ title: "Keyboard Tester — Test Every Key, Ghosting & Rollover Online", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test my keyboard online?", a: "Press each key with this page open. Keys light up while held and turn green once tested, so any key that stays grey isn't registering. The counter shows how many keys on the layout you've covered." },
  { q: "How do I test keyboard ghosting or rollover?", a: "Hold down several keys at once, for example W, A, S, D and Space, and watch 'Max held at once'. If a key you're holding doesn't light up, the keyboard has hit its rollover limit. Many standard office keyboards only guarantee a few keys at a time in some combinations, while gaming keyboards often support many more." },
  { q: "A key types two letters when I press it once. What is that?", a: "That's key chatter, usually from a worn or dirty mechanical switch. Tap the key 20 to 30 times here: each re-press within 30 ms of release is counted under Chatter. Cleaning the switch with compressed air sometimes helps; otherwise the switch needs replacing." },
  { q: "Why don't the Fn or Windows key combinations show up?", a: "Fn is handled inside the keyboard and never sent to the computer. Shortcuts the operating system reserves, such as Win + L or Alt + Tab, are caught before the browser sees them. Media keys may also be taken by the OS." },
  { q: "Does this work with non-US keyboard layouts?", a: "Yes. Detection uses physical key positions (key codes), so keys light up in the right place on UK, German, French and other layouts, although the labels on screen follow a US layout. The event log shows the character your layout produces." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Keyboard tester"
      intro={<>Press every key to confirm it works, check how many keys register at once, and catch keys that double-type. Works with laptop, mechanical and wireless keyboards.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/mouse-test/", "/gamepad-tester/", "/dead-pixel-test/", "/battery-checker/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Grey, blue and green keys</h3>
          <p>
            Blue means held right now. Green means it has registered at least once. Anything still grey after you&apos;ve
            pressed it is the problem key. Laptops without a number pad or with a compact layout won&apos;t have every
            key on the diagram, so a full score isn&apos;t expected; just make sure every key you{" "}<em>have</em>{" "}turns
            green.
          </p>
          <h3>Rollover and ghosting</h3>
          <p>
            <strong>Max held at once</strong>{" "}is the highest number of keys the page saw down at the same time. Press
            combinations you use in games, such as W + A + Shift + Space, or a chord of letters if you type fast.
            Ghosting is when a key you press doesn&apos;t register (or a key you didn&apos;t press appears) because of the
            keyboard&apos;s internal wiring. If one key in a combo won&apos;t light up but works on its own, you&apos;ve
            found the limit. &quot;N-key rollover&quot; keyboards register every key at once; USB keyboards in some
            compatibility modes cap at six non-modifier keys.
          </p>
          <h3>Chatter</h3>
          <p>
            A mechanical switch that bounces can register a release and a second press within a few milliseconds. No
            finger is that fast, so we flag any re-press within 30 ms of release. One stray event can be a light touch;
            the same key appearing again and again is a failing switch.
          </p>
          <h3>Event log</h3>
          <p>
            <code>key</code> is the character your layout produces and <code>code</code>{" "}is the physical key. They
            differ on non-US layouts (for example, the key labelled Z on a German keyboard reports code KeyY). If a key
            produces the wrong character, check the keyboard layout in your OS settings before blaming the hardware.
          </p>
          <h2>When a key doesn&apos;t work</h2>
          <ol>
            <li>Test the same keyboard on another computer, or another keyboard on this one, to rule out software.</li>
            <li>For laptop keyboards, update the keyboard or chipset driver from the manufacturer and check for stuck debris under the key.</li>
            <li>For wireless keyboards, a weak battery often shows up as dropped or repeated keys first. Recharge and retest.</li>
            <li>Check Windows Filter Keys (Settings &gt; Accessibility &gt; Keyboard): if it&apos;s on, quick presses are ignored on purpose.</li>
          </ol>
          <p>Checking a whole setup? Try the <Link href="/mouse-test/">mouse and click test</Link> and the <Link href="/gamepad-tester/">gamepad tester</Link>.</p>
        </>
      }
    >
      <KeyboardTester />
    </ToolPage>
  );
}
