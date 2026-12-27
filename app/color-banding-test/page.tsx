import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { BandingTest } from "@/components/tools/screen/BandingTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/color-banding-test/";
const DESC = "Color banding test: exact 8-bit grey, red, green, blue and dark-range gradients, one level per step, to reveal banding, 6-bit panels and wrong GPU output.";
export const metadata = pageMeta({ title: "Color Banding Test — Gradient & Bit Depth Check", description: DESC, path: PATH });

const FAQS = [
  { q: "What is color banding?", a: "Banding is when a smooth gradient, such as a sky or a dark shadow, breaks into visible stripes. It happens when there aren't enough distinct levels between two shades, either in the content itself or because the display chain discards some." },
  { q: "How do I test my monitor for color banding?", a: "Open the grey gradient full screen at 256 steps and look for hard edges or tinted stripes, then check the dark 0 to 32 gradient. Switch to 64 steps for comparison. If the 256-step gradient looks just as stepped, levels are being lost before they reach your eyes." },
  { q: "Is my monitor 8-bit or 6-bit + FRC?", a: "A browser can't read that. Many budget panels are 6-bit and use FRC, which flickers pixels between two levels to fake the ones in between. Done well it looks like 8-bit; done poorly you see faint shimmer or noise in dark gradients. The manufacturer's spec sheet or a panel database is the reliable source." },
  { q: "Can this test tell if my display is 10-bit?", a: "No. Web pages render in 8-bit sRGB, so this page can only send 256 levels per channel. It can show whether 8-bit is displayed cleanly, but proving 10-bit needs a 10-bit source and software." },
  { q: "Why do I see banding in videos and games but not here?", a: "Then the display is fine and the banding is in the content. Streaming video is heavily compressed and bands in dark scenes, and games can band in fog and skies. A smooth result on this page rules out the monitor and cable." },
  { q: "How do I fix banding on my monitor?", a: "Set the graphics card to full-range RGB at 8 bits per channel or higher, turn off Night Light and any custom color profile to test, and reset the monitor's picture mode, gamma and dynamic contrast settings. If it still bands on a different cable and computer, it's the panel." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Color banding test"
      intro={<>Gradients drawn one exact 8-bit level per step, in grey, red, green and blue, plus dark-range ramps where banding shows first. Compare 256, 64 and 32 steps to see what your display chain is doing.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/screen-test/", "/hdr-check/", "/screen-uniformity-test/", "/dead-pixel-test/", "/screen-resolution/"]}
      guide={
        <>
          <h2>How to run the test</h2>
          <p>
            Open the grey gradient full screen with steps set to 256 and look at it from your normal distance. Then go through
            red, green and blue, and finish with the two dark gradients in a dim room. Press S to switch between 256, 64 and
            32 steps. The coarser settings are there as a reference, so you know what real banding looks like on your screen.
          </p>
          <p>
            Every gradient is drawn on a canvas as solid bars, each one exactly one level apart. CSS gradients are avoided on
            purpose, because browsers render and dither them differently and you&apos;d be testing the browser.
          </p>
          <h2>What a pass looks like</h2>
          <p>
            On the full-range gradients at 256 steps, a good display shows a ramp with no hard edges and no colored stripes.
            Looking closely you may just make out very fine, even steps; that is the 8-bit signal itself. On the dark 0 to 32
            gradients you{" "}<em>should</em>{" "}see steps, because 33 levels are stretched across the whole screen. What matters
            there is that the steps are evenly spaced, stay neutral grey, and that the first few above black are visible.
          </p>
          <h2>What a fail looks like</h2>
          <ul>
            <li><strong>256 looks like 64.</strong> Wide, obvious bands across the full-range ramp mean levels are being dropped: a 6-bit path without dithering, or a setting that compresses the range.</li>
            <li><strong>Uneven steps.</strong> Some bands wide, some narrow, or two neighbours that look identical. Usually a color profile, calibration, Night Light or a monitor gamma mode remapping 256 levels onto fewer.</li>
            <li><strong>Tinted bands.</strong> Pink, green or blue stripes in the grey ramp mean the three channels aren&apos;t stepping together.</li>
            <li><strong>Crushed blacks.</strong> The left part of the dark gradient is one flat black block. Shadow detail is being lost.</li>
            <li><strong>Shimmer or crawling noise</strong> in dark gradients is dithering (FRC) at work. It&apos;s a trade-off, not a fault.</li>
          </ul>
          <h2>Common causes</h2>
          <ul>
            <li><strong>6-bit + FRC panels.</strong> Many budget monitors and laptops have a 6-bit panel that flickers between neighbouring levels to simulate 8-bit. Most do it well; some show bands or noise in dark tones.</li>
            <li><strong>GPU output settings.</strong> In the NVIDIA, AMD or Intel control panel, check the output color depth (8 bpc or higher) and that the range is Full, not Limited. Limited-range RGB on a PC monitor squeezes 256 levels into about 220 and washes out or crushes the ends.</li>
            <li><strong>Color management.</strong> Calibration curves and night modes are applied on top of the 8-bit signal, and can only remove levels.</li>
            <li><strong>Monitor processing.</strong> Dynamic contrast, black equalizer, non-default gamma and some picture modes.</li>
            <li><strong>HDMI to a TV.</strong> Chroma subsampling and video processing; use PC or game mode.</li>
          </ul>
          <h2>What this page can&apos;t tell you</h2>
          <p>
            The page itself is 8-bit sRGB. It can&apos;t send 10-bit values, so it can&apos;t prove a display or connection is
            10-bit, and it can&apos;t tell a true 8-bit panel from a good 6-bit + FRC one. It also can&apos;t read your GPU
            settings. The{" "}<Link href="/hdr-check/">HDR and color check</Link>{" "}shows the gamut and color depth your browser reports.
          </p>
          <h2>What to do next</h2>
          <p>
            Change one thing at a time and re-check: GPU range and depth, color profile, monitor picture mode, then a
            different cable or port. If banding survives all of that and a second computer, it&apos;s the panel. That is a
            characteristic of the model more often than a defect in your unit, so a return inside the window is more
            realistic than a warranty claim. For other checks, see the full{" "}<Link href="/screen-test/">screen test</Link>.
          </p>
        </>
      }
    >
      <BandingTest />
    </ToolPage>
  );
}
