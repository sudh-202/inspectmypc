import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { ScreenTool } from "@/components/tools/SystemTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/screen-resolution/";
const DESC = "What is my screen resolution? See your resolution, real pixel count, viewport size, pixel ratio, aspect ratio and color depth instantly in your browser.";
export const metadata = pageMeta({ title: "Screen Resolution Checker — What Is My Screen Resolution?", description: DESC, path: PATH });

const FAQS = [
  { q: "What is my screen resolution?", a: "The large number at the top of this page is your estimated physical resolution: the CSS screen size multiplied by the pixel ratio. Reset browser zoom with Ctrl + 0 (Cmd + 0 on Mac) for an accurate reading." },
  { q: "What's the difference between screen resolution and viewport size?", a: "Screen resolution is the whole display. The viewport is the area inside the browser window where pages are drawn, so it's smaller and changes when you resize the window or open the developer tools." },
  { q: "What is pixel ratio (DPR)?", a: "Device pixel ratio is how many physical pixels make up one CSS pixel. It's 1 on a standard monitor at 100% scaling, 1.25 or 1.5 on many Windows laptops, 2 on Retina Macs and 2 to 3 on most phones." },
  { q: "Why does it say 1536 × 864 when my laptop is 1080p?", a: "Windows is scaling the display to 125%. 1920 ÷ 1.25 = 1536. The physical figure at the top, which multiplies by the pixel ratio, should show 1920 × 1080." },
  { q: "How do I change my screen resolution?", a: "On Windows, go to Settings > System > Display > Display resolution and pick the option marked Recommended, which is the panel's native resolution. On a Mac, use System Settings > Displays." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="What is my screen resolution?"
      intro={<>Your display&apos;s resolution, real pixel count, scaling, viewport and color depth, updated live as you resize the window.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/refresh-rate-test/", "/dead-pixel-test/", "/hdr-check/", "/check-my-pc-specs/", "/gpu-detector/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            Browsers measure in <strong>CSS pixels</strong>, a unit that stays roughly the same physical size whatever
            the screen. Your operating system decides how many real pixels make up one CSS pixel; that&apos;s the{" "}
            <strong>pixel ratio</strong>. Multiply the two and you get the panel&apos;s actual resolution, which is
            the headline number.
          </p>
          <table>
            <thead><tr><th>Common physical resolution</th><th>Name</th><th>Typical at 125% / 150% scaling</th></tr></thead>
            <tbody>
              <tr><td>1366 × 768</td><td>HD</td><td>Usually 100% (no scaling)</td></tr>
              <tr><td>1920 × 1080</td><td>Full HD / 1080p</td><td>1536 × 864 / 1280 × 720</td></tr>
              <tr><td>2560 × 1440</td><td>QHD / 1440p</td><td>2048 × 1152 / 1707 × 960</td></tr>
              <tr><td>2560 × 1600</td><td>WQXGA (16:10)</td><td>2048 × 1280 / 1707 × 1067</td></tr>
              <tr><td>3840 × 2160</td><td>4K UHD</td><td>3072 × 1728 / 2560 × 1440</td></tr>
            </tbody>
          </table>
          <p>
            Because pixel ratio also includes browser zoom, zooming to 110% makes your screen look like a different
            resolution. Reset zoom before trusting the number. Fractional scaling (like 1.25) can also produce
            physical values that are off by one pixel from the panel&apos;s true size, which is just rounding.
          </p>
          <h3>Viewport and available area</h3>
          <p>
            The viewport is what web designers care about: it decides which mobile or desktop layout a site shows. The
            available area is the screen minus the Windows taskbar or macOS menu bar and Dock, which is the most room a
            maximised window can have.
          </p>
          <h3>Color depth</h3>
          <p>
            Almost every display reports 24-bit (8 bits per color channel, about 16.7 million colors). 30-bit appears
            on some 10-bit setups, though most browsers still report 24 even then. HDR support is a separate question;
            the{" "}<Link href="/hdr-check/">HDR and color check</Link>{" "}tests that directly.
          </p>
          <h2>Is my monitor running at its native resolution?</h2>
          <p>
            Text that looks soft or slightly blurry on an LCD usually means the resolution doesn&apos;t match the
            panel&apos;s native one. In Windows, Settings &gt; System &gt; Display marks the native resolution as
            Recommended. Change scaling, not resolution, if things look too small. While you&apos;re checking the
            display, the{" "}<Link href="/refresh-rate-test/">refresh rate test</Link>{" "}confirms you&apos;re getting the Hz
            you paid for and the{" "}<Link href="/dead-pixel-test/">dead pixel test</Link>{" "}checks the panel itself.
          </p>
        </>
      }
    >
      <ScreenTool />
    </ToolPage>
  );
}
