import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import CpuBenchmark from "@/components/tools/bench/CpuBenchmark";
import { pageMeta } from "@/lib/seo";

const PATH = "/cpu-benchmark/";
const DESC = "Free online CPU benchmark that runs in your browser: six real workloads on one thread and on every core, with scores, a scaling ratio and saved history.";
export const metadata = pageMeta({ title: "CPU Benchmark Online — Free Single & Multi-Core Test", description: DESC, path: PATH });

const FAQS = [
  { q: "Is there a CPU benchmark I can run online without downloading anything?", a: "Yes. Press Start on this page and six workloads run inside your browser, first on one thread and then on every logical processor. It takes about 25 seconds and nothing is installed or uploaded." },
  { q: "Can I compare this score with Cinebench or Geekbench?", a: "No. Those programs run native code and use their own scales. This test runs JavaScript in your browser and its points only compare with other runs of this page, ideally in the same browser." },
  { q: "What is a good multi-thread scaling ratio?", a: "Roughly the number of physical cores, plus a little for hyper-threading or SMT. An 8-core, 16-thread desktop should land above 8 times its single-thread score but well below 16. Laptops and chips with efficiency cores scale lower." },
  { q: "Why does my score change between runs?", a: "Background apps, power mode, heat and browser updates all move it. A spread of about 5% is normal. A much lower result usually means the laptop is on battery, in a power-saving mode, or already hot." },
  { q: "Why do Chrome and Firefox give different scores on the same PC?", a: "Each browser has its own JavaScript engine that turns the same code into different machine instructions. Compare machines in the same browser, or compare runs on one machine." },
  { q: "What does a checksum mismatch mean?", a: "Every workload has one correct answer. A mismatch means the processor or memory returned a wrong result, which usually points to an unstable overclock or memory profile. Run the CPU stress test and check your settings." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="CPU benchmark"
      intro={<>Six real workloads, timed on one thread and then on every logical processor, with a single-thread score, a multi-thread score and the scaling between them. Runs in your browser in about 25 seconds.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/cpu-stress-test/", "/gpu-benchmark/", "/ram-benchmark/", "/storage-speed-test/", "/check-my-pc-performance/", "/check-my-pc-specs/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The test runs six different jobs so the score doesn&apos;t hang on one tight loop: a prime sieve (integer
            math and memory writes), a Mandelbrot set (floating-point math), SHA-256 hashing written in plain
            JavaScript, a quicksort of 100,000 numbers, a matrix multiply, and LZ-style compression. Each job is a
            fixed size and gives the same answer every time, so the only thing that varies is how many your processor
            finishes per second.
          </p>
          <h3>Single-thread score</h3>
          <p>
            One worker runs each job for 1.5 seconds. This is the number that tracks how quick a PC feels in everyday
            use: opening apps, loading pages and most games lean on one or two fast cores.
          </p>
          <h3>Multi-thread score and scaling</h3>
          <p>
            The same jobs then run on one worker per logical processor at the same moment, and the page adds up what
            they all finish. The scaling ratio is multi ÷ single. Expect it to sit near your physical core count, a
            little higher with hyper-threading or SMT. A ratio well below the core count usually means heat or a power
            limit is holding the chip back under full load, which is common on thin laptops. Efficiency cores also
            pull the ratio down, because they are slower than the core that set the single-thread score.
          </p>
          <h2>How the score is worked out</h2>
          <p>
            For each job, score = 1000 × your operations per second ÷ a fixed reference figure. The overall score is
            the geometric mean of the six, so one unusually fast or slow job can&apos;t dominate. 1000 points is our
            reference run: one run of this exact code in a Chromium browser on our own development machine. It is a
            yardstick, not a stand-in for any particular processor.
          </p>
          <h2>What a browser can&apos;t tell you</h2>
          <ul>
            <li>It can&apos;t read your CPU model, clock speed or temperature, so it can&apos;t say why a score is low.</li>
            <li>JavaScript doesn&apos;t use every instruction your CPU has (wide AVX, for example), so heavy native software can rank chips differently.</li>
            <li>Scores are not comparable with Cinebench, Geekbench or PassMark, and they differ between browsers.</li>
          </ul>
          <h2>Getting a fair run</h2>
          <ol>
            <li>Plug in a laptop and pick the best-performance power mode.</li>
            <li>Close games, video calls and heavy tabs, and keep this tab in front.</li>
            <li>Run it twice and keep the second result.</li>
          </ol>
          <h2>What to do next</h2>
          <p>
            Your last ten runs are saved in this browser, so you can test before and after a change such as cleaning
            the fans or switching power plans. If the score falls on repeat runs, the{" "}
            <Link href="/cpu-stress-test/">CPU stress test</Link>{" "}shows whether throughput drops as the machine heats
            up. For the graphics side, run the{" "}<Link href="/gpu-benchmark/">GPU benchmark</Link>, and see every test
            on the{" "}<Link href="/benchmarks/">benchmarks page</Link>.
          </p>
        </>
      }
    >
      <CpuBenchmark />
    </ToolPage>
  );
}
