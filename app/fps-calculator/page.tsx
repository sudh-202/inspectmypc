import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import FpsCalculator from "@/components/tools/fps/FpsCalculator";
import { pageMeta } from "@/lib/seo";
import { UPSCALER_SOURCES } from "@/lib/fps";

const PATH = "/fps-calculator/";
const DESC = "Convert FPS to frame time, estimate FPS at another resolution as a range, see DLSS, FSR and XeSS render sizes, and find 1% lows from your own frame data.";
export const metadata = pageMeta({ title: "FPS Calculator: Frame Time, 1% Lows and Upscaler Resolution", description: DESC, path: PATH });

const FAQS = [
  { q: "Does this page tell me what FPS a game will get?", a: "No. It never contains game benchmark numbers. Every result comes from values you enter, such as an FPS you measured yourself, a frame-time log or a resolution, so it works as a calculator and not as a database of game performance." },
  { q: "How accurate is the settings predictor?", a: "It gives a range, not a measurement. The upper and lower ends come from the pixel-count rule and from the case where resolution changes nothing. CPU-bound games, upscalers, running out of VRAM and engine frame caps all move real results outside the simple rule, so measure in the game to be sure." },
  { q: "How do you calculate 1% low and 0.1% low?", a: "The 1% low is the average of the slowest 1% of frames, converted to FPS, with at least one frame counted. The 0.1% low is the same with the slowest 0.1%. This matches the site's GPU benchmark. Some tools use the 99th-percentile frame time instead, so the page shows that value too." },
  { q: "Where do the DLSS, FSR and XeSS scale factors come from?", a: "From each vendor's own documentation: NVIDIA's DLSS programming guide and developer blog, AMD's GPUOpen FSR manuals and Intel's XeSS developer guide. The links are listed below the tool and at the end of the guide. Modes that could not be confirmed in those documents are left out." },
  { q: "Why does my measured refresh rate show 143.8 Hz instead of 144?", a: "The page times a run of animation frames in your browser, and a small timing error is normal. When the measured value is close to a standard rate, such as 144 Hz, the page names that rate. A browser or power setting can also cap what a web page sees." },
  { q: "What file formats can the frame-time analyzer read?", a: "Plain text with one number per line, a comma-separated list, or a CSV with a header row. Columns named MsBetweenPresents, MsBetweenDisplayChange or FrameTime are read as milliseconds, and Framerate or FPS columns as FPS. Everything is processed in your browser, and nothing is uploaded." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="FPS calculator"
      intro={<>Four small calculators for frame rate: convert FPS to frame time, estimate a range at another resolution, see what DLSS, FSR and XeSS render internally, and analyze your own frame-time log. Every result comes from numbers you provide.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/gpu-benchmark/", "/refresh-rate-test/", "/gpu-stress-test/", "/screen-resolution/", "/input-lag-test/", "/upgrade-advisor/"]}
      guide={
        <>
          <h2>Frame time is the number that matters</h2>
          <p>
            FPS is a rate and frame time is a duration: 1000 ÷ FPS gives milliseconds per frame, so 144 FPS is 6.94 ms. Durations add up, which is why frame time is the better way to
            reason about performance. A 60 FPS game spends 16.7 ms on each frame, and every task, CPU work, GPU work and waiting, has to fit inside that budget.
          </p>
          <h2>How to use each tool</h2>
          <ul>
            <li><strong>Frame time.</strong> Convert in either direction, then enter your GPU and CPU times to see what share of each target&apos;s budget they use.</li>
            <li><strong>Settings predictor.</strong> Enter an FPS you measured and a new resolution. Pixel count is a first-order guide when the GPU is the limit, and the page shows a range because other limits break the rule.</li>
            <li><strong>Upscaler resolution.</strong> See the internal render size for each DLSS, FSR and XeSS mode at your output resolution, and how many pixels that saves.</li>
            <li><strong>Frame-time analyzer.</strong> Paste a capture to get average FPS, 1% and 0.1% lows, the worst frame and a count of stutter frames.</li>
          </ul>
          <h2>Averages hide stutter</h2>
          <p>
            Two runs can share an average FPS and feel very different. The 1% and 0.1% lows describe the slowest frames, which is where hitches live. A frame longer than twice the median is
            counted here as a stutter frame. Capture tools such as PresentMon and CapFrameX export the data this page reads, and the{" "}
            <Link href="/refresh-rate-test/">refresh rate test</Link> checks that your monitor runs at the rate you expect. To run a benchmark in the browser, try the{" "}
            <Link href="/gpu-benchmark/">GPU benchmark</Link>.
          </p>
          <h2>Reading the predictor and the upscaler table</h2>
          <p>
            Going from 1080p to 1440p draws 1.78 times as many pixels, and 1080p to 4K draws four times as many. If a game were limited only by pixel work, FPS would fall by the same factor.
            Most games are not that pure, so the predictor shows how far the result can sit from that extreme, and your own GPU-bound estimate narrows it.
          </p>
          <p>
            An upscaler renders at a lower internal resolution and reconstructs the output. The scale factor applies to each axis, so a 2.0× mode renders a quarter of the pixels. The table
            shows the render size and the pixel saving, and leaves the speed-up for you to measure, because it depends on where your frame time goes.
          </p>
          <h2>Taking a clean capture</h2>
          <p>
            Record at least a minute of normal play with the same settings throughout, and avoid menus and loading screens, which add long frames that are not gameplay. More frames also make the 0.1% low meaningful.
          </p>
          <h2>Sources for the upscaler scale factors</h2>
          <ul>
            {UPSCALER_SOURCES.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>. {s.note}
              </li>
            ))}
          </ul>
        </>
      }
    >
      <FpsCalculator />
    </ToolPage>
  );
}
