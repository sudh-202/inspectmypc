import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import CpuStressTest from "@/components/tools/bench/CpuStressTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/cpu-stress-test/";
const DESC = "Free online CPU stress test: load every core from your browser for 1 to 30 minutes, watch throughput per second and spot likely thermal throttling.";
export const metadata = pageMeta({ title: "CPU Stress Test Online — Load Every Core, Spot Throttling", description: DESC, path: PATH });

const FAQS = [
  { q: "Is an online CPU stress test safe?", a: "It asks the processor to do ordinary calculations at full load, which is what video exports and games do. Modern CPUs protect themselves by slowing down or shutting off before damage. Still, keep vents clear, plug laptops in, and stop if the machine gets very hot." },
  { q: "How long should I run a CPU stress test?", a: "Five to ten minutes is enough to see whether throughput holds once the cooler is heat-soaked. Thirty minutes is a better check after building a PC or changing a cooler. For overclock stability, use a dedicated tool for longer." },
  { q: "Can this show my CPU temperature?", a: "No. Browsers can't read temperature, fan speed or clock speed. The test infers throttling from falling throughput, so run a hardware monitor such as HWiNFO alongside it if you want the actual temperatures." },
  { q: "What does a drop in throughput mean?", a: "The work per unit never changes, so fewer units per second means the CPU slowed down. A small dip after the first half minute is usually the turbo boost window ending. A sustained drop of more than about 15% is likely thermal or power-limit throttling." },
  { q: "Is this as heavy as Prime95 or AIDA64?", a: "No. Those run hand-tuned native code with AVX instructions that draw more power and produce more heat than JavaScript can. This test is a quick, no-install check; it doesn't replace them for overclock validation." },
  { q: "Why are some threads slower than others?", a: "Chips with performance and efficiency cores have genuinely different core speeds, and two threads on one physical core share it. Uneven bars are expected on those processors." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="CPU stress test"
      intro={<>Loads as many threads as you choose for 1 to 30 minutes, charts throughput every second, and flags a sustained slowdown that is likely thermal throttling. Fans will get loud: that&apos;s the point.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/cpu-benchmark/", "/gpu-stress-test/", "/ram-benchmark/", "/battery-checker/", "/check-my-pc-performance/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            Each thread repeats one fixed batch of work (integer math, floating point, hashing, sorting, a matrix
            multiply and compression) and reports how many batches it finished each second. The chart adds every
            thread together. Because a batch is always the same amount of work, the line should be flat. If it sinks,
            the processor is doing less per second than it did at the start.
          </p>
          <h3>Now vs first 10 seconds</h3>
          <p>
            The baseline is the average of seconds 2 to 10, when the chip is still cool. The percentage compares the
            latest 10 seconds against it. After 30 seconds the page gives a verdict: holding steady, possible
            throttling (more than 10% down) or likely throttling (more than 15% down). It says &quot;likely&quot;
            because a browser can&apos;t read temperature or clock speed; it only sees the slowdown.
          </p>
          <h3>What&apos;s normal</h3>
          <ul>
            <li>A small step down after 10 to 60 seconds. Intel and AMD chips are allowed extra power for a short burst, then settle to a lower sustained limit. That is by design.</li>
            <li>A flat line after that step on desktops with a decent cooler.</li>
            <li>A bigger, slower slide on thin laptops as the chassis heats up. Fanless and ultra-thin machines are built to do this, so a large drop there is expected rather than a fault.</li>
          </ul>
          <h3>What isn&apos;t</h3>
          <ul>
            <li>A sawtooth line: the CPU hits its temperature limit, slows sharply, recovers and repeats. Usually dust, a failing fan or dried-out thermal paste.</li>
            <li>A desktop that loses more than 15% and keeps falling. Check that the cooler is seated and the fans spin.</li>
            <li>Any calculation errors. Every batch has one right answer and the page checks it. A wrong answer means the CPU or memory is unstable under load, typically from an overclock, undervolt or memory profile.</li>
          </ul>
          <h2>What the browser can&apos;t see</h2>
          <p>
            No temperatures, no fan speeds, no voltages, no clock speed. JavaScript also can&apos;t use the heaviest
            instructions (such as AVX-512), so tools like Prime95 push a CPU harder than this page can. Treat a clean
            run here as &quot;no obvious cooling problem&quot;, not as proof an overclock is stable. Keep the tab
            visible too: background tabs can be given less processor time, which looks like throttling but
            isn&apos;t.
          </p>
          <h2>What to do next</h2>
          <p>
            If throughput drops, clean the vents and fans, make sure the laptop sits on a hard surface, and try again
            on mains power in the best-performance mode. Run a hardware monitor next to the test to confirm
            temperatures. To put a number on the CPU when it is cool, use the{" "}
            <Link href="/cpu-benchmark/">CPU benchmark</Link>; to load the graphics card instead, use the{" "}
            <Link href="/gpu-stress-test/">GPU stress test</Link>. All the tests are listed on the{" "}
            <Link href="/benchmarks/">benchmarks page</Link>.
          </p>
        </>
      }
    >
      <CpuStressTest />
    </ToolPage>
  );
}
