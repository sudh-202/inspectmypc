import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { UniformityTest } from "@/components/tools/screen/UniformityTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/screen-uniformity-test/";
const DESC = "Yellow tint test and screen uniformity test: full-screen white and grey fields to check for yellow patches, pink or green tint and uneven brightness.";
export const metadata = pageMeta({ title: "Yellow Tint Test — Screen Uniformity & Tint Check", description: DESC, path: PATH });

const FAQS = [
  { q: "Why does my screen look yellow?", a: "Most often a warm-light feature is on: Night Light in Windows, Night Shift or True Tone on Apple devices, an eye comfort mode on Android, or f.lux. A warm color preset in the monitor menu or a wrong color profile does the same. If only part of the screen is yellow, it's more likely the panel itself." },
  { q: "How do I test for a yellow tint or yellow spot?", a: "Open the pure white field full screen and look for areas that are warmer than the rest, then repeat on 90% and 75% grey. Turn on split view to compare halves or quadrants, and use the location grid to note where the patch is." },
  { q: "Does a yellow tint on a new phone or laptop go away?", a: "Sometimes. Owners often report a faint yellow band or corner on new devices that fades over days or weeks, usually put down to adhesive in the screen that is still curing. It isn't guaranteed, so don't let the return window close while you wait." },
  { q: "What is dirty screen effect?", a: "Dirty screen effect is uneven brightness that looks like smudges, blotches or vertical bands on flat colors, most visible on mid grey and when the picture pans. It comes from the backlight or panel, not from dirt, and cleaning won't remove it." },
  { q: "Is a yellow tint covered by warranty?", a: "It depends on the maker and how visible it is. A clear patch, band or pressure mark is usually treated as a defect; a slight overall warmth that falls within the panel's tolerance often isn't. A return inside the retailer's window is the simpler route." },
  { q: "Can a website measure my screen's color?", a: "No. A web page can't see the light your screen emits, so it can't measure color temperature or tint. This test shows flat fields so you can judge by eye; a real measurement needs a colorimeter." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Yellow tint and screen uniformity test"
      intro={<>Seeing a yellow patch, a pink or green cast, dirty screen effect or one side dimmer than the other? Fill the screen with flat white and grey fields and compare areas side by side.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/screen-test/", "/backlight-bleed-test/", "/dead-pixel-test/", "/color-banding-test/", "/burn-in-test/", "/hdr-check/"]}
      guide={
        <>
          <h2>How to run the test</h2>
          <p>
            Set brightness to where you normally use it and open <strong>pure white</strong>{" "}full screen. Sit at your usual
            distance and look straight on. Step down through the greys with the arrow keys. Tint that hides at full white
            often shows on 90% or 75% grey, blotches show best on 50%, and OLED casts show on the darkest field. Then turn on{" "}
            <strong>split view</strong>: with the screen cut into tiles, it&apos;s far easier to say &quot;the left half is
            warmer&quot; than to judge a slow fade.
          </p>
          <h2>What a pass and a fail look like</h2>
          <p>
            No screen is perfectly even. A slight darkening toward the corners, and a white that is a touch warmer or cooler
            than your phone&apos;s, are normal. A fail is something you can point at: a yellow or pink patch, a band along
            one edge, a corner that is clearly a different color, or blotches you notice in ordinary use. Check from a second
            angle. Tint that moves when you move your head is a viewing-angle effect of the panel type, not a defect in one spot.
          </p>
          <h2>What a yellow tint usually is</h2>
          <ul>
            <li><strong>A warm white point set in software.</strong> Night Light, Night Shift, True Tone, eye comfort modes and f.lux all shift the whole screen toward yellow, often on a schedule, so it seems to appear by itself in the evening.</li>
            <li><strong>A color profile or monitor preset.</strong> A wrong or corrupted ICC profile, or a Warm, Low Blue Light or Reader mode in the monitor menu.</li>
            <li><strong>Adhesive still curing.</strong> On some new phones, tablets and laptops a faint yellow band or corner fades over the first days or weeks. This is widely reported by owners, and not something every manufacturer confirms.</li>
            <li><strong>Ageing or pressure damage.</strong> Backlight parts and diffuser layers can yellow over years. A hard press or a bent lid leaves a localized bright or tinted mark.</li>
            <li><strong>Backlight non-uniformity.</strong> Edge-lit LCDs are rarely even, and the unevenness can carry a slight color shift.</li>
            <li><strong>OLED variation.</strong> OLED panels can show a green or pink cast in dark greys at low brightness, and uneven wear over time. See the <Link href="/burn-in-test/">burn-in test</Link>.</li>
          </ul>
          <h2>Rule out software before you blame the panel</h2>
          <p>
            Turn off every warm-light feature, set the monitor to its standard or sRGB preset, and reset the color profile to
            the default. Then take a screenshot of the white field and view it on another device. A screenshot captures what
            the computer sent, not what the panel showed, so a clean screenshot with a yellow screen means the display or its
            settings are responsible. Testing a second cable, port or computer rules out the signal.
          </p>
          <h2>When it&apos;s a hardware or warranty issue</h2>
          <p>
            If a patch stays in the same place with all software effects off, on every input and in the monitor&apos;s own
            menu, it&apos;s the panel. Photograph it on the white field with the location grid on, and note the grid
            reference. On a new device, return or exchange it inside the retailer&apos;s window instead of waiting to see
            whether it fades. Later on it becomes a warranty claim, and manufacturers differ on how much unevenness they accept.
          </p>
          <h2>Limits of a browser test</h2>
          <p>
            This page can&apos;t measure color. It can&apos;t tell you your white point in kelvin or how far off a patch is. It
            guarantees that every pixel is asked for the same value, so what you see differently is the screen. For other
            panel checks, run the{" "}<Link href="/backlight-bleed-test/">backlight bleed test</Link>, the{" "}
            <Link href="/dead-pixel-test/">dead pixel test</Link> or the full <Link href="/screen-test/">screen test</Link>.
          </p>
        </>
      }
    >
      <UniformityTest />
    </ToolPage>
  );
}
