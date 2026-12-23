import Link from "@/components/Link";
import SimplePage from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { TOOLS } from "@/lib/site";

export const metadata = pageMeta({
  title: "About InspectMyPC — Browser-Based Device Checks",
  description: "InspectMyPC is a free set of browser-based tools for checking your PC's specs and testing hardware, built to be honest about what a browser can and can't see.",
  path: "/about/",
});

export default function Page() {
  return (
    <SimplePage title="About InspectMyPC" path="/about/">
      <p>
        InspectMyPC started as a quick way to answer &quot;what&apos;s in this computer?&quot; without installing
        anything. It has grown into {TOOLS.length} free tools that run in your browser: a full device report, a real
        CPU and GPU benchmark, hardware tests for cameras, microphones, keyboards, mice, controllers and monitors, a GPU
        database, and game requirement checks.
      </p>
      <h2>How we work</h2>
      <ul>
        <li><strong>Local first.</strong> Every reading is taken and processed in your browser tab. We don&apos;t run servers that receive your device data. The one exception is the speed test, which has to send data to measure your connection.</li>
        <li><strong>Honest about limits.</strong> Browsers hide some details on purpose. When a value is hidden or rounded, we say so and point you to the built-in tool that shows the exact figure, rather than guessing.</li>
        <li><strong>Sourced data.</strong> GPU specs come from Wikipedia&apos;s comparison tables via an open dataset, and game requirements come from official Steam store pages, with sources linked on each page.</li>
        <li><strong>No accounts.</strong> Nothing to sign up for.</li>
      </ul>
      <h2>Who it&apos;s for</h2>
      <p>
        People checking a PC before buying a game or software, anyone testing a used laptop or a new monitor, students
        and remote workers checking a camera and mic before a call, and helpers who&apos;d rather send a link than walk
        someone through dxdiag over the phone.
      </p>
      <h2>Get in touch</h2>
      <p>Found a bug, a wrong spec, or have an idea for a tool? <Link href="/contact/">Contact us</Link>. We read everything.</p>
    </SimplePage>
  );
}
