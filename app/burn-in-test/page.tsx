import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { BurnInTest } from "@/components/tools/screen/BurnInTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/burn-in-test/";
const DESC = "Screen burn-in test for OLED and LCD: full-screen grey, red, green, blue and white fields that reveal image retention, plus an optional pixel refresher.";
export const metadata = pageMeta({ title: "Screen Burn-in Test — OLED & LCD Image Retention", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I check my screen for burn-in?", a: "Open the 50% grey field full screen and look for faint outlines of things that are usually on screen, like a taskbar, logo or game HUD. Then check red, green, blue and white, because burn-in often shows in one color more than the others." },
  { q: "What is the difference between image retention and burn-in?", a: "Image retention is temporary: a ghost of the previous picture that fades in minutes or hours. Burn-in is permanent: parts of the panel have worn unevenly and stay dimmer or tinted. If the mark is unchanged the next day, it's burn-in." },
  { q: "Can burn-in be fixed?", a: "Temporary retention clears by itself or after the display runs its built-in compensation cycle. Permanent OLED burn-in can't be repaired by any video, app or website; the only real fix is a replacement panel. A built-in panel refresh can make mild cases less visible." },
  { q: "Do LCD monitors get burn-in?", a: "LCDs, especially IPS panels, can show image persistence after a static picture has been up for hours, but it nearly always fades once the image changes. Permanent burn-in on a modern LCD is rare." },
  { q: "Does a pixel refresher website fix OLED burn-in?", a: "No. Flashing colors can't restore worn OLED subpixels, and running bright patterns for hours adds wear. It may help temporary retention on LCDs. For OLED, use the pixel refresh or panel refresh function in the display's own menu." },
  { q: "Is OLED burn-in covered by warranty?", a: "It varies a lot. Some makers cover burn-in for a set number of years on certain monitors and TVs, while others exclude it as wear from use. Check the warranty terms for your exact model and keep a photo of the test field as evidence." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Screen burn-in test"
      intro={<>Flat grey, red, green, blue and white fields that make burn-in and image retention stand out on OLED and LCD screens, with an honest guide to what can and can&apos;t be fixed.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/screen-test/", "/screen-uniformity-test/", "/dead-pixel-test/", "/backlight-bleed-test/", "/color-banding-test/"]}
      guide={
        <>
          <h2>How to run the test</h2>
          <p>
            Start with <strong>50% grey</strong>{" "}in a dim room. Mid grey is where a retained image shows most clearly. Look
            where static things normally sit: the edges of the screen, the taskbar or dock, the top bar, the corners where
            channel logos and game maps live. Then step through red, green and blue. Each color lights one set of
            subpixels, so an outline that appears on only one of them tells you which has worn. Finish on white to check for
            dim or yellowish areas.
          </p>
          <h2>What a pass and a fail look like</h2>
          <p>
            A pass is a field that looks flat, with no shapes you recognize. Slight unevenness without a recognizable outline
            is a uniformity matter; the{" "}<Link href="/screen-uniformity-test/">uniformity test</Link>{" "}is the better tool for
            that. A fail is a shape you can name: a clock, a row of icons, a letterbox bar, a health meter.
          </p>
          <h2>Retention, burn-in and persistence are different things</h2>
          <ul>
            <li><strong>Temporary image retention.</strong> A ghost of the last picture that fades. On OLED it comes from short-term changes in the pixel circuits and usually clears after the display rests or runs a compensation cycle.</li>
            <li><strong>Permanent OLED burn-in.</strong> Each OLED subpixel dims with use. Where a static element has run the same pixels harder for hundreds or thousands of hours, they end up dimmer than their neighbours for good. It doesn&apos;t fade.</li>
            <li><strong>LCD image persistence.</strong> Liquid crystals can hold a slight charge after showing a static image for a long time. It&apos;s common on IPS, looks like burn-in, and almost always clears within minutes to hours.</li>
          </ul>
          <p>
            To tell them apart, give it time. Use the display normally or leave it off for an hour, then test again. Fading
            means retention. No change after a day means burn-in.
          </p>
          <h2>About the pixel refresher</h2>
          <p>
            The optional refresher cycles full-screen colors or noise for a set time. It may help temporary retention on
            an LCD clear sooner, though ordinary varied content often does the same. It will not repair permanent OLED
            burn-in, and nothing a browser shows can. Running bright patterns for hours on an OLED only adds wear.
          </p>
          <p>
            For OLED, the right tool is the one built into the display, usually called pixel refresh, panel refresh or pixel
            cleaning. It measures the panel and adjusts how each pixel is driven. Most sets run a short cycle on their own
            after a few hours of use when you put them in standby, which is why you shouldn&apos;t cut the power at the wall
            straight after use. The manual says how often a manual run is advised.
          </p>
          <h2>What to do next</h2>
          <ul>
            <li><strong>Retention that fades:</strong> nothing is broken. Reduce static elements: hide the taskbar or dock, use a dark theme, lower brightness, and leave pixel shift and logo dimming switched on.</li>
            <li><strong>Burn-in on a display under warranty:</strong> photograph the grey and color fields and read the warranty terms for your model. Coverage for burn-in differs between makers and product lines.</li>
            <li><strong>Buying used:</strong> run this test before you pay. Burn-in is the most common hidden fault on second-hand OLED TVs, monitors and phones.</li>
          </ul>
          <h2>Limits of a browser test</h2>
          <p>
            This page can&apos;t detect burn-in for you or read the panel&apos;s usage hours. It puts flat fields on the
            screen and leaves the judgement to you. For other faults, try the{" "}
            <Link href="/dead-pixel-test/">dead pixel test</Link> or the full <Link href="/screen-test/">screen test</Link>.
          </p>
        </>
      }
    >
      <BurnInTest />
    </ToolPage>
  );
}
