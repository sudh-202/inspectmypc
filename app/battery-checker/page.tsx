import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { BatteryTool } from "@/components/tools/HardwareTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/battery-checker/";
const DESC = "Check your battery level, charging status and time remaining live in your browser, then run a full battery health check on Windows, Mac or Linux. Free, no download.";
export const metadata = pageMeta({ title: "Battery Checker & Battery Health Check Online", description: DESC, path: PATH });

const FAQS = [
  { q: "Can I check battery health online?", a: "Partly. A website can read charge level, whether you're plugged in and time estimates, but not wear or cycle count. For health, run powercfg /batteryreport on Windows or open System Settings > Battery on a Mac; the steps are below." },
  { q: "Why doesn't the battery checker work in Firefox or Safari?", a: "Both browsers removed the Battery Status API because it could be used to track people. Chrome, Edge, Opera, Brave and other Chromium browsers still support it." },
  { q: "Why does my desktop PC show 100% and charging?", a: "Desktops without a battery report a full, charging battery with no time estimates. That's how the browser signals there's no battery to read." },
  { q: "How do I see battery wear on Windows?", a: "Open Command Prompt or PowerShell and run powercfg /batteryreport. Open the HTML file it creates and compare Full Charge Capacity with Design Capacity. Divide full charge by design and multiply by 100 to get the remaining capacity as a percentage." },
  { q: "Why are the time estimates blank?", a: "The operating system needs a few minutes of steady charging or discharging before it can estimate. Leave the page open and the values will appear and update." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Battery checker and health check"
      intro={<>Live battery level, charging state and time estimates from your browser, plus the built-in commands that show how much capacity your battery has lost.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc/", "/check-my-pc-performance/", "/check-my-pc-specs/", "/screen-resolution/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The percentage and charging badge update live as the OS reports changes. <strong>Time to full</strong>{" "}
            appears while charging and <strong>time remaining</strong>{" "}while on battery, once the system has enough
            data, usually a few minutes after you plug in or unplug. Treat them as rough; they jump around when your
            workload changes.
          </p>
          <p>
            What these numbers don&apos;t tell you is health. A worn battery still charges to 100%; the difference is
            that its 100% holds less energy than when new. To see that, you need the design capacity and the current
            full-charge capacity, which only the operating system can read.
          </p>
          <h2>Battery health check on Windows</h2>
          <ol>
            <li>Right-click Start and open <strong>Terminal</strong> (or Command Prompt).</li>
            <li>Run <code>powercfg /batteryreport</code>. It prints where it saved <code>battery-report.html</code>, usually your user folder.</li>
            <li>Open the file. Under <strong>Installed batteries</strong>, note <strong>Design Capacity</strong> and <strong>Full Charge Capacity</strong>.</li>
            <li>Health % = Full Charge Capacity ÷ Design Capacity × 100. The <strong>Cycle Count</strong> is listed there too on most laptops.</li>
          </ol>
          <p>
            The report&apos;s <strong>Battery capacity history</strong>{" "}table shows how capacity has changed week by
            week, and{" "}<strong>Battery life estimates</strong>{" "}compares runtime at full charge against the design
            capacity.
          </p>
          <h2>On a Mac</h2>
          <p>
            Open System Settings &gt; Battery and click the info button next to Battery Health. It reads Normal or
            Service Recommended, and many Macs show Maximum Capacity as a percentage. For the cycle count, open System
            Information &gt; Power, or run{" "}<code>system_profiler SPPowerDataType</code>{" "}in Terminal.
          </p>
          <h2>On Linux</h2>
          <p>
            Run <code>upower -i $(upower -e | grep BAT)</code> and compare <code>energy-full</code>{" "}with
            <code> energy-full-design</code>. The <code>capacity</code>{" "}line gives the percentage directly.
          </p>
          <h2>What counts as a worn battery?</h2>
          <p>
            Lithium-ion batteries lose capacity gradually with charge cycles, age and heat. Laptop makers commonly rate
            their batteries to keep around 80% of design capacity for a stated number of cycles; check your
            manufacturer&apos;s figure. Below that, runtime drops noticeably and a replacement is worth considering,
            especially if the laptop shuts down suddenly at 10 to 20%.
          </p>
          <p>
            The full guide, with tips to slow wear, is <Link href="/blog/how-to-check-battery-health/">how to check
            battery health on Windows, Mac and Linux</Link>.
          </p>
        </>
      }
    >
      <BatteryTool />
    </ToolPage>
  );
}
