import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import NetworkLatencyTest from "@/components/tools/latency/NetworkLatencyTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/network-latency-test/";
const DESC = "Measure HTTPS latency to Cloudflare's nearest server with 50 or 100 samples: median, 95th percentile, jitter, failed requests and a live latency graph.";
export const metadata = pageMeta({ title: "Ping and Latency Test: Jitter and Failed Requests", description: DESC, path: PATH });

const FAQS = [
  { q: "Is this the same as the ping command?", a: "No. ping sends ICMP packets, which a web page can't do. This test times small HTTPS requests to Cloudflare, so the result includes some web server overhead and is usually a little higher than a plain ping to the same place." },
  { q: "Will this show my ping to a game server?", a: "No. It measures the path to Cloudflare's nearest data centre, and your game server is usually somewhere else, reached by a different route. It does show whether your own connection is steady, which affects every server." },
  { q: "What is jitter?", a: "Jitter here is the average change in latency between one request and the next. A connection can have a low average and high jitter, which is what makes voice drop out and games stutter." },
  { q: "Is the failed request percentage the same as packet loss?", a: "No. A failed request is one that got no answer within 2 seconds or hit a network error. Real packet loss is measured at the packet level; this is a rough sign that something is dropping or delaying traffic." },
  { q: "Why does latency change on Wi-Fi?", a: "Wi-Fi shares the air with other networks and devices, and signal strength varies with distance and walls. Running the test on Wi-Fi and again on a cable shows how much of any variation comes from the wireless link." },
  { q: "Does it send my data anywhere?", a: "The requests go straight from your browser to Cloudflare's speed-test servers and carry no personal data from this site. Cloudflare sees your IP address, as any website you visit does." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Ping and latency test"
      intro={<>Sends 50 or 100 tiny HTTPS requests to Cloudflare&apos;s nearest server and reports latency, jitter and failed requests, with a live graph.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/internet-speed-analysis/", "/browser-checker/", "/check-my-pc-performance/", "/input-lag-test/"]}
      guide={
        <>
          <h2>What this test measures</h2>
          <p>
            The page sends a small request to Cloudflare&apos;s speed-test server about ten times a second and times each answer. For each request it uses the browser&apos;s Resource Timing
            data: the time from sending the request to the first byte of the reply. Connection setup is left out, and a warm-up request that isn&apos;t counted opens the connection first.
          </p>
          <p>
            It is HTTP latency to the Cloudflare data centre nearest to you, which is shown above the graph by its code when your browser exposes it. It is not an ICMP ping and
            it is not the route to any game server, so it can&apos;t tell you your in-game ping. It does show how steady your own connection is, because the stretch from your device through your router to your provider is shared by everything you do online.
          </p>
          <h2>How to read your results</h2>
          <ul>
            <li><strong>Median:</strong> the typical request. It ignores the odd spike.</li>
            <li><strong>95th percentile and maximum:</strong> how bad the slow requests get. Spikes matter more than the average for calls and games.</li>
            <li><strong>Jitter:</strong> the mean change between consecutive requests. Lower is steadier.</li>
            <li><strong>Failed requests:</strong> requests with no answer within 2 seconds. This is not true packet loss, but repeated failures mean something is dropping or badly delaying traffic.</li>
          </ul>
          <p>
            The server&apos;s own processing time is included in each request. Cloudflare reports it in a Server-Timing header, and the checkbox under the graph subtracts it if you want a
            figure closer to pure network time.
          </p>
          <h2>What the thresholds are based on</h2>
          <p>
            For calls, the page compares you with the targets Microsoft&apos;s{" "}
            <a href="https://learn.microsoft.com/en-us/microsoft-365/enterprise/office-365-network-mac-perf-onboarding-tool?view=o365-worldwide" target="_blank" rel="noopener noreferrer">network connectivity test</a>{" "}
            uses for Teams: UDP packet loss under 1%, latency under 100 ms and jitter under 30 ms. Those are measured over UDP to Microsoft&apos;s servers, so ours are only a rough guide. We
            don&apos;t apply pass marks for games or streaming because we have no vendor-neutral source to cite for them.
          </p>
          <h2>If your numbers are poor</h2>
          <ul>
            <li>Try a cable instead of Wi-Fi, or move closer to the router.</li>
            <li>Turn off a VPN, which adds a hop and can change the route.</li>
            <li>Pause downloads and uploads on your network. Heavy traffic can make latency rise even when speed is fine.</li>
            <li>Restart the router, and test at a different time of day.</li>
          </ul>
          <p>
            For bandwidth, use the <Link href="/internet-speed-analysis/">Internet Speed Test</Link>.
          </p>
        </>
      }
    >
      <NetworkLatencyTest />
    </ToolPage>
  );
}
