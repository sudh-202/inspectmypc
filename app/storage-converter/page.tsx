import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { StorageConverter } from "@/components/tools/misc/StorageConverter";
import { pageMeta } from "@/lib/seo";

const PATH = "/storage-converter/";
const DESC = "Why does a 1 TB drive show 931 GB? Convert TB, GB, TiB, GiB and bytes exactly, see typical drive sizes as Windows shows them, and work out download times.";
export const metadata = pageMeta({ title: "Drive Capacity Converter: Why 1 TB Shows 931 GB", description: DESC, path: PATH });

const FAQS = [
  { q: "Why does my 1 TB drive show only 931 GB in Windows?", a: "The maker counts 1 TB as 1,000,000,000,000 bytes. Windows divides by 1,024 three times for GB and still labels the result GB, so the same bytes read as about 931 GB. The data space is the same; only the counting differs." },
  { q: "What is the difference between GB and GiB?", a: "A gigabyte (GB) is 1,000,000,000 bytes and a gibibyte (GiB) is 1,073,741,824 bytes, which is 1,024 cubed. Windows shows GiB values but writes GB." },
  { q: "Does the drive lose space for other reasons too?", a: "Yes. Formatting, file system structures, reserved areas and recovery partitions use some space as well. How much depends on the drive, the file system and the PC maker, so this tool doesn't guess a number." },
  { q: "Why does my Mac show the full 1 TB?", a: "macOS reports storage in decimal units, the same way drive makers count, so the numbers match the box more closely. The bytes on the drive are identical to what Windows sees." },
  { q: "What is the difference between Mb and MB?", a: "A lowercase b is a bit and an uppercase B is a byte, and one byte is eight bits. A 100 Mbps connection moves at most 12.5 MB per second." },
  { q: "Is RAM sold in GB or GiB?", a: "Memory is built in powers of two, so a 16 GB RAM kit is really 16 GiB. That is why memory shows its full size in Windows while drives appear smaller." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Drive capacity converter"
      intro={<>See exactly why a 1 TB drive shows about 931 GB in Windows. Convert between decimal (TB, GB, MB) and binary (TiB, GiB, MiB) units, and work out download times.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/ram-checker/", "/check-my-pc-specs/", "/internet-speed-analysis/", "/network-latency-test/", "/upgrade-advisor/"]}
      guide={
        <>
          <h2>Decimal versus binary units</h2>
          <p>
            Two counting systems share the same letters. <strong>Decimal</strong>{" "}units (kilobyte, megabyte, gigabyte,
            terabyte) step up by 1,000, so 1 TB is 1,000,000,000,000 bytes.{" "}<strong>Binary</strong>{" "}units (kibibyte,
            mebibyte, gibibyte, tebibyte) step up by 1,024, so 1 TiB is 1,099,511,627,776 bytes. Computers work in
            powers of two, but storage makers use the decimal figure because it is the standard meaning of the prefix
            and gives a bigger number.
          </p>
          <p>
            Windows File Explorer does the binary arithmetic and then prints the decimal label. A 1 TB drive is
            1,000,000,000,000 bytes, which is about 0.909 TiB or 931 GiB, and Windows writes that as &quot;931 GB&quot;.
            The gap grows with each step up in unit: drives shown in GB (up to 1 TB) look about 7% short, and drives
            of 2 TB and up, which Windows shows in TB, look about 9% short.
          </p>
          <h2>How to use the converter</h2>
          <ol>
            <li>Type the size from the box or the spec sheet and choose its unit.</li>
            <li>Read the &quot;Windows would show&quot; tile for the number you will see in Explorer.</li>
            <li>Use the table to compare every unit. Values are exact, and a leading ≈ means the digits carry on.</li>
            <li>Check the typical drive table to see how common sizes appear on Windows.</li>
          </ol>
          <h2>What this does not explain</h2>
          <p>
            The unit difference accounts for the first part of the gap. After that, formatting the drive, file system
            overhead, reserved areas and any recovery partition take a further share. Those amounts vary by drive, file
            system and manufacturer, so the tool doesn&apos;t invent a figure. Open Disk Management in Windows to see
            the partitions on your drive.
          </p>
          <h2>Mbps, MB/s and download times</h2>
          <p>
            Internet plans are quoted in megabits per second, while downloads are usually shown in megabytes per second.
            Divide megabits by eight to get megabytes. The calculator takes a file size and a speed in either form and
            gives the time at full speed. Real downloads take longer because of overhead, server limits and signal
            quality. To see your actual speed, use the{" "}<Link href="/internet-speed-analysis/">internet speed test</Link>,
            and to see what your PC has installed, check the{" "}<Link href="/check-my-pc-specs/">PC specs</Link>{" "}page. RAM is the exception worth remembering: it is built in powers of two, so a 16 GB kit really is 16 GiB and shows its full size.
          </p>
        </>
      }
    >
      <StorageConverter />
    </ToolPage>
  );
}
