import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import StorageSpeedTest from "@/components/tools/bench/StorageSpeedTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/storage-speed-test/";
const DESC = "Free disk speed test in your browser: sequential read and write in MB/s and 4K random IOPS on your SSD or hard drive, with honest notes on what it can show.";
export const metadata = pageMeta({ title: "Disk Speed Test Online — SSD Read/Write in Browser", description: DESC, path: PATH });

const FAQS = [
  { q: "Can I test my disk speed online in a browser?", a: "Yes, within limits. This page writes a temporary file to the browser's private storage, times sequential and 4K random reads and writes, then deletes it. It goes through the browser and the operating system's cache, so it is an estimate, not a raw drive measurement." },
  { q: "Why are my results different from CrystalDiskMark?", a: "CrystalDiskMark bypasses the operating system's file cache and can queue many requests at once. A web page can do neither, so its write speeds are usually lower and its read speeds can be much higher because data is served from memory." },
  { q: "Which drive does it test?", a: "The drive that holds your browser's profile folder, which is normally the system drive. A web page can't choose another disk, a USB stick or a network share." },
  { q: "Is it safe for my SSD?", a: "A run writes roughly one to three times the test file size, so a few hundred megabytes to a few gigabytes. That is negligible wear for any SSD, but there is no reason to run it in a loop." },
  { q: "Why does it say my browser isn't supported?", a: "The test needs the Origin Private File System with synchronous access handles. Private or incognito windows, blocked site data and old browser versions don't provide it. Use a normal window in a current browser." },
  { q: "Is the test file removed afterwards?", a: "Yes. It is deleted when the test finishes, when you press Stop, if an error occurs and when you leave the page. If the tab is closed mid-run, it is removed the next time this page opens." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Disk speed test"
      intro={<>Writes a temporary file of random data to your browser&apos;s private storage, reads it back and times 4K random access, reporting MB/s and IOPS. The file is deleted afterwards. Read the caveats: a browser can&apos;t measure a drive directly.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/ram-benchmark/", "/cpu-benchmark/", "/check-my-pc-performance/", "/check-my-pc-specs/", "/browser-checker/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The test uses the Origin Private File System, a sandboxed folder every modern browser gives each website.
            A background worker opens one file there with a synchronous access handle, which is the fastest file
            access a web page can get, and runs five measurements.
          </p>
          <ul>
            <li><strong>Sequential write:</strong> writes the whole file in 1 MB blocks, then asks the browser to flush it to the drive. The time includes the flush.</li>
            <li><strong>Sequential read:</strong> reads the file back in 1 MB blocks and checks a stamp in each block.</li>
            <li><strong>4K random read and write:</strong> two seconds each of 4 KB operations at random positions, one at a time. The write figure includes one flush at the end.</li>
            <li><strong>4K write with flush:</strong> the same small writes, but flushed after every one. This is slow on purpose and depends on the drive more than any other figure here.</li>
          </ul>
          <p>
            The data is pseudo-random, so drives and file systems that compress or deduplicate can&apos;t shrink it.
            Speeds use decimal megabytes (1 MB/s = 1,000,000 bytes per second), as disk tools do.
          </p>
          <h2>The honest caveats</h2>
          <ul>
            <li>Everything passes through the browser&apos;s storage layer and the operating system&apos;s file cache. Write speeds are usually lower than CrystalDiskMark or the figure on the box, and the two are not directly comparable.</li>
            <li>Reads straight after writes are often answered from memory, not from the drive. A sequential read of several thousand MB/s on a SATA SSD or hard drive is the cache talking.</li>
            <li>It tests the drive that holds your browser profile, usually the system drive. It can&apos;t reach other disks.</li>
            <li>Requests are sent one at a time. Tools that queue many requests show far higher random IOPS on NVMe drives.</li>
            <li>Security software that scans file writes will slow the result.</li>
          </ul>
          <h2>Getting the most from it</h2>
          <p>
            Pick the 512 MB or 1 GB file if you have the space: a bigger file outruns more of the cache and gives a
            steadier write figure. Close programs that are downloading or installing. Then use the numbers for
            comparisons the caveats don&apos;t spoil: the same machine before and after freeing space on a nearly
            full SSD, or two computers in the same browser. A hard drive will still stand out clearly from an SSD in
            the write-with-flush test.
          </p>
          <h2>What to do next</h2>
          <p>
            For a figure you can hold against a manufacturer&apos;s specification, run a desktop tool such as
            CrystalDiskMark on Windows, and check drive health with a SMART utility. For the rest of the machine, try
            the{" "}<Link href="/ram-benchmark/">RAM speed test</Link> and the{" "}
            <Link href="/cpu-benchmark/">CPU benchmark</Link>, or see every test on the{" "}
            <Link href="/benchmarks/">benchmarks page</Link>.
          </p>
        </>
      }
    >
      <StorageSpeedTest />
    </ToolPage>
  );
}
