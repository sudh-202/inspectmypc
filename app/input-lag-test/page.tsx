import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import InputLagTest from "@/components/tools/latency/InputLagTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/input-lag-test/";
const DESC = "Measure browser input delay for clicks and key presses: median, 95th percentile and a histogram, compared with your refresh rate. Honest limits explained.";
export const metadata = pageMeta({ title: "Input Lag Test: Browser Click and Key to Frame Time", description: DESC, path: PATH });

const FAQS = [
  { q: "Does this measure my mouse's input lag?", a: "Not the mouse itself. It measures the time inside your browser from when the click or key press is time-stamped to the next animation frame. Delay in the mouse or keyboard hardware, and the monitor's own processing, are outside what a web page can see." },
  { q: "What is a good result?", a: "Judge it against one frame. At 60 Hz a frame is 16.7 ms, at 144 Hz it is 6.9 ms. On a quiet page the median is usually within about one frame, and a 95th percentile far above two frames suggests the page was busy. The page shows your values in frames." },
  { q: "Why do the numbers change between runs?", a: "Your click can land anywhere in the refresh cycle, so some events wait almost a whole frame and others very little. That is why this page reports the median, 95th percentile and a histogram instead of a single reading." },
  { q: "Why is the Event Timing box empty?", a: "The browser only reports events that took 16 ms or longer to reach a paint. An empty box on a fast, idle page is a good sign. It also isn't available in every browser." },
  { q: "Can this replace a high-speed camera or NVIDIA LDAT?", a: "No. Those capture the whole chain, from the physical click to light on the screen. This only covers the browser's share of it." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Input lag test"
      intro={<>Measures how long your browser takes to get from a click or key press to the next frame, with the median, 95th percentile and spread, set against your display&apos;s refresh interval.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/refresh-rate-test/", "/mouse-test/", "/keyboard-tester/", "/reaction-time-test/", "/cps-test/"]}
      guide={
        <>
          <h2>What this test measures</h2>
          <p>
            When you click or press a key, the browser stamps the event with a time. The test then asks for the next animation frame and subtracts the two times. That gap
            is the browser&apos;s event-to-frame time on this page. It is real, but it is only one slice of what people call input lag.
          </p>
          <h3>What is left out</h3>
          <ul>
            <li>Delay inside the mouse or keyboard, such as switch debounce, wireless transmission and the polling interval.</li>
            <li>The operating system and USB stack, except where they affect the timestamp.</li>
            <li>The time your monitor takes to process the image and change the pixels.</li>
            <li>Anything after the browser hands the frame to the display.</li>
          </ul>
          <p>
            Measuring those needs outside equipment, such as a high-speed camera or NVIDIA LDAT, so treat this page as a way to compare settings and browsers on one machine, not as a spec.
          </p>
          <h2>How to read your results</h2>
          <p>
            Take at least 20 samples, one click or key press at a time. The page shows the median, the 95th percentile (the slow end), the minimum, the maximum and a histogram.
            Each value is also shown in frames, using the refresh interval measured on this page: one frame is 1000 ÷ Hz, so 16.7 ms at 60 Hz and 6.9 ms at 144 Hz.
          </p>
          <p>
            Your input lands at a point in the refresh cycle you can&apos;t control, so results usually spread across a range of up to about one frame even when nothing is wrong. On a
            quiet page a median within about one frame and a 95th percentile near two is a typical pattern. Values well above that mean the main thread was busy, which can come from other tabs, extensions or a
            heavy background load.
          </p>
          <h3>The Event Timing box</h3>
          <p>
            Browsers that support the Event Timing API report how long an event took until the next paint, in 8 ms steps. They only report events of 16 ms or longer, so this box
            shows the slow ones. An empty box is fine.
          </p>
          <h2>Ways to lower the number</h2>
          <ul>
            <li>Close other tabs and heavy apps, then repeat the test.</li>
            <li>Raise the monitor to its highest refresh rate; check it with the <Link href="/refresh-rate-test/">refresh rate test</Link>.</li>
            <li>Turn off browser extensions while testing, and keep the browser&apos;s hardware acceleration on.</li>
            <li>Use wired peripherals if wireless ones seem slow, and compare the click gaps in the <Link href="/mouse-test/">mouse test</Link>.</li>
          </ul>
        </>
      }
    >
      <InputLagTest />
    </ToolPage>
  );
}
