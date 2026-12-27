import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { HdrCheck } from "@/components/tools/DisplayTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/hdr-check/";
const DESC = "Is HDR on? Check HDR support, color gamut (sRGB, P3, Rec. 2020), color depth and display preferences in your browser, plus visual wide-gamut and banding tests.";
export const metadata = pageMeta({ title: "HDR Test & Color Gamut Check — Is My Display HDR?", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I know if my monitor supports HDR?", a: "If 'HDR output active' shows Yes, your browser is currently getting an HDR signal path from the OS. If it shows No, HDR may simply be switched off: on Windows go to Settings > System > Display and turn on Use HDR, then reload. The monitor's spec sheet confirms whether it supports HDR at all." },
  { q: "What does color gamut P3 mean?", a: "Display P3 is a wider range of colors than standard sRGB, especially deeper reds and greens. Most Macs, iPhones and many newer laptops and monitors cover it. If your screen reports P3, the right half of the red swatch will look more saturated than the left." },
  { q: "Why does my HDR monitor show No for HDR?", a: "Browsers report HDR only when the operating system is outputting HDR. Turn HDR on in Windows display settings (or check macOS uses an XDR or HDR-capable display), use a cable and port that support HDR, and make sure the browser is up to date." },
  { q: "What is gradient banding?", a: "Banding is when a smooth gradient shows visible steps. It's more noticeable on 6-bit panels, in dark tones, with heavy image compression, or when color settings are wrong. Some banding in the very dark strip is common on budget screens." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="HDR and color check"
      intro={<>Find out whether HDR is active, which color gamut your display reports, and what appearance preferences your system shares, with two quick visual tests.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/screen-resolution/", "/refresh-rate-test/", "/dead-pixel-test/", "/gpu-detector/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>HDR output active</h3>
          <p>
            This uses the CSS <code>dynamic-range</code>{" "}media query, which reports &quot;high&quot; when the browser
            can show HDR content on the current screen. On Windows that normally means Use HDR is switched on for that
            display. A Yes here doesn&apos;t tell you how bright or good the HDR is: monitors range from basic HDR400
            panels to bright mini-LED and OLED screens, and the difference is large.
          </p>
          <h3>HDR video supported</h3>
          <p>
            A separate check that some browsers use for video. On some devices this is Yes even when HDR for the rest of
            the screen is off, because video can be tone-mapped independently.
          </p>
          <h3>Color gamut</h3>
          <p>
            The widest gamut the display roughly covers. <strong>sRGB</strong>{" "}is the web standard most monitors target.{" "}
            <strong>Display P3</strong>{" "}is about a quarter larger and common on Apple devices and newer laptops.{" "}
            <strong>Rec. 2020</strong>{" "}is the much larger HDR video standard; displays reporting it cover a meaningful
            part of it, not all of it. The red swatch test lets you see the difference with your own eyes.
          </p>
          <h3>Color depth</h3>
          <p>
            Browsers almost always report 24-bit (8 bits per channel), even on 10-bit displays, so don&apos;t read too
            much into it. The banding test is a better practical check of how smooth gradients look.
          </p>
          <h3>Preferences</h3>
          <p>
            Dark mode, increased contrast, Windows High Contrast (forced colors), reduced motion and inverted colors
            are OS accessibility settings that websites can read to adapt their design. They&apos;re listed so you can
            confirm a setting is reaching the browser.
          </p>
          <h2>Turning HDR on</h2>
          <ul>
            <li><strong>Windows 11:</strong> Settings &gt; System &gt; Display, select the monitor, switch on Use HDR. The Windows HDR Calibration app helps set brightness levels.</li>
            <li><strong>macOS:</strong> HDR is automatic on displays that support it; for external monitors, check System Settings &gt; Displays for a High Dynamic Range option.</li>
            <li><strong>Connection:</strong> HDR at high resolutions and refresh rates needs DisplayPort or a recent HDMI port and cable.</li>
          </ul>
          <p>Check the rest of your display with the <Link href="/screen-resolution/">resolution checker</Link> and <Link href="/refresh-rate-test/">refresh rate test</Link>.</p>
        </>
      }
    >
      <HdrCheck />
    </ToolPage>
  );
}
