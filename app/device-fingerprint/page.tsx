import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { FingerprintTool } from "@/components/tools/SystemTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/device-fingerprint/";
const DESC = "See your browser fingerprint: the attributes websites can read to recognise your device without cookies, and practical ways to reduce your privacy exposure.";
export const metadata = pageMeta({ title: "Device Fingerprint Viewer — See Your Browser Fingerprint", description: DESC, path: PATH });

const FAQS = [
  { q: "What is a browser fingerprint?", a: "It's the combination of details your browser reveals to every site, such as screen size, time zone, language, fonts, graphics card and how it draws text. Combined, they can be distinctive enough to recognise a browser across visits without cookies." },
  { q: "Is this tool tracking me?", a: "No. The attributes are read and hashed inside your browser, displayed to you, and not sent to or stored by us. The site does load Google Analytics to count page views, which is described in our privacy policy." },
  { q: "How can I reduce my fingerprint?", a: "Use a browser with fingerprinting protection: Brave's defaults, Firefox with Enhanced Tracking Protection set to Strict, or Tor Browser for the strongest protection. Avoid installing unusual fonts and many extensions, and keep the browser updated so you look like most other users." },
  { q: "Is my fingerprint unique?", a: "This page can't measure uniqueness, because that requires comparing you with a large database of other visitors, which we deliberately don't keep. Research projects like the EFF's Cover Your Tracks do that comparison if you want an estimate." },
  { q: "Why does my fingerprint ID change?", a: "Updating the browser, resizing to another monitor, changing zoom or language, or a browser that randomises canvas output (Brave does) all change the hash. A changing ID is a good sign for privacy." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Device fingerprint viewer"
      intro={<>The attributes any website can read from your browser without asking, combined into a fingerprint ID computed on your device.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/browser-checker/", "/check-my-pc-specs/", "/gpu-detector/", "/screen-resolution/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            Each row is something a website can read silently, with no permission prompt. On its own, each is common:
            millions of people use Chrome on Windows at 1920 × 1080. Fingerprinting works by combining them, so the
            question isn&apos;t whether one value is rare but how many values together narrow you down.
          </p>
          <h3>The rows that identify most</h3>
          <ul>
            <li><strong>Canvas rendering hash:</strong> the page draws text and shapes off-screen and hashes the pixels. Tiny differences in GPU, driver, font rendering and anti-aliasing change the result. If it changes every reload, your browser is adding noise on purpose.</li>
            <li><strong>GPU renderer:</strong> an exact model and driver string narrows the field a lot. Safari and hardened Firefox replace it with a generic label.</li>
            <li><strong>Fonts:</strong> we test 20 common families by measuring text width. Design and office software installs extra fonts that make a machine stand out.</li>
            <li><strong>Time zone and languages:</strong> unremarkable at home, distinctive when they don&apos;t match each other or your IP location.</li>
            <li><strong>Screen and available area:</strong> unusual resolutions, scaling, or a taskbar on the side all add detail.</li>
          </ul>
          <h3>The fingerprint ID</h3>
          <p>
            The ID is a SHA-256 hash of all the rows, cut to 32 characters. Reload the page: if it&apos;s the same, a
            site could link your visits even after you clear cookies. If it differs each time, something (usually
            canvas randomisation) is defeating this kind of tracking. Open the page in another browser on the same PC
            and you&apos;ll get a different ID, which shows how much the browser contributes.
          </p>
          <h2>What you can do about it</h2>
          <ol>
            <li><strong>Blend in:</strong> a mainstream, up-to-date browser with few extensions looks like many others.</li>
            <li><strong>Use built-in protection:</strong> Brave randomises canvas and other values by default; Firefox&apos;s Strict mode blocks known fingerprinting scripts; Safari reduces what it reports.</li>
            <li><strong>Separate identities:</strong> use different browsers or profiles for different parts of your life.</li>
            <li><strong>Tor Browser</strong> makes all users look alike, the strongest approach, at the cost of speed.</li>
          </ol>
          <p>See also the <Link href="/browser-checker/">browser checker</Link> for what your user-agent string reveals.</p>
        </>
      }
    >
      <FingerprintTool />
    </ToolPage>
  );
}
