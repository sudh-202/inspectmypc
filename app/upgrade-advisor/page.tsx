import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import UpgradeAdvisor from "@/components/tools/UpgradeAdvisor";
import { pageMeta } from "@/lib/seo";

const PATH = "/upgrade-advisor/";
const DESC = "Find out what to upgrade first on your PC: RAM, SSD, graphics card or CPU. A free advisor that reads your hardware in the browser and explains its reasoning.";
export const metadata = pageMeta({ title: "PC Upgrade Advisor: What Should I Upgrade First?", description: DESC, path: PATH });

const FAQS = [
  { q: "What should I upgrade first on my PC?", a: "If Windows still runs from a hard disk, replace it with an SSD first. After that, add RAM if you have less than your work needs, then look at the graphics card for games or the processor for heavy multitasking. The advisor above orders these for your own machine." },
  { q: "Is it better to upgrade RAM or the SSD?", a: "If the system drive is a hard disk, the SSD comes first because it speeds up everything that loads from disk. If you already have an SSD and run out of memory with your normal apps open, RAM comes first." },
  { q: "Can I upgrade a laptop's graphics card or processor?", a: "Almost never. In laptops both are soldered to the motherboard. RAM and storage are often replaceable, but many thin laptops solder the RAM too, so check your model before buying parts." },
  { q: "How do I know which part is the bottleneck?", a: "Watch Task Manager's Performance tab while the PC feels slow. Whichever of CPU, memory, disk or GPU sits near 100 percent is the limit for that task. Our benchmarks help confirm it with measured numbers." },
  { q: "Why does the advisor ask me for RAM and drive type?", a: "Browsers hide those details for privacy. Chromium gives only a rounded RAM figure, Firefox and Safari give none, and no browser can see whether you have a hard disk or an SSD, so you choose them yourself." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="PC upgrade advisor"
      intro={<>Pick what you use the PC for, and get the order in which upgrades are worth doing, with the reason for each. It reads your graphics card and CPU threads from the browser and asks you for the rest.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc/", "/cpu-benchmark/", "/gpu-benchmark/", "/ram-benchmark/", "/storage-speed-test/", "/check-my-pc-specs/"]}
      guide={
        <>
          <h2>How the advisor decides</h2>
          <p>
            It applies a short list of rules, in the open, to four parts. Storage is checked first because a hard disk
            slows every task. Memory is compared with a comfortable amount for the use you picked: 8 GB for web and
            office work, 16 GB for gaming and programming, 32 GB for photo, video and 3D work. Graphics only matters
            for games and GPU-accelerated editing. The processor is flagged when the browser reports four threads or fewer.
          </p>
          <p>
            Each part gets one of four labels. <strong>First</strong> is the change you&apos;ll notice most.{" "}
            <strong>Next</strong> is worth doing after that. <strong>Later</strong>{" "}means it can wait or can&apos;t be
            changed on your kind of machine.{" "}<strong>Fine as is</strong>{" "}means it isn&apos;t the obvious weak point.
          </p>
          <h2>What it can&apos;t know</h2>
          <ul>
            <li><strong>Your CPU model.</strong> Browsers reveal the thread count only. An eight-thread chip from 2014 and one from 2024 look the same here, so confirm with the <Link href="/cpu-benchmark/">CPU benchmark</Link>.</li>
            <li><strong>Exact RAM and drive type.</strong> You set those in the form.</li>
            <li><strong>Heat.</strong> A laptop that throttles from dust or dried thermal paste can feel slow with good parts. The <Link href="/cpu-stress-test/">CPU stress test</Link> shows whether speed drops as it warms up.</li>
            <li><strong>Your budget and prices.</strong> The advisor ranks by effect, not by cost.</li>
          </ul>
          <h2>Before you buy anything</h2>
          <p>
            Measure first. Run the <Link href="/check-my-pc-performance/">quick performance test</Link>, then the benchmark
            for the part the advisor flagged. If the number is in line with similar hardware, the part is doing its
            job and the slowdown is somewhere else: often startup apps, a nearly full drive or malware, none of which
            new hardware fixes.
          </p>
          <p>
            On a desktop, check three things before ordering a graphics card: the power supply&apos;s wattage and
            connectors, the space in the case, and whether the processor is old enough to hold the new card back. For
            RAM, match the type your motherboard takes (DDR4 and DDR5 aren&apos;t interchangeable) and buy sticks in pairs.
          </p>
          <h2>When a new PC makes more sense</h2>
          <p>
            If the advisor puts the processor and graphics first on a laptop, parts can&apos;t fix it. On a desktop, a
            processor upgrade that also needs a new motherboard and memory is most of a new build. In both cases compare
            what you&apos;d spend with the price of a current machine, and use the{" "}<Link href="/compare/">comparison tool</Link>{" "}to
            see how big the step up would be.
          </p>
        </>
      }
    >
      <UpgradeAdvisor />
    </ToolPage>
  );
}
