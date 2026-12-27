import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import RamBenchmark from "@/components/tools/bench/RamBenchmark";
import { pageMeta } from "@/lib/seo";

const PATH = "/ram-benchmark/";
const DESC = "Free online RAM speed test: memory write, read and copy throughput in GB/s, random-access latency in nanoseconds and a multi-thread copy test, in your browser.";
export const metadata = pageMeta({ title: "RAM Speed Test Online — Memory Benchmark in GB/s", description: DESC, path: PATH });

const FAQS = [
  { q: "How can I test my RAM speed online?", a: "Press Start on this page. A background worker fills, reads and copies buffers far larger than the CPU cache and reports gigabytes per second, plus the time for one random read. It takes about 10 seconds." },
  { q: "Can this test find faulty RAM?", a: "No. It measures speed, not correctness across every address. To check for bad memory, run MemTest86 from a USB stick or Windows Memory Diagnostic, which test all of the RAM outside the operating system." },
  { q: "Does it show how much RAM I have?", a: "No. Browsers only report a rounded figure capped at 8 GB, and the allocation test shows how much one tab may use, not what is installed. Check Task Manager or System Information for the real amount." },
  { q: "What is a good memory copy speed?", a: "It depends on the memory type, speed and number of channels, and on your browser. Use the figure to compare your own runs, for example before and after enabling XMP or EXPO, or adding a second stick." },
  { q: "Why is the read number lower than write and copy?", a: "Write and copy use the browser's built-in fill and copy routines. There is no built-in routine that just reads everything, so the read test is a JavaScript loop and is partly limited by the JavaScript engine." },
  { q: "Will dual-channel memory show up in this test?", a: "Usually, yes. Two matched sticks roughly double the available bandwidth, which shows most clearly in the multi-thread copy result when several cores pull on memory at once." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="RAM speed test"
      intro={<>Measures how fast your browser can write, read and copy memory in GB/s, how long a random read takes in nanoseconds, and how copy speed scales across threads. It tests speed, not faults.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/ram-checker/", "/cpu-benchmark/", "/storage-speed-test/", "/cpu-stress-test/", "/check-my-pc-specs/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The test works on two buffers of 256 MB each by default, far bigger than a processor&apos;s cache, so the
            data has to travel to and from the memory modules. If the browser can&apos;t allocate that much it halves
            the size and tries again, and tells you what it used.
          </p>
          <ul>
            <li><strong>Sequential write:</strong> fills a buffer over and over with the browser&apos;s built-in fill routine.</li>
            <li><strong>Sequential read:</strong> a JavaScript loop adds up every value in the buffer and checks the total. This one is partly limited by the JavaScript engine, so expect it to be lower.</li>
            <li><strong>Copy:</strong> copies one buffer into the other with the built-in copy routine. The figure counts bytes copied, once.</li>
            <li><strong>Multi-thread copy:</strong> up to eight workers copy their own buffers at the same moment. This is the closest of the four to your total memory bandwidth.</li>
          </ul>
          <h3>Random access</h3>
          <p>
            Sequential access flatters memory because the processor can fetch ahead. The random test reads from
            unpredictable places, and each address depends on the value just read, so nothing can be fetched early.
            The result is the time for one read that has to come from the memory modules, address lookup included.
            Next to it is the same loop on a 16 KB table that fits in the cache. The gap between the two, usually
            many times over, is why cache size matters so much to real programs.
          </p>
          <h3>What changes the numbers</h3>
          <ul>
            <li>Memory channels. One stick, or two in the wrong slots, gives roughly half the bandwidth of a matched pair.</li>
            <li>Memory speed and profile. RAM that runs at its default speed because XMP or EXPO is off in the BIOS will score lower.</li>
            <li>The processor and browser. The fill and copy routines differ between browsers, so compare like with like.</li>
            <li>Whatever else is running. Close heavy tabs first.</li>
          </ul>
          <h2>The allocation test</h2>
          <p>
            This optional test asks for memory in 128 MB steps and touches every page so it is really committed,
            stopping at a limit of up to 4 GB or when the browser refuses, then frees everything. It shows how much a
            single tab is allowed to take on this device, which is useful to know for heavy web apps.
          </p>
          <h2>What the browser can&apos;t see</h2>
          <p>
            This is memory bandwidth as JavaScript sees it. It can&apos;t detect faulty RAM: a bad cell at one address
            won&apos;t show up in a speed test. For that, use MemTest86 or Windows Memory Diagnostic. It can&apos;t
            read the installed capacity, the memory type, the number of sticks or their timings either.
          </p>
          <h2>What to do next</h2>
          <p>
            If the copy speed looks low for the machine, check in the BIOS that the memory profile is enabled and that
            two sticks sit in the paired slots your motherboard manual names. Run the test before and after to see the
            difference. The{" "}<Link href="/ram-checker/">RAM checker</Link>{" "}explains what the browser reports about
            memory size, and the{" "}<Link href="/cpu-benchmark/">CPU benchmark</Link>{" "}covers the processor. Every test is
            on the{" "}<Link href="/benchmarks/">benchmarks page</Link>.
          </p>
        </>
      }
    >
      <RamBenchmark />
    </ToolPage>
  );
}
