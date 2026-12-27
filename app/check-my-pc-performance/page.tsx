import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import PerfTest from "@/components/tools/PerfTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/check-my-pc-performance/";
const DESC = "Check your PC performance online for free with a real in-browser benchmark: CPU single-thread, multi-core, memory bandwidth and GPU shader speed. No download.";
export const metadata = pageMeta({ title: "Check My PC Performance Online — Free CPU & GPU Benchmark", description: DESC, path: PATH });

const FAQS = [
  { q: "How can I test my PC performance online?", a: "Press Start on this page. It runs a CPU test on one thread, the same test on every thread, a memory copy test and a GPU shader test, about 20 seconds in total, all inside your browser. Run it again after changing a setting to see the difference." },
  { q: "Can I compare my score with other PCs?", a: "Compare runs from this page only: open it on another computer in the same browser and run it there. The points are specific to this test, so they don't line up with Geekbench, Cinebench or 3DMark numbers." },
  { q: "Why are my results different each time?", a: "Background apps, thermal throttling, power mode and browser updates all move the numbers. A spread of around 5% between runs is normal. Bigger drops usually mean the laptop is on battery or getting hot." },
  { q: "Is a browser benchmark accurate?", a: "It measures real work, but through the browser's JavaScript engine and WebGL, which add overhead and limit how hard the hardware can be pushed. It's good for spotting problems and before/after comparisons on one machine, not for exact rankings." },
  { q: "Why is the GPU test showing n/a?", a: "WebGL 2 isn't available, usually because hardware acceleration is turned off in the browser settings or the graphics driver is blocked. Turn acceleration on, restart the browser and try again." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Check my PC performance"
      intro={<>A real benchmark that runs in your browser: CPU on one thread and all threads, memory bandwidth and GPU shader throughput. It takes about 20 seconds.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc/", "/gpu-detector/", "/check-my-pc-specs/", "/refresh-rate-test/", "/webgpu-check/", "/ram-checker/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>CPU single-thread</h3>
          <p>
            One Web Worker runs a fixed mix of integer math, floating-point math and small array sorts for three
            seconds; the score is thousands of loops per second. This is the number that tracks how snappy everyday work
            feels: opening apps, loading web pages, spreadsheets, and many games, which still lean on one or two main
            threads. Newer CPUs at high boost clocks do best here.
          </p>
          <h3>CPU multi-thread and scaling</h3>
          <p>
            The same work runs on one worker per logical processor at once. The scaling figure (multi ÷ single) is the
            interesting part. On an 8-core, 16-thread desktop you&apos;d expect something well above 8× but below 16×,
            because two threads sharing one core don&apos;t double its speed. Scaling far below the core count usually
            means the CPU is power- or heat-limited (common on thin laptops), the browser is limiting workers, or other
            apps are busy. Multi-thread performance matters for video export, code compiling, 3D rendering and lots of
            browser tabs.
          </p>
          <h3>Memory copy</h3>
          <p>
            A worker copies a 64 MB block back and forth and reports gigabytes per second. It reflects memory speed,
            the number of memory channels and the CPU&apos;s cache, seen through JavaScript. A PC running a single
            stick of RAM (single channel) will often show a noticeably lower figure than the same PC with two matched
            sticks, which is worth knowing if you&apos;re deciding on an upgrade.
          </p>
          <h3>GPU shader</h3>
          <p>
            A WebGL 2 fragment shader runs a 256-step loop on every pixel of a 1024 × 1024 image and the page counts how
            many loop iterations per second your GPU completes. Dedicated graphics cards should beat integrated ones by
            a wide margin. If a gaming laptop scores close to an integrated chip, the browser is probably running on the
            integrated GPU: check the{" "}<Link href="/gpu-detector/">GPU detector</Link>{" "}to see which one it&apos;s using.
          </p>
          <h2>Getting a fair result</h2>
          <ol>
            <li>Plug in the laptop and set Windows power mode to Best performance (Settings &gt; System &gt; Power &amp; battery).</li>
            <li>Close games, video calls and other heavy tabs.</li>
            <li>Keep this tab in front while the test runs; browsers slow down background tabs.</li>
            <li>Run it twice and use the second result, after caches and the JavaScript engine have warmed up.</li>
          </ol>
          <h2>Using it to find a problem</h2>
          <p>
            The history table keeps your last ten runs in this browser. That makes before-and-after checks easy: run it,
            clean the laptop&apos;s fans or change the power plan, run it again. A big gap between plugged-in and
            on-battery runs is normal for laptops. A gap that appears after the machine has been running for a while
            points to heat. For a broader overview of the machine, see{" "}<Link href="/check-my-pc/">Check my PC</Link>, and
            to see whether your GPU meets a game&apos;s requirements, try{" "}<Link href="/can-my-gpu-run/">Can my GPU run
            it?</Link>
          </p>
        </>
      }
    >
      <PerfTest />
    </ToolPage>
  );
}
