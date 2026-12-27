import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import SpeedTest from "@/components/tools/SpeedTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/internet-speed-analysis/";
const DESC = "Free internet speed test: measure download and upload speed in Mbps, latency and jitter, and see your browser's connection estimate. No app or Flash needed.";
export const metadata = pageMeta({ title: "Internet Speed Test — Check My Network Speed & Latency", description: DESC, path: PATH });

const FAQS = [
  { q: "How accurate is this speed test?", a: "It transfers real data to Cloudflare's speed-test network and times it, the same approach the main speed-test sites use. Results depend on Wi-Fi signal, other devices using the connection and the route to the nearest Cloudflare server, so run it two or three times." },
  { q: "What is a good internet speed?", a: "It depends on use. HD streaming needs a few Mbps per stream and 4K streaming much more (Netflix suggests 15 Mbps for 4K). Video calls need a few Mbps in both directions. Households with several people streaming and gaming at once benefit from 100 Mbps or more." },
  { q: "What is latency (ping) and jitter?", a: "Latency is how long a small request takes to get a reply, in milliseconds. Under about 30 ms feels instant for gaming and calls. Jitter is how much that latency varies; high jitter causes choppy calls and rubber-banding in games even when speed is fine." },
  { q: "What does 'effective type' mean?", a: "It's the browser's own rough estimate of your connection class (slow-2g, 2g, 3g or 4g) based on recent traffic. Any decent broadband or Wi-Fi connection reports 4g. It isn't a measurement." },
  { q: "Why is my speed lower than my plan?", a: "Wi-Fi is the most common cause: distance, walls and older routers all cut speed. Test on a wired connection to see what your line delivers. Plans are also sold as 'up to' speeds, and evening congestion can lower results." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Internet speed test"
      intro={<>Measure download and upload speed, latency and jitter with real data transfers, and compare them with your browser&apos;s own connection estimate.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc/", "/webcam-test/", "/mic-test/", "/browser-checker/", "/device-fingerprint/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Download and upload (Mbps)</h3>
          <p>
            The test fetches files of growing size (100 KB up to 100 MB) and sends uploads up to 25 MB, timing each one.
            Small files mostly measure latency, so the result is the 90th percentile of the larger transfers, which is
            close to the speed your connection sustains. Download speed governs streaming and downloads. Upload speed
            matters for video calls, cloud backup, sending large files and streaming yourself.
          </p>
          <h3>Latency and jitter (ms)</h3>
          <p>
            Latency is measured with 19 empty requests while the line is idle; the result is the median. Jitter is the
            average change between consecutive pings. As a rule of thumb for gaming and calls:
          </p>
          <table>
            <thead><tr><th>Latency</th><th>Feels like</th></tr></thead>
            <tbody>
              <tr><td>Under 20 ms</td><td>Excellent; typical of fibre and good cable to a nearby server</td></tr>
              <tr><td>20–50 ms</td><td>Good for almost everything, including competitive games</td></tr>
              <tr><td>50–100 ms</td><td>Fine for browsing and calls; noticeable in fast online games</td></tr>
              <tr><td>Over 100 ms</td><td>Laggy; common on satellite, congested mobile, or distant servers</td></tr>
            </tbody>
          </table>
          <p>Jitter under about 5 ms is very stable. Above 20–30 ms you may hear breakups in calls.</p>
          <h3>The browser&apos;s estimate</h3>
          <p>
            Chromium browsers keep a running guess of connection quality from recent traffic. The downlink figure is
            rounded and capped at 10 Mbps, so it only tells you the class of connection. If it says 2g or 3g on a home
            connection, something is genuinely slow.
          </p>
          <h2>Getting a reliable result</h2>
          <ol>
            <li>Pause downloads, cloud sync and streaming on other devices.</li>
            <li>Test once on Wi-Fi near the router and once on a cable, if you can. A big difference points to Wi-Fi, not your provider.</li>
            <li>Turn off a VPN for the test unless you want to measure the VPN itself.</li>
            <li>Run it at different times of day before contacting your provider; evening slowdowns suggest congestion.</li>
          </ol>
          <h2>Privacy</h2>
          <p>
            This is the only tool on InspectMyPC that sends data off your device. When you press Start, test data goes
            to and from{" "}<code>speed.cloudflare.com</code>, so Cloudflare sees your IP address as with any web request.
            We don&apos;t store your results. See our{" "}<Link href="/privacy/">privacy policy</Link>.
          </p>
        </>
      }
    >
      <SpeedTest />
    </ToolPage>
  );
}
