import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { BacklightBleedTest } from "@/components/tools/screen/BacklightBleedTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/backlight-bleed-test/";
const DESC = "Backlight bleed test: a full-screen black and dark grey check for light leaking at the edges, with steps to tell backlight bleed from IPS glow.";
export const metadata = pageMeta({ title: "Backlight Bleed Test — Check IPS Glow & Light Leaks", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test for backlight bleed?", a: "Darken the room, set brightness to about 50%, open the black field full screen and look at the edges and corners from your normal seat. Light patches that stay in the same place when you move your head are backlight bleed. Repeat at 100% brightness to see the worst case." },
  { q: "What is the difference between backlight bleed and IPS glow?", a: "Bleed is light leaking around the edge of the panel; it has a fixed position and shape whatever angle you look from. IPS glow is a hazy sheen, usually in the corners, that shifts, grows or fades as you move your head or sit further back. Glow is a normal property of IPS panels." },
  { q: "Is backlight bleed normal?", a: "A small amount is normal on almost every LCD, especially edge-lit ones, and is usually invisible with a picture on screen. It becomes a defect when you notice it in ordinary dark content at normal brightness." },
  { q: "Can backlight bleed be fixed?", a: "Not reliably. It comes from how the panel sits in its frame. It sometimes eases as a new display settles, and lowering brightness makes it less visible, but home fixes like loosening screws or massaging the panel risk damage and can void the warranty. A return or exchange is the dependable fix." },
  { q: "Do OLED screens have backlight bleed?", a: "No. OLED pixels make their own light and switch off completely for black, so there is no backlight to leak and no IPS glow. If an OLED shows light on a black screen, look for stuck pixels or a signal that isn't true black." },
  { q: "Does backlight bleed get worse over time?", a: "Usually it stays about the same. It can change with temperature, with pressure on the frame, or if a laptop lid gets flexed. Bleed that grows clearly or appears after a knock points to physical damage." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Backlight bleed test"
      intro={<>A full-screen black field, plus very dark greys, to show light leaking around the edges of an LCD. Use it in a dark room to tell backlight bleed from IPS glow.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/screen-test/", "/screen-uniformity-test/", "/dead-pixel-test/", "/burn-in-test/", "/hdr-check/"]}
      guide={
        <>
          <h2>How to run the test</h2>
          <p>
            Bleed only shows in the dark, so close the curtains or wait until evening and turn off the lights. Let the
            screen warm up for ten minutes. Set brightness to roughly 50%, press{" "}<strong>Start black screen</strong>, and
            wait for the hint to fade. Look at the whole panel from where you normally sit, then check again at 100%
            brightness.
          </p>
          <p>
            If your screen has local dimming or dynamic contrast, it may switch the backlight off on pure black and hide
            the problem. Turn those off for the test, or use the{" "}<strong>near black</strong>{" "}field, which keeps the backlight
            lit. The 5% and 10% greys show clouding: uneven lighter areas away from the edges.
          </p>
          <h2>Backlight bleed or IPS glow?</h2>
          <p>
            They look alike in a photo but behave differently.
          </p>
          <ul>
            <li><strong>Backlight bleed</strong> is light escaping around the edge of the LCD where the panel and frame don&apos;t seal perfectly. It shows as patches or streaks along an edge or in a corner, and it stays the same shape and place when you move your head.</li>
            <li><strong>IPS glow</strong> is a silvery, bluish or yellowish haze, mostly in the corners, caused by the way IPS panels pass light at an angle. Move your head and it shifts. Sit further back and it shrinks. Every IPS panel has some.</li>
            <li><strong>Clouding</strong> is blotchy unevenness in the middle of the screen, from pressure on the backlight layers.</li>
          </ul>
          <p>
            So the test is simple: look straight on, then move. Light that follows your viewpoint is glow. Light that
            doesn&apos;t is bleed.
          </p>
          <h2>Why OLED has neither</h2>
          <p>
            An LCD has a backlight that is always on behind the panel, and the liquid crystal layer can only block most of
            it. An OLED has no backlight: each pixel emits its own light and turns fully off for black. On an OLED this
            black screen should look as if the display is switched off. Mini-LED LCDs sit in between, with dimming zones that
            cut bleed but can cause halos around bright objects.
          </p>
          <h2>What counts as a pass</h2>
          <p>
            Some bleed on a black screen in a dark room at full brightness is normal for an LCD. Judge it the way you
            use the display: at your usual brightness, with a dark film or game on, can you see it? Faint glow in the corners
            that you only find with this test is a pass. A bright patch you notice during ordinary dark scenes is a fair
            reason to return or exchange.
          </p>
          <h2>What to do next</h2>
          <p>
            On a new monitor or laptop, decide inside the return window. Manufacturers rarely publish a bleed tolerance, and
            a warranty claim for bleed is harder to win than a simple return. Take a photo to document it, but lock the
            camera&apos;s exposure first, because automatic exposure makes mild bleed look severe. Corner markers help the
            camera focus. Replacement units vary, so the next one may be better or worse.
          </p>
          <h2>Limits of a browser test</h2>
          <p>
            This page can only ask every pixel for black; it can&apos;t measure how much light leaks. The judgement is yours.
            For the rest of the panel, try the{" "}<Link href="/screen-uniformity-test/">uniformity test</Link>, the{" "}
            <Link href="/dead-pixel-test/">dead pixel test</Link> or the full <Link href="/screen-test/">screen test</Link>.
          </p>
        </>
      }
    >
      <BacklightBleedTest />
    </ToolPage>
  );
}
