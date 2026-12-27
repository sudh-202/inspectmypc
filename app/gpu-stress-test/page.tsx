import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import GpuStressTest from "@/components/tools/bench/GpuStressTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/gpu-stress-test/";
const DESC = "Free online GPU stress test: hold a heavy 1080p render for 1 to 30 minutes with live FPS, frame-time graph, 1% lows and a count of graphics driver resets.";
export const metadata = pageMeta({ title: "GPU Stress Test Online — Stability & Throttling Check", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I stress test my GPU online?", a: "Pick a load and a duration on this page and press Start. It renders a demanding scene at 1920 × 1080 every screen refresh and charts frame rate and GPU work time, with no download." },
  { q: "Which load should I choose?", a: "Pick the lightest level at which the page says the GPU is saturated, meaning each frame takes longer than one screen refresh. Heavy suits most integrated and mid-range graphics; fast dedicated cards need Extreme." },
  { q: "Can a browser GPU stress test damage my graphics card?", a: "It runs the same kind of work as a game. A healthy card will throttle or shut down to protect itself long before damage. Stop if you see artifacts or flicker, or the system becomes very hot." },
  { q: "What does a context-lost event mean?", a: "The browser lost its connection to the graphics driver, usually because the driver reset or the GPU stopped responding. One during a stress test is a sign of driver or hardware instability worth investigating." },
  { q: "Does it show GPU temperature or VRAM use?", a: "No. Browsers can't read either. Run a monitor such as HWiNFO or MSI Afterburner next to this page to see temperatures, fan speed and memory use." },
  { q: "Why did the test stop when I switched tabs?", a: "Browsers stop drawing hidden tabs, so the load disappears and the numbers would be meaningless. The test stops itself; keep the tab in front and start again." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="GPU stress test"
      intro={<>Holds a heavy 1080p render on your graphics hardware for as long as you choose, with live FPS, a frame-time graph and a stability summary. Use it to check cooling, a new driver or a second-hand card.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/gpu-benchmark/", "/cpu-stress-test/", "/gpu-detector/", "/webgpu-check/", "/refresh-rate-test/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The test draws one of the benchmark scenes once per screen refresh and, after every frame, waits for the
            GPU to confirm it has finished. That gives two live numbers: the frame rate actually delivered, and the
            GPU work time per frame in milliseconds.
          </p>
          <h3>Is the GPU really loaded?</h3>
          <p>
            Compare the work time with one screen refresh (16.7 ms at 60 Hz, 6.9 ms at 144 Hz). If the work takes 4 ms
            of a 16.7 ms refresh, the card is idle three quarters of the time and isn&apos;t being stressed; the page
            tells you so. Raise the load until work time is longer than one refresh. From then on the GPU is busy all
            the time and the frame rate shows what it can really do.
          </p>
          <h3>Drop vs first 30 seconds</h3>
          <p>
            The baseline is the average FPS over seconds 2 to 30. After a minute the page compares the latest 30
            seconds with it. More than 10% down is flagged as possible throttling and more than 15% as likely
            throttling. The wording is &quot;likely&quot; because a browser can&apos;t read GPU temperature or clock
            speed.
          </p>
          <h3>1% low, minimum and the graphs</h3>
          <p>
            A stable card draws two flat lines. Regular dips in FPS with matching spikes in work time point to the
            card heating, slowing, cooling and speeding up again. A 1% low far under the average means stutter.
          </p>
          <h3>Context-lost events</h3>
          <p>
            If the driver resets or the GPU hangs, the browser loses its graphics context. The page counts each one,
            rebuilds the scene and carries on if it can. On a healthy system this number stays at zero. Any other
            value under load suggests a driver problem, an unstable overclock or undervolt, overheating, or a
            failing card or power supply.
          </p>
          <h2>What the browser can&apos;t see</h2>
          <p>
            No temperature, fan speed, power draw or video memory use. Browser graphics also can&apos;t push a card
            as hard as FurMark, 3DMark stress loops or a demanding game, and the test only fills a small amount of
            video memory, so it won&apos;t find faults in memory it never touches. A clean run means &quot;no obvious
            problem under a sustained browser load&quot;, not a full hardware certification.
          </p>
          <h2>What to do next</h2>
          <ul>
            <li>Frame rate falls over time: clean dust from the heatsink, check the fans spin, improve case airflow, and plug a laptop in.</li>
            <li>Context lost or artifacts: update or cleanly reinstall the graphics driver, remove overclocks and undervolts, then test again.</li>
            <li>Laptop barely loaded on Extreme but slow in games: the browser may be on the integrated GPU. Check with the <Link href="/gpu-detector/">GPU detector</Link>.</li>
          </ul>
          <p>
            For a score you can compare between runs, use the <Link href="/gpu-benchmark/">GPU benchmark</Link>. To
            load the processor instead, run the{" "}<Link href="/cpu-stress-test/">CPU stress test</Link>. The full list
            is on the{" "}<Link href="/benchmarks/">benchmarks page</Link>.
          </p>
        </>
      }
    >
      <GpuStressTest />
    </ToolPage>
  );
}
