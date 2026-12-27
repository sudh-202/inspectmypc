import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { RefreshRateTest } from "@/components/tools/DisplayTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/refresh-rate-test/";
const DESC = "What is my monitor's refresh rate? Measure your display's real Hz in the browser, see frame time and jitter, and spot skipped frames. Works for 60, 120, 144, 240 Hz and more.";
export const metadata = pageMeta({ title: "Refresh Rate Test — Check Your Monitor Hz Online", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I check my monitor's refresh rate?", a: "Open this page and wait two seconds; the big number is the rate your browser is drawing at, which matches the display's current refresh rate in most setups. On Windows you can also see it in Settings > System > Display > Advanced display." },
  { q: "Why does my 144 Hz monitor show 60 Hz?", a: "Usually the refresh rate is still set to 60 Hz in Windows, the cable or port can't carry 144 Hz at your resolution (common with older HDMI), the monitor is plugged into the motherboard instead of the graphics card, or a battery-saving mode has lowered it." },
  { q: "What are skipped frames?", a: "Frames where the browser missed its chance to draw, so the previous image stayed on screen for an extra refresh. A few during page load are normal. A steady count while the page is idle points to a busy CPU or GPU, power saving, or browser extensions." },
  { q: "Does this work with G-Sync, FreeSync or ProMotion?", a: "Yes, but variable refresh can make the reading sit below the maximum when the screen has little to update. Move the mouse or scroll for a moment, or check the reading against your OS setting." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Refresh rate test"
      intro={<>Measures the rate your display is really refreshing at, in Hz, along with frame time, jitter and skipped frames. Leave this tab in front for a couple of seconds.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/dead-pixel-test/", "/screen-resolution/", "/hdr-check/", "/gpu-detector/", "/mouse-test/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            Browsers draw the page once per display refresh and tell the page exactly when each frame starts. We time
            the gaps between frames, take the median, and convert it to Hz. The big number is that measurement rounded
            to the nearest common refresh rate; the raw figure beside it shows the exact value, which is often a little
            off (59.94 Hz for &quot;60 Hz&quot; TV timings, for example).
          </p>
          <h3>Frame time</h3>
          <p>Frame time is simply 1000 ÷ Hz: 16.67 ms at 60 Hz, 8.33 ms at 120 Hz, 6.94 ms at 144 Hz, 4.17 ms at 240 Hz.</p>
          <h3>Jitter</h3>
          <p>
            Jitter is how much the frame times vary. Under about 1 ms is very steady. Higher values mean the browser is
            sometimes late, which you may feel as stutter while scrolling. Background tabs, heavy extensions and power
            saving are the usual causes.
          </p>
          <h3>Skipped frames and the frame strip</h3>
          <p>
            The strip lights one cell per frame. At high refresh rates it looks like a smooth sweep; a visible jump or
            flash means a frame was skipped. The counter adds up every gap longer than one and a half frames since the
            page loaded. Switching tabs resets the measurement.
          </p>
          <h2>Getting the refresh rate you paid for</h2>
          <ol>
            <li><strong>Windows:</strong> Settings &gt; System &gt; Display &gt; Advanced display, then pick the highest rate under Choose a refresh rate. Pick the right monitor at the top if you have more than one.</li>
            <li><strong>macOS:</strong> System Settings &gt; Displays &gt; Refresh Rate (shown for displays that support more than one rate).</li>
            <li><strong>Cable and port:</strong> use DisplayPort or an HDMI version and cable that support your resolution and refresh rate, plugged into the graphics card.</li>
            <li><strong>Laptops:</strong> plug in, and check that battery saver or the manufacturer&apos;s utility isn&apos;t forcing 60 Hz.</li>
            <li><strong>Graphics driver:</strong> update it; NVIDIA, AMD and Intel control panels can also set the refresh rate per display.</li>
          </ol>
          <p>
            More detail, including how browser-based tests compare with the OS setting, is in <Link href="/blog/refresh-rate-test-explained/">refresh rate test explained</Link>. While
            you&apos;re checking the panel, run the{" "}<Link href="/dead-pixel-test/">dead pixel test</Link>.
          </p>
        </>
      }
    >
      <RefreshRateTest />
    </ToolPage>
  );
}
