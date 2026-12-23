import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import ReactionTimeTest from "@/components/tools/latency/ReactionTimeTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/reaction-time-test/";
const DESC = "Test your reaction time online in five rounds with false-start detection, average, best and median, plus an honest note on what the number includes.";
export const metadata = pageMeta({ title: "Reaction Time Test: 5 Rounds With Display Latency Notes", description: DESC, path: PATH });

const FAQS = [
  { q: "What is a good reaction time?", a: "It depends on the stimulus, the device and the person, so there is no single pass mark. In one published lab study of 1,469 adults aged 18 to 65, the mean visual reaction time was about 231 ms on calibrated equipment. Your number on a screen and mouse will differ." },
  { q: "Why is my time slower than on other reaction tests?", a: "Your result includes your display's delay, your mouse or keyboard's delay and the browser's frame timing, and those differ between setups. A 60 Hz screen, a wireless mouse or a busy browser all add to the number without changing how fast you are." },
  { q: "What counts as a false start?", a: "Clicking or pressing Space while the box is still waiting, before it turns green. That round isn't counted and you try it again. A press stamped before the green frame was drawn also counts as a false start." },
  { q: "Does a higher refresh rate make my reaction time faster?", a: "It can lower the measured time slightly, because the green screen appears sooner on average and the timing is finer. It doesn't make your nervous system faster. The page shows your refresh interval so you can see the size of that effect." },
  { q: "Where are my results saved?", a: "In your browser's local storage on this device only: the last 20 five-round runs. Nothing is sent anywhere, and the Clear saved results button deletes them." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Reaction time test"
      intro={<>Wait for the box to turn green, then click or press Space. Five rounds, a random wait of one to four seconds, and false starts are caught.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/input-lag-test/", "/cps-test/", "/refresh-rate-test/", "/mouse-test/", "/keyboard-tester/"]}
      guide={
        <>
          <h2>How to use it</h2>
          <p>
            Click the box or press Space to start. It waits a random one to four seconds, then turns green. React as soon as you see it. If you click or press early, that
            round doesn&apos;t count and you repeat it. After five rounds you get the average, best and median, and the run is saved on your device.
          </p>
          <p>
            Rest your hand on the mouse or the space bar before you start, and use the same input each time if you want to compare runs. Pointer and keyboard both work.
          </p>
          <h2>What is in the number</h2>
          <p>The time shown is the gap between the green frame being drawn and your input being stamped by the browser. That gap contains four things:</p>
          <ul>
            <li><strong>Your reaction:</strong> seeing the change, deciding and moving your finger.</li>
            <li><strong>Display latency:</strong> the time your monitor takes to show a frame after the computer sends it, which varies between screens.</li>
            <li><strong>Input device latency:</strong> the time a mouse or keyboard takes to register and report a press.</li>
            <li><strong>Frame timing:</strong> the browser can only change the screen on a refresh, so the green can appear up to one frame after it was requested.</li>
          </ul>
          <p>
            This page can estimate only the last one. It measures your refresh interval and shows your average with one interval subtracted, as a rough allowance. It can&apos;t see
            the display or the device delay, so don&apos;t read a small difference between two setups as a difference between two people.
          </p>
          <h2>Comparing with published figures</h2>
          <p>
            There is no universal average to quote. For context, a 2015 study by Woods and colleagues used calibrated equipment with 1,469 adults aged 18 to 65 and reported a mean
            visual reaction time of 230.8 ms, or about 213 ms after correcting for roughly 18 ms of monitor and mouse delay. You can read it in{" "}
            <a href="https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2015.00131/full" target="_blank" rel="noopener noreferrer">Frontiers in Human Neuroscience</a>.
            Its setup and method differ from a web page, so treat it as background, not a target.
          </p>
          <h2>Getting steadier results</h2>
          <ul>
            <li>Take several runs and look at the median; a single round varies a lot.</li>
            <li>Close other tabs so the browser can draw the green frame promptly.</li>
            <li>Tiredness, caffeine and distraction all change your times, so note them if you compare days.</li>
          </ul>
          <p>
            To see how much of a result might come from your setup, check your <Link href="/refresh-rate-test/">refresh rate</Link> and the browser&apos;s side of the delay in the <Link href="/input-lag-test/">input lag test</Link>.
          </p>
        </>
      }
    >
      <ReactionTimeTest />
    </ToolPage>
  );
}
