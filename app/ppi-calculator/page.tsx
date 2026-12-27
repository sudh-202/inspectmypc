import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { PpiCalculator } from "@/components/tools/misc/PpiCalculator";
import { pageMeta } from "@/lib/seo";

const PATH = "/ppi-calculator/";
const DESC = "Calculate PPI, pixel pitch, physical size, aspect ratio and retina viewing distance from a screen's diagonal and resolution, with a monitor comparison table.";
export const metadata = pageMeta({ title: "Screen Size and PPI Calculator, Pixel Density", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I calculate PPI?", a: "Take the diagonal of the resolution in pixels, which is the square root of width squared plus height squared, and divide it by the screen's diagonal in inches. A 27 inch 2560×1440 monitor works out to about 109 PPI." },
  { q: "What is a good PPI for a monitor?", a: "It depends on how far you sit. Around 90 to 110 PPI is typical for desktop monitors, and higher values make text and edges smoother. The retina distance in the results shows how far away you need to sit before pixels stop being resolvable." },
  { q: "Can the browser tell me my screen size in inches?", a: "No. Browsers know the resolution in pixels but not the physical dimensions, so you must enter the diagonal yourself. Measure the visible area corner to corner, or use the maker's spec." },
  { q: "What does retina distance mean?", a: "It is the distance beyond which one pixel covers less than one arcminute of your vision, the standard 20/20 limit. It is an estimate, and people with sharper vision may still notice pixels from farther away." },
  { q: "Why does 1366×768 show a strange aspect ratio?", a: "1366 and 768 share no common factor, so the reduced fraction is 683:384. It is sold as 16:9 because it is within a fraction of a percent of that shape." },
  { q: "Does the Use this screen button give the real resolution?", a: "It multiplies the screen width and height the browser reports by the device pixel ratio. That is right on most setups, but browser zoom and display scaling can skew it, so check against your OS display settings." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Screen size and PPI calculator"
      intro={<>Work out pixel density, pixel pitch, physical dimensions, aspect ratio and the distance at which pixels disappear, from the screen diagonal and resolution.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/screen-resolution/", "/refresh-rate-test/", "/dead-pixel-test/", "/hdr-check/", "/color-banding-test/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            <strong>PPI</strong>{" "}(pixels per inch) is how many pixels fit along one inch of the panel. It is the
            diagonal of the resolution in pixels divided by the diagonal of the screen in inches. The same resolution
            on a bigger screen has a lower PPI, which is why a 27 inch 1080p monitor looks coarser than a 24 inch one.
          </p>
          <p>
            <strong>Pixel pitch</strong>{" "}is the same idea turned around: the size of one pixel in millimetres, which
            is 25.4 divided by the PPI. Physical width and height come from the diagonal and the shape of the
            resolution, and assume square pixels on a flat panel.
          </p>
          <h3>Retina distance</h3>
          <p>
            The estimate uses the standard definition of 20/20 vision, which resolves detail of about one arcminute, a
            sixtieth of a degree. The distance is the pixel pitch divided by twice the tangent of half an arcminute.
            Past that distance, neighbouring pixels blur together for an average eye. It is an average, not a
            guarantee, and it isn&apos;t a pass or fail mark. People differ, and high-contrast text and thin lines can
            reveal pixels from farther away.
          </p>
          <p>
            Enter your usual viewing distance to see pixels per degree. A value of 60 or more means the screen is
            sharper than the 20/20 limit at that distance.
          </p>
          <h2>Why you need to enter the diagonal</h2>
          <p>
            A web page can read your resolution but not your screen&apos;s real size. A CSS pixel is defined against a
            fixed reference, not your actual panel, and the monitor&apos;s physical dimensions aren&apos;t exposed to
            sites. So this tool never claims to measure your display. The{" "}<em>Use this screen&apos;s resolution</em>{" "}
            button fills in the pixel count only. For the other numbers, measure the visible diagonal or use the spec
            sheet.
          </p>
          <h2>Choosing a size and resolution</h2>
          <ul>
            <li>The comparison table lists common pairings so you can see how PPI changes as size and resolution change.</li>
            <li>If you sit close, aim for a higher PPI or accept visible pixels at the edges of text.</li>
            <li>Operating systems scale the interface on dense screens. Check what your computer reports on the <Link href="/screen-resolution/">screen resolution</Link> page.</li>
            <li>To compare two screens fairly, compare PPI and retina distance rather than resolution alone.</li>
          </ul>
        </>
      }
    >
      <PpiCalculator />
    </ToolPage>
  );
}
