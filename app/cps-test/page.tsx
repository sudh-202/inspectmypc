import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import CpsTest from "@/components/tools/latency/CpsTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/cps-test/";
const DESC = "Measure clicks per second over 1, 5, 10, 30 or 60 seconds with mouse, touch or space bar, a click-interval graph and a double-click fault check.";
export const metadata = pageMeta({ title: "Click Speed Test (CPS): 1, 5, 10, 30 or 60 Seconds", description: DESC, path: PATH });

const FAQS = [
  { q: "How is CPS calculated?", a: "Clicks per second is the number of clicks divided by the test length in seconds. The timer starts on your first click, and clicks after the time is up aren't counted." },
  { q: "Which test length should I choose?", a: "Short tests such as 1 or 5 seconds reward a quick burst, while 30 and 60 seconds show how well you hold a pace. For comparing yourself over time, pick one length and stick with it." },
  { q: "What does the double-click warning mean?", a: "It appears when two clicks were less than 30 ms apart. That can be a worn switch that registers twice, or very fast multi-finger clicking. Run the mouse test, which looks for a second press right after release, to tell them apart." },
  { q: "Why is my CPS lower on a trackpad?", a: "Tap-to-click needs a distinct lift between taps, and trackpads and their drivers can limit how fast taps are reported. A low score on a trackpad says little about how fast you can click with a mouse." },
  { q: "What are jitter, butterfly and drag clicking?", a: "They are techniques for raising click speed: tensing the arm to create vibration, alternating two fingers on one button, and dragging a finger across the button. Some games and servers restrict them, so check the rules where you play." },
  { q: "Does this site keep a leaderboard?", a: "No. Results stay on your screen and aren't saved or sent anywhere, and there are no rankings or records." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Click speed (CPS) test"
      intro={<>Click as fast as you can for 1, 5, 10, 30 or 60 seconds and see your clicks per second, your best one-second burst and the gap between every click.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/mouse-test/", "/reaction-time-test/", "/input-lag-test/", "/keyboard-tester/", "/gamepad-tester/"]}
      guide={
        <>
          <h2>How to use it</h2>
          <p>
            Pick a length and an input: mouse and touch clicks, the space bar, or either. Then click in the box to start. The timer begins on your first click, the live counter shows
            your pace, and the final result appears when time runs out. Click Try again to repeat.
          </p>
          <h2>How to read your results</h2>
          <h3>CPS and the best second</h3>
          <p>
            <strong>Final CPS</strong> is total clicks divided by the test length. <strong>Peak in any 1 s</strong>{" "}is the most clicks inside any rolling one-second window, which is
            usually higher than the average because nobody holds their top speed for a full minute.
          </p>
          <h3>The interval graph</h3>
          <p>
            Each bar is the time between two neighbouring clicks. Even bars mean a steady rhythm. Tall bars are pauses, and a bar that drops far below its neighbours is a pair of
            clicks that came very close together. The dashed line is your average gap, and the red dashed line is 30 ms.
          </p>
          <h3>Gaps under 30 ms</h3>
          <p>
            Clicks that close together are unusual for a single finger. They can mean a mouse switch that registers twice (a double-click fault) or deliberate multi-finger
            clicking. When you see the warning, run the{" "}<Link href="/mouse-test/">mouse test</Link>, which counts presses that follow a release within 80 ms.
          </p>
          <h2>Click techniques</h2>
          <p>
            People use a few techniques to push their score up. Jitter clicking tenses the arm so the finger vibrates against the button. Butterfly clicking alternates two fingers on
            the same button. Drag clicking pulls a finger across the button surface so it produces a burst of clicks. They can raise the numbers, and they can also strain the hand or
            wear out a switch. Some games and servers limit or ban them, so check the rules where you plan to use them.
          </p>
          <h2>Trackpads, touch and the space bar</h2>
          <p>
            Trackpad tap-to-click, accessibility settings and mouse software can all cap how quickly clicks are reported, and you can&apos;t tell from this page which of them is
            doing it. On a touch screen each finger&apos;s tap counts. The space bar mode ignores held-down key repeat and counts only fresh presses.
          </p>
          <h2>Comparing results</h2>
          <p>
            Compare like with like: the same length, the same input and the same mouse. A few runs vary by a click or two. This page doesn&apos;t keep rankings, so use it to track your
            own progress or to check a mouse after changing a setting.
          </p>
        </>
      }
    >
      <CpsTest />
    </ToolPage>
  );
}
