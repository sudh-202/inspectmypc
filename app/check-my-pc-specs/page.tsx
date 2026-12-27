import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { SpecBoard } from "@/components/ReportShowcase";
import { pageMeta } from "@/lib/seo";

const PATH = "/check-my-pc-specs/";
const DESC = "Check your full PC specs online instantly. See CPU cores, GPU, RAM, OS, screen resolution, browser version, and more. Free, private, no downloads required.";
export const metadata = pageMeta({ title: "Check My PC Specs Online — Full System Information", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I check my PC specs online?", a: "Open this page in Chrome, Edge or another Chromium browser. It lists your operating system, browser, logical CPU threads, approximate RAM, graphics card, display, network estimates, battery and storage quota. Press Copy report to save or share the full list." },
  { q: "What PC specs can be checked in a browser?", a: "OS and version, architecture (in Chromium), CPU thread count, RAM rounded to at most 8 GB (Chromium only), the GPU name via WebGL, screen resolution and pixel ratio, color depth, touch support, connection estimates, battery level and the storage quota. The CPU model, RAM speed, motherboard and drives are not exposed." },
  { q: "Why is my RAM showing as a round number?", a: "Browsers round device memory down to 0.25, 0.5, 1, 2, 4 or 8 GB and cap it at 8, so a 12 GB laptop shows 8 GB and a 6 GB one shows 4 GB. It's a privacy measure. Task Manager or About This Mac shows the exact amount." },
  { q: "How do I check my full PC specs in Windows?", a: "Press Win + R and run msinfo32 for the processor, RAM, BIOS and motherboard. Run dxdiag for the graphics card and DirectX version. Task Manager's Performance tab shows CPU, memory speed and slots, disks and GPU memory. Settings > System > About shows the processor, RAM and Windows edition." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Check my PC specs online"
      intro={<>Every spec your browser can read, grouped into one sheet you can copy. For what the browser can&apos;t see, the guide below shows exactly where to look in Windows, macOS and Linux.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc/", "/gpu-detector/", "/ram-checker/", "/screen-resolution/", "/browser-checker/", "/windows-11-compatibility-check/"]}
      guide={
        <>
          <h2>How to read your spec sheet</h2>
          <p>Each card above covers one area. A dash means the browser didn&apos;t report that value, which is normal for some fields in Firefox and Safari.</p>
          <h3>System</h3>
          <p>
            <strong>Operating system</strong>{" "}in Chrome and Edge comes from Client Hints, which can tell Windows 10 from
            Windows 11 and give the real macOS version. Other browsers rely on the user-agent string, which is frozen
            (macOS always reads 10.15.7, and Windows 10 and 11 look identical), so the sheet shows the safe answer
            rather than a wrong one.{" "}<strong>Architecture</strong>{" "}tells you x86 (Intel/AMD) or ARM (Apple silicon,
            Snapdragon), plus 32- or 64-bit.
          </p>
          <h3>Hardware</h3>
          <p>
            <strong>CPU logical processors</strong>{" "}is the thread count. Most modern Intel and AMD chips run two threads
            per performance core, so 12 usually means a 6-core CPU; Apple silicon and Intel&apos;s efficiency cores run
            one thread each, so the number equals the core count there.{" "}<strong>RAM</strong>{" "}is rounded and capped at 8
            GB. The{" "}<strong>GPU renderer string</strong>{" "}is the raw text from the graphics driver; the GPU line above it
            is the cleaned-up name, linked to its full specs when it&apos;s in our database.
          </p>
          <h3>Display</h3>
          <p>
            <strong>Screen (CSS pixels)</strong> is the size after Windows or macOS scaling, and <strong>physical
            pixels</strong>{" "}multiplies by the pixel ratio to estimate the panel&apos;s real resolution. A 1920 × 1080
            laptop at 125% scaling shows 1536 × 864 CSS pixels and a ratio of 1.25. Browser zoom also changes the ratio,
            so press Ctrl + 0 first.
          </p>
          <h3>Network, battery and storage</h3>
          <p>
            Network values are the browser&apos;s estimate, not a measurement; run the <Link href="/internet-speed-analysis/">speed
            test</Link>{" "}for real numbers. Battery is only available in Chromium browsers. The storage quota is how much
            this browser would let a single website store, which grows with free disk space but isn&apos;t the drive size.
          </p>
          <h2>Getting the specs a browser can&apos;t see</h2>
          <table>
            <thead><tr><th>Spec</th><th>Windows</th><th>macOS</th><th>Linux</th></tr></thead>
            <tbody>
              <tr><td>CPU model</td><td>Settings &gt; System &gt; About</td><td>Apple menu &gt; About This Mac</td><td><code>lscpu</code></td></tr>
              <tr><td>Exact RAM, speed, slots</td><td>Task Manager &gt; Performance &gt; Memory</td><td>About This Mac</td><td><code>sudo dmidecode -t memory</code></td></tr>
              <tr><td>GPU and VRAM</td><td><code>dxdiag</code> &gt; Display tab</td><td>System Information &gt; Graphics/Displays</td><td><code>lspci | grep -i vga</code></td></tr>
              <tr><td>Drives</td><td>Settings &gt; System &gt; Storage</td><td>System Information &gt; Storage</td><td><code>lsblk</code></td></tr>
              <tr><td>Motherboard / BIOS</td><td><code>msinfo32</code></td><td>System Information &gt; Hardware</td><td><code>sudo dmidecode -t baseboard</code></td></tr>
            </tbody>
          </table>
          <p>
            The full walkthrough, with Chromebook steps too, is in <Link href="/blog/how-to-check-pc-specs/">how to check
            your PC specs</Link>. For the processor specifically, see <Link href="/blog/what-cpu-do-i-have/">what CPU do I
            have</Link>.
          </p>
        </>
      }
    >
      <SpecBoard />
    </ToolPage>
  );
}
