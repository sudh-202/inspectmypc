import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import LiveBento from "@/components/LiveBento";
import ReportShowcase from "@/components/ReportShowcase";
import { pageMeta } from "@/lib/seo";

const PATH = "/check-my-pc/";
const DESC = "Check your PC online for free: a health report with scores for performance, gaming, development and everyday work, plus CPU, GPU, RAM, OS and display info. No download.";
export const metadata = pageMeta({ title: "Check My PC — Free PC Health Check & Specs Online", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I check my PC health online?", a: "Open this page. Your browser reports the hardware it can see, and the page scores it for performance, gaming, development and productivity in a second or two. It doesn't install anything or need an account." },
  { q: "Does this check my hard drive, temperatures or viruses?", a: "No. Websites can't read drive health (SMART data), temperatures, fan speeds or running processes. For drive health use your drive maker's tool or CrystalDiskInfo on Windows, and for malware use Windows Security or your antivirus." },
  { q: "Why is my score lower than I expected?", a: "Common causes are the browser running on a laptop's integrated GPU instead of the dedicated card, Firefox or Safari hiding RAM (which leaves that input out), or a GPU name the browser masks. The inputs used are shown under the scores so you can see which one is low." },
  { q: "Is this the same as Microsoft's PC Health Check app?", a: "No. Microsoft's app checks Windows 11 eligibility, backups and updates from inside Windows. This page is a quick hardware overview from the browser. For Windows 11 specifically, use our Windows 11 compatibility check alongside Microsoft's app." },
  { q: "Can I share my results?", a: "Yes. Press Copy report to copy a plain-text summary you can paste into a chat, forum post or support ticket. Nothing is uploaded by us when you do this." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Check my PC"
      intro={<>A quick health check of this computer: what hardware the browser can see, and how well it suits gaming, development and everyday work.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc-specs/", "/check-my-pc-performance/", "/gpu-detector/", "/windows-11-compatibility-check/", "/battery-checker/", "/internet-speed-analysis/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The report has three layers. The six tiles at the top are the headline facts. The scores turn those facts
            into a quick verdict for four kinds of use. The full report underneath lists every value the browser
            returned, so you can check where a score came from.
          </p>
          <h3>The overall score</h3>
          <p>
            Overall is the average of the four use-case scores. Roughly: 85 and above is a strong machine for almost
            anything, 70 to 84 handles most work and mainstream games comfortably, 55 to 69 is fine for everyday tasks
            but will struggle with heavy games or large projects, and below 40 is limited hardware or a browser that is
            hiding most of the inputs. When the label says &quot;Not enough data&quot;, fewer than two inputs were
            available.
          </p>
          <h3>The three inputs</h3>
          <ul>
            <li><strong>CPU input</strong> comes from the logical processor count. A 4-thread laptop scores about 50, an 8-thread machine about 78, and 16 threads or more lands in the 90s. It can&apos;t account for clock speed or CPU generation, so an old 8-thread desktop and a new 8-thread laptop score the same here. The <Link href="/check-my-pc-performance/">performance test</Link> measures real speed.</li>
            <li><strong>RAM input</strong> uses the browser&apos;s rounded figure. 8 GB scores 85, 16 GB scores 92 and 32 GB or more 97. Older Chromium versions and Android stop at 8 GB, so there more memory gets the same 85. In Firefox and Safari this input is missing, and the scores are built from the other two.</li>
            <li><strong>GPU input</strong> uses the graphics card&apos;s published FP32 compute from our <Link href="/gpu/">GPU database</Link> when the name matches, otherwise a family-level estimate (integrated Intel graphics, Apple M-series, RTX and so on). The basis is printed under the GPU tile.</li>
          </ul>
          <h3>Gaming vs Developer vs Productivity</h3>
          <p>
            The same three inputs are weighted differently. Gaming leans on the GPU (55%), so a laptop with integrated
            graphics will score low here even with a fast CPU. Developer and Productivity care mostly about threads and
            memory and give the GPU only 10%. A big gap between Gaming and the others almost always points to the
            graphics side.
          </p>
          <h2>Things worth checking when a number looks wrong</h2>
          <ol>
            <li><strong>GPU shows Intel or AMD &quot;Radeon Graphics&quot; on a gaming laptop.</strong> The browser is on the integrated chip. In Windows, open Settings &gt; System &gt; Display &gt; Graphics, pick your browser, choose High performance, and restart the browser.</li>
            <li><strong>RAM says &quot;Hidden by browser&quot;.</strong> You&apos;re in Firefox or Safari. Try Chrome or Edge, or read the exact amount in Task Manager.</li>
            <li><strong>Operating system shows &quot;Windows 10 or 11&quot;.</strong> Firefox can&apos;t tell them apart because both report the same version string. Chrome and Edge can.</li>
            <li><strong>GPU shows SwiftShader or &quot;Basic Render&quot;.</strong> Hardware acceleration is off or the graphics driver is missing. Turn on &quot;Use graphics acceleration when available&quot; in the browser settings and update the GPU driver.</li>
          </ol>
          <h2>What a browser can&apos;t check</h2>
          <p>
            A real health check of a Windows PC also covers drive health, temperatures, driver versions, Windows Update
            and malware. None of that is visible to a website. If the PC feels slow, start with Task Manager&apos;s
            Processes tab sorted by CPU and Memory, then check free disk space; a nearly full system drive slows Windows
            down noticeably. Our{" "}<Link href="/blog/how-to-check-pc-specs/">guide to checking PC specs</Link>{" "}lists the
            built-in tools for every operating system.
          </p>
        </>
      }
    >
      <div className="space-y-5">
        <LiveBento />
        <ReportShowcase />
      </div>
    </ToolPage>
  );
}
