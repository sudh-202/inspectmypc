import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import GpuBenchmark from "@/components/tools/bench/GpuBenchmark";
import { pageMeta } from "@/lib/seo";

const PATH = "/gpu-benchmark/";
const DESC = "Free online GPU benchmark: three rendered 1080p scenes in WebGPU or WebGL 2 with uncapped average FPS, 1% lows, frame-time graphs and a score. No download.";
export const metadata = pageMeta({ title: "GPU Benchmark Online — Free Graphics Card Test in Browser", description: DESC, path: PATH });

const FAQS = [
  { q: "Can I benchmark my GPU online for free?", a: "Yes. This page renders three 3D scenes at 1920 × 1080 inside your browser and reports average FPS, 1% lows and a score. It takes about 25 seconds and needs no download or account." },
  { q: "Why isn't the result capped at my monitor's refresh rate?", a: "The test doesn't wait for the screen. It draws frames back to back and times how long the GPU takes to finish each one, so a fast card can show several hundred FPS on a 60 Hz display." },
  { q: "Is this comparable with 3DMark or game benchmarks?", a: "No. Browsers add overhead and limit which GPU features a page can use, and the scenes are different. Compare runs of this page with each other, not with 3DMark scores or in-game frame rates." },
  { q: "Why does my gaming laptop score like integrated graphics?", a: "The browser is probably using the integrated GPU to save power. Set your browser to the high-performance GPU in Windows graphics settings or the NVIDIA or AMD control panel, restart it and run the test again." },
  { q: "Should I use WebGPU or WebGL 2?", a: "Leave it on Auto. WebGPU is the newer API and is used when your browser supports it; WebGL 2 is the fallback. Scores from the two aren't identical, so compare runs that used the same API." },
  { q: "What does 1% low mean?", a: "It is the average frame rate across the slowest 1% of frames. A 1% low far below the average means stutter, even when the average looks fine." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="GPU benchmark"
      intro={<>Three real rendered scenes at 1920 × 1080, in WebGPU where your browser supports it and WebGL 2 where it doesn&apos;t. You get uncapped average FPS, 1% lows, a frame-time graph for each scene and one score.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/gpu-stress-test/", "/gpu-detector/", "/webgpu-check/", "/cpu-benchmark/", "/check-my-pc-performance/", "/refresh-rate-test/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The benchmark draws three scenes for six seconds each, always at 1920 × 1080 no matter how big the window
            is, so a result from a laptop and one from a 4K desktop are measuring the same job.
          </p>
          <ul>
            <li><strong>Instanced geometry:</strong> 250,000 lit, moving cubes, about three million triangles. It leans on vertex processing and triangle setup.</li>
            <li><strong>Particles and post-processing:</strong> 300,000 blended particles followed by a two-pass blur. It leans on fill rate, blending and texture sampling.</li>
            <li><strong>Ray-marched scene:</strong> every pixel runs the same long piece of arithmetic, with soft shadows and ambient occlusion. It is pure shader math.</li>
          </ul>
          <h3>Average FPS, 1% low and the graph</h3>
          <p>
            Average FPS is frames divided by the time the GPU spent on them. 1% low is the average across the slowest
            1% of frames, so it shows stutter the average hides. In the frame-time graph a flat line is what you want;
            tall spikes are hitches. A single spike at the start of a scene is usually the driver compiling shaders.
          </p>
          <h3>The score</h3>
          <p>
            Each scene scores 1000 × average FPS ÷ 60, so 1000 points means 60 FPS at 1080p in that scene. The overall
            score is the geometric mean of the three. We don&apos;t publish reference scores for other graphics cards
            yet, so use it to compare your own runs: before and after a driver update, plugged in against on
            battery, or WebGPU against WebGL 2.
          </p>
          <h2>How it gets past the vsync cap</h2>
          <p>
            A browser normally draws once per screen refresh, so counting animation frames would show 60 on every
            60 Hz monitor. Instead, this test sends frames back to back and, after each one, waits for the GPU to
            confirm the work is finished: it reads one pixel back in WebGL 2, and waits on{" "}
            <code>onSubmittedWorkDone</code>{" "}in WebGPU. The time from sending a frame to that confirmation is the
            frame time. That wait adds a fraction of a millisecond per frame, which matters only on very fast cards.
          </p>
          <h2>What the browser can&apos;t see</h2>
          <p>
            A web page can&apos;t read video memory size, GPU temperature, clock speed or driver version, and
            it can&apos;t use ray-tracing hardware, upscalers or the latest shader features. Privacy settings may
            also hide the exact GPU name. So this is a measure of how fast your GPU runs browser graphics, not a
            prediction of game frame rates.
          </p>
          <h2>What to do next</h2>
          <p>
            If the score looks low for your card, check which GPU the browser is using with the{" "}
            <Link href="/gpu-detector/">GPU detector</Link>{" "}and make sure hardware acceleration is on. To see whether
            performance holds up as the card heats, run the{" "}<Link href="/gpu-stress-test/">GPU stress test</Link>. To
            check a specific game&apos;s requirements, use{" "}<Link href="/can-my-gpu-run/">Can my GPU run it?</Link>{" "}
            Every test on the site is listed on the <Link href="/benchmarks/">benchmarks page</Link>.
          </p>
        </>
      }
    >
      <GpuBenchmark />
    </ToolPage>
  );
}
