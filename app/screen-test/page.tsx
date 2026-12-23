import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { ScreenTest } from "@/components/tools/screen/ScreenTest";
import { pageMeta } from "@/lib/seo";
import { ScreenSteps } from "@/components/Explainers";

const PATH = "/screen-test/";
const DESC = "Free online screen test: full-screen monitor test patterns for dead pixels, uniformity, gradients, gamma, sharpness, overscan, color bars and motion.";
export const metadata = pageMeta({ title: "Screen Test — Online Monitor Test Patterns, Full Screen", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test my monitor online?", a: "Press Start full-screen test and step through the patterns with the arrow keys. Each one targets a different fault: solid colors for dead pixels, flat greys for uniformity, gradients for banding, fine lines for sharpness and moving bars for ghosting. The hint on each pattern tells you what to look for." },
  { q: "Does the screen test work on a phone, tablet or TV?", a: "Yes. It runs in any modern browser. On a phone, tap to move to the next pattern. iPhones don't allow web pages to go truly full screen, so the pattern fills the browser window instead. On a TV, open this page in the TV's browser or connect a laptop." },
  { q: "Why do the 1-pixel lines look blurry or show colored bands?", a: "Usually the display isn't running at its native resolution, the browser is zoomed, or the signal is being scaled or chroma-subsampled on the way to the panel. Set the native resolution, put browser zoom at 100% and, on a TV, use PC or game mode with a 4:4:4 signal." },
  { q: "What should I check first on a new monitor?", a: "Dead and stuck pixels on the solid colors, backlight bleed on black in a dark room, uniformity on 50% grey, and that the refresh rate and resolution match what you paid for. Do it in the first few days, while a return is still simple." },
  { q: "Can this test calibrate my monitor?", a: "No. It shows reference patterns so you can spot faults and set brightness and contrast sensibly, but it can't measure color. Accurate calibration needs a colorimeter and calibration software." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Screen test"
      intro={<>Every monitor test pattern in one full-screen runner: solid colors, uniformity greys, gradients, black and white levels, gamma, sharpness, geometry, color bars and motion. Nothing to install.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/dead-pixel-test/", "/screen-uniformity-test/", "/backlight-bleed-test/", "/ghosting-test/", "/color-banding-test/", "/refresh-rate-test/"]}
      guide={
        <>
          <h2>How to run the screen test</h2>
          <ScreenSteps />
          <p>
            Wipe the screen with a dry microfibre cloth, set the display to its native resolution, and put browser zoom at
            100%. Let the screen warm up for a few minutes. Press <strong>Start full-screen test</strong>, then use the arrow
            keys or space to move through the patterns. The hint fades after two seconds; move the mouse to bring it back.
            For black and dark patterns, dim the room.
          </p>
          <h2>What each group shows, and what a pass looks like</h2>
          <ul>
            <li><strong>Solid colors.</strong> A pass is a clean field with no dots. A dark dot on white is a dead pixel; a bright or colored dot on black is stuck. The <Link href="/dead-pixel-test/">dead pixel test</Link> explains the difference.</li>
            <li><strong>Uniformity greys.</strong> Expect a little darkening toward the edges. Distinct blotches, stripes or a tinted patch are faults. The <Link href="/screen-uniformity-test/">uniformity test</Link> has split and grid modes for pinning them down.</li>
            <li><strong>Gradients.</strong> Smooth ramps should have no hard steps or colored bands. In stepped mode you should be able to tell all 32 steps apart, including the darkest two and the brightest two. For more, use the <Link href="/color-banding-test/">color banding test</Link>.</li>
            <li><strong>Black level and white saturation.</strong> On a well set up screen you can make out most of the near-black squares in a dim room and all or nearly all of the near-white ones. If the first several dark squares are missing, shadows are being crushed: check brightness, the monitor&apos;s black level setting, and that the graphics card isn&apos;t sending limited-range RGB to a PC monitor.</li>
            <li><strong>Gamma.</strong> From a distance the striped area averages to half brightness. The solid square that matches it marks the approximate gamma; 2.2 is the usual target.</li>
            <li><strong>Sharpness and text.</strong> One-pixel lines should be crisp and neutral. White halos around text mean the monitor&apos;s sharpness setting is too high.</li>
            <li><strong>Geometry and overscan.</strong> All four white edge lines must be visible, and circles must be round.</li>
            <li><strong>Color bars and viewing angle.</strong> Every bar should be distinct. The viewing-angle pattern shows how much the picture shifts when you look from off-centre.</li>
            <li><strong>Motion.</strong> Moving bars show trailing and stutter. The <Link href="/ghosting-test/">ghosting test</Link> goes further, and the <Link href="/refresh-rate-test/">refresh rate test</Link> confirms your Hz.</li>
          </ul>
          <h2>What a browser test can&apos;t tell you</h2>
          <p>
            A web page can draw exact pixel values, but it can&apos;t see the light coming off your screen. So this test
            can&apos;t measure brightness, contrast ratio, color accuracy or response time, and the gamma check is a rough
            guide rather than a reading. Your eyes are the instrument. Patterns are 8-bit sRGB, so HDR and 10-bit behaviour
            aren&apos;t covered; the <Link href="/hdr-check/">HDR check</Link> reports what your system exposes.
          </p>
          <p>
            Pixel-exact patterns also depend on a 1:1 path to the panel. Scaled resolutions, TV overscan and chroma
            subsampling all blur them. That is itself a useful result. Confirm your <Link href="/screen-resolution/">screen resolution</Link> if
            lines look soft.
          </p>
          <h2>If you find a problem</h2>
          <p>
            Note which pattern shows it and where on the screen, and take a photo from your normal viewing distance. On a new
            display, act inside the retailer&apos;s return window, which is usually easier than a warranty claim. Check the
            manufacturer&apos;s pixel policy, because many accept a small number of defective pixels before they will replace
            a panel. Faults that appear on every input and in the monitor&apos;s own menu are in the panel; faults that
            vanish with a different cable, port or computer are not.
          </p>
        </>
      }
    >
      <ScreenTest />
    </ToolPage>
  );
}
