import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { BrowserTool } from "@/components/tools/HardwareTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/browser-checker/";
const DESC = "Check what browser you're using: name, exact version, rendering engine, and which modern features it supports. Instant browser detection with no downloads.";
export const metadata = pageMeta({ title: "Browser Checker — What Browser Am I Using?", description: DESC, path: PATH });

const FAQS = [
  { q: "What browser am I using?", a: "The name and version at the top of this page are read from your browser right now. In Chrome-based browsers the version comes from Client Hints, which gives the full build number." },
  { q: "How do I check if my browser is up to date?", a: "In Chrome go to Settings > About Chrome, in Edge Settings > About Microsoft Edge, in Firefox Help > About Firefox. Each checks for updates when you open that page. On iPhone and iPad, Safari updates with iOS." },
  { q: "Why does my browser say Chrome when I use Brave, Opera or Vivaldi?", a: "Most browsers are built on Chromium and send a Chrome-like user agent so sites work properly. We detect Edge, Opera, Vivaldi, Samsung Internet and Brave where they identify themselves, but some only reveal it partially." },
  { q: "What is a rendering engine?", a: "It's the part of the browser that draws pages. Chrome, Edge, Opera, Brave and Vivaldi use Blink. Firefox uses Gecko. Safari uses WebKit, and on iPhone and iPad every browser has historically used WebKit." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Browser checker: what browser am I using?"
      intro={<>Your browser&apos;s name, exact version and engine, plus a live check of the features web apps rely on, from WebGPU to WebUSB.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/device-fingerprint/", "/webgpu-check/", "/check-my-pc-specs/", "/gpu-detector/", "/screen-resolution/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Name, version and engine</h3>
          <p>
            Support staff usually ask for the browser name and major version (the first number, like 131). The full
            version adds the build and patch numbers, which matter when a bug was fixed in a specific release. The{" "}
            <strong>version source</strong>{" "}line tells you how reliable it is: Client Hints come straight from the
            browser; the user-agent string can be frozen or edited by extensions.
          </p>
          <h3>Feature support</h3>
          <p>A &quot;No&quot; usually has a simple explanation:</p>
          <ul>
            <li><strong>WebGPU</strong> is on by default in recent Chrome and Edge on Windows, macOS and ChromeOS, and arriving in Firefox and Safari in stages. See the <Link href="/webgpu-check/">WebGPU check</Link> for adapter details.</li>
            <li><strong>WebHID, WebUSB, Web Serial, Web Bluetooth</strong> are Chromium-only. They let web apps talk to hardware such as keyboards with custom firmware, 3D printers and microcontrollers.</li>
            <li><strong>Battery status</strong> was removed from Firefox and Safari for privacy reasons.</li>
            <li><strong>Shared memory (cross-origin isolated)</strong> depends on the website, not your browser. It reads No on most sites, including this one.</li>
            <li><strong>Web Share</strong> is mostly found on phones, tablets and Safari on Mac.</li>
          </ul>
          <p>
            If a web app says your browser isn&apos;t supported, this list tells you whether it&apos;s missing a
            feature or simply sniffing for a different browser name.
          </p>
          <h3>The user-agent string</h3>
          <p>
            The long line at the bottom is what your browser sends to every site. Modern browsers deliberately freeze
            parts of it: macOS is always 10.15.7, Windows 11 reports as Windows NT 10.0, and Android hides the phone
            model. That&apos;s why tools that read only the user agent often get the OS wrong. To see what else sites
            can collect, try the{" "}<Link href="/device-fingerprint/">device fingerprint viewer</Link>.
          </p>
        </>
      }
    >
      <BrowserTool />
    </ToolPage>
  );
}
