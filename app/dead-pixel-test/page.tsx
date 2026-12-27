import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { DeadPixelTest } from "@/components/tools/DisplayTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/dead-pixel-test/";
const DESC = "Free full-screen dead pixel test: cycle solid black, white, red, green, blue and grey to find dead, stuck or hot pixels and backlight problems on any monitor or laptop.";
export const metadata = pageMeta({ title: "Dead Pixel Test — Full-Screen Monitor Check Online", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I check my monitor for dead pixels?", a: "Clean the screen, press Start full-screen test, and look closely at each solid color from a normal viewing distance, then up close. A dot that stays black on every color is dead; a dot that stays red, green, blue or white is stuck or hot." },
  { q: "What's the difference between a dead and a stuck pixel?", a: "A dead pixel gets no power and stays black, most visible on white. A stuck pixel has one or more subpixels permanently on, so it shows as a colored dot, most visible on black. Stuck pixels can sometimes be revived; dead ones usually can't." },
  { q: "Can a dead pixel spread?", a: "A single dead or stuck pixel normally stays as it is. Lines, growing clusters or patches that appear after a knock suggest physical damage to the panel, which is a different problem." },
  { q: "Should I test a new monitor right away?", a: "Yes. Many retailers and manufacturers have a short window for returns or pixel-policy claims, so test within the first days. Check the manufacturer's pixel policy for how many defects they accept before replacing a panel." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Dead pixel test"
      intro={<>Fill your screen with solid colors to spot dead, stuck and hot pixels, uneven backlight and dirty-screen effect. Works on monitors, laptops, TVs and phones.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/refresh-rate-test/", "/screen-resolution/", "/hdr-check/", "/keyboard-tester/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>Each color is designed to expose a different fault:</p>
          <table>
            <thead><tr><th>Screen</th><th>What you&apos;re looking for</th><th>Likely fault</th></tr></thead>
            <tbody>
              <tr><td>Black</td><td>A bright white or colored dot</td><td>Stuck or hot pixel</td></tr>
              <tr><td>White</td><td>A black dot</td><td>Dead pixel</td></tr>
              <tr><td>Red, green, blue</td><td>A dot that stays dark on one color only</td><td>Dead subpixel</td></tr>
              <tr><td>Cyan, magenta, yellow</td><td>Dots missing one channel</td><td>Stuck or dead subpixel, seen from another angle</td></tr>
              <tr><td>Black, in a dark room</td><td>Glowing edges or corners</td><td>Backlight bleed (or IPS glow)</td></tr>
              <tr><td>Mid grey</td><td>Darker blotches or vertical bands</td><td>Uniformity issues / dirty screen effect</td></tr>
            </tbody>
          </table>
          <h3>Make sure it&apos;s a pixel, not dust</h3>
          <p>
            Dust sits on top of the screen and usually looks soft and grey. A dead pixel is a perfectly sharp square
            that doesn&apos;t move when you look from a slight angle. Wipe the screen with a dry microfibre cloth before
            you start. To pin down a defect, note its position (for example, &quot;about 3 cm from the top right&quot;)
            and take a photo with your phone for a warranty claim.
          </p>
          <h3>Backlight bleed vs IPS glow</h3>
          <p>
            On a black screen in a dark room, most LCDs show some light at the edges. <strong>Bleed</strong>{" "}stays in
            the same place and shape when you move your head.{" "}<strong>IPS glow</strong>{" "}changes and shifts as you move,
            and is a normal property of IPS panels viewed at an angle. OLED screens have neither; on OLED, look instead
            for faint image retention on the grey screen.
          </p>
          <h2>Can I fix a stuck pixel?</h2>
          <p>
            Sometimes. Stuck pixels can occasionally be revived by rapidly cycling colors over the spot for a while, or
            by very gentle pressure with a soft cloth while the screen is off and on. Results are hit and miss, and
            pressing too hard can damage the panel. A truly dead pixel (black on every color) generally can&apos;t be
            fixed. Read{" "}<Link href="/blog/dead-pixel-vs-stuck-pixel/">dead pixel vs stuck pixel</Link>{" "}for the details
            and what warranties usually cover.
          </p>
          <p>
            While you&apos;re checking a new monitor, confirm its <Link href="/refresh-rate-test/">refresh rate</Link>{" "}and
            native{" "}<Link href="/screen-resolution/">resolution</Link>{" "}too.
          </p>
        </>
      }
    >
      <DeadPixelTest />
    </ToolPage>
  );
}
