import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { RamTool } from "@/components/tools/HardwareTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/ram-checker/";
const DESC = "Instantly check how much RAM your device has, your memory tier, and what tasks it's suitable for. Free browser-based RAM checker, plus how to find the exact amount.";
export const metadata = pageMeta({ title: "RAM Checker — How Much RAM Do I Have?", description: DESC, path: PATH });

const FAQS = [
  { q: "Why does it show 8 GB instead of my exact amount?", a: "Your browser is probably older than Chrome or Edge 147, or you're on Android. Those stop at 8 GB, so 16 GB and 32 GB also show as 8 GB. Newer versions on computers go up to 32 GB. The rounding is deliberate, to make you harder to fingerprint. Task Manager or About This Mac shows the exact figure." },
  { q: "How do I check exactly how much RAM I have on Windows?", a: "Press Ctrl + Shift + Esc to open Task Manager, go to Performance > Memory. The top right shows the total, and below it you'll see the speed, slots used and form factor. Settings > System > About also lists Installed RAM." },
  { q: "How much RAM do I need for gaming?", a: "Many current PC games list 16 GB as their recommended memory, and some newer releases list more. 8 GB will run older and lighter games. Check the publisher's requirements for the specific game; our Can my GPU run it pages show the official figures." },
  { q: "Can this tool see my RAM speed or how many slots I have?", a: "No. Browsers expose only a rounded total. Task Manager's Memory page shows speed and slots on Windows, and CPU-Z gives full details per stick." },
  { q: "Why does Firefox or Safari show 'Hidden by browser'?", a: "Firefox and Safari don't implement the Device Memory API at all, so no website can read your RAM in those browsers. Open the page in Chrome or Edge for the rounded figure." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="RAM checker: how much memory do I have?"
      intro={<>See how much memory your browser reports, what that rounded number really means, and where to find the exact amount, speed and slot count.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc-specs/", "/check-my-pc/", "/check-my-pc-performance/", "/gpu-detector/", "/browser-checker/"]}
      guide={
        <>
          <h2>How to read your result</h2>
          <p>
            Browsers report memory only in steps. Chrome and Edge{" "}<a href="https://developer.chrome.com/release-notes/147">from version 147</a>{" "}say 2, 4, 8, 16 or 32 GB on
            computers. Older versions stop at 8 GB, and Android still does. So:
          </p>
          <table>
            <thead><tr><th>Shows</th><th>You actually have</th><th>Typical for</th></tr></thead>
            <tbody>
              <tr><td>32 GB or more</td><td>About 32 GB, 64 GB or beyond</td><td>High-end gaming and work PCs</td></tr>
              <tr><td>16 GB</td><td>About 16 GB</td><td>Many current laptops and gaming PCs</td></tr>
              <tr><td>8 GB</td><td>About 8 GB</td><td>Everyday laptops</td></tr>
              <tr><td>8 GB or more</td><td>8 GB up to any amount, because this browser stops there</td><td>Older browser versions, Android phones</td></tr>
              <tr><td>4 GB</td><td>About 4 GB, sometimes 6 GB</td><td>Budget laptops, older PCs, many phones</td></tr>
              <tr><td>2 GB</td><td>About 2 GB</td><td>Old or entry-level devices, some Chromebooks</td></tr>
              <tr><td>1 GB or less</td><td>Under 2 GB</td><td>Very old or low-end phones and tablets</td></tr>
            </tbody>
          </table>
          <p>
            One more wrinkle: the browser works from the memory the operating system can use, which is slightly less
            than what&apos;s installed when some is reserved for integrated graphics. That&apos;s why an 8 GB laptop
            occasionally shows 4 GB here.
          </p>
          <h3>The JS heap limit</h3>
          <p>
            Chrome and Edge also report the most memory a single tab may use for JavaScript, typically around 4 GB on
            64-bit desktops. It&apos;s a browser setting, not your RAM, but it explains why huge web apps can crash a
            tab while the rest of the PC is fine.
          </p>
          <h2>Is my RAM enough?</h2>
          <ul>
            <li><strong>4 GB:</strong> Windows 11&apos;s minimum. Usable for one or two apps at a time; a browser with many tabs will push the PC to swap to disk.</li>
            <li><strong>8 GB:</strong> fine for office work, study and streaming, and still enough for many games, but heavy multitasking or video editing will feel tight.</li>
            <li><strong>16 GB:</strong> the comfortable middle for gaming, photo editing, development and lots of tabs.</li>
            <li><strong>32 GB and above:</strong> large video projects, virtual machines, big datasets and local AI models.</li>
          </ul>
          <p>
            To see how much you&apos;re using right now on Windows, look at the In use figure in Task Manager &gt;
            Performance &gt; Memory. If it sits near the total during normal work, more RAM will help more than almost
            any other upgrade.
          </p>
          <h2>Find the exact amount, type and speed</h2>
          <ul>
            <li><strong>Windows:</strong> Task Manager &gt; Performance &gt; Memory shows total, speed (MT/s), slots used and form factor. In PowerShell, <code>Get-CimInstance Win32_PhysicalMemory | Select Manufacturer,PartNumber,Speed,Capacity</code> lists each stick.</li>
            <li><strong>macOS:</strong> Apple menu &gt; About This Mac shows memory size.</li>
            <li><strong>Linux:</strong> <code>free -h</code> for totals and <code>sudo dmidecode -t memory</code> for each module.</li>
          </ul>
          <p>Our guide <Link href="/blog/what-ram-do-i-have/">What RAM do I have?</Link> covers DDR4 vs DDR5 and how to read part numbers.</p>
        </>
      }
    >
      <RamTool />
    </ToolPage>
  );
}
