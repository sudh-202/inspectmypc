import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { Win11Tool } from "@/components/tools/SystemTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/windows-11-compatibility-check/";
const DESC = "Check if your PC meets Windows 11 requirements online: 64-bit CPU, cores, RAM, display and graphics, plus how to verify TPM 2.0, Secure Boot and your CPU. Free.";
export const metadata = pageMeta({ title: "Windows 11 Compatibility Check — Is My PC Compatible?", description: DESC, path: PATH });

const FAQS = [
  { q: "What are the Windows 11 requirements?", a: "A 1 GHz or faster 64-bit processor with 2 or more cores that is on Microsoft's supported CPU list, 4 GB of RAM, 64 GB of storage, UEFI firmware with Secure Boot capability, TPM 2.0, a DirectX 12 compatible GPU with a WDDM 2.0 driver, and a display larger than 9 inches at 720p or higher." },
  { q: "Can this tool check TPM 2.0 and Secure Boot?", a: "No website can. Press Win + R and run tpm.msc to see the TPM version, and run msinfo32 to see BIOS Mode and Secure Boot State. Microsoft's PC Health Check app checks everything in one go." },
  { q: "Can this tool check if my CPU is on the supported list?", a: "No, browsers don't reveal the CPU model. Find it in Settings > System > About, then look it up in Microsoft's published lists of supported Intel, AMD and Qualcomm processors." },
  { q: "My PC says TPM is missing but it's fairly new. What now?", a: "Most PCs from the last several years have a firmware TPM that's switched off. In the UEFI setup look for Intel PTT or AMD fTPM (sometimes under Security or Advanced) and enable it, then check tpm.msc again." },
  { q: "Can I install Windows 11 if this says incompatible?", a: "Microsoft documents a registry workaround for upgrading some unsupported PCs with TPM 1.2, but warns that unsupported devices may not receive updates and aren't eligible for support. If your hardware genuinely falls short, staying on a supported system or replacing the PC are the safer options." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Windows 11 compatibility check"
      intro={<>Checks the Windows 11 requirements your browser can see, and tells you exactly how to verify the rest (TPM 2.0, Secure Boot and the CPU list) in under two minutes.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/check-my-pc-specs/", "/check-my-pc/", "/gpu-detector/", "/ram-checker/", "/screen-resolution/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>Each requirement gets one of four labels:</p>
          <ul>
            <li><strong>Looks OK:</strong> the browser reported a value that meets the requirement.</li>
            <li><strong>Doesn&apos;t meet:</strong> the browser reported a value below it. A 32-bit system or less than 4 GB of RAM can&apos;t run Windows 11.</li>
            <li><strong>Browser can&apos;t tell:</strong> this browser didn&apos;t report the value. Firefox, for example, doesn&apos;t share RAM or bitness. Try Chrome or Edge.</li>
            <li><strong>Check in Windows:</strong> websites can never see this. Follow the one-line instruction under it.</li>
          </ul>
          <p>
            In practice, most PCs that fail Windows 11 fail on two items a browser can&apos;t read: the processor
            generation and TPM 2.0. That&apos;s why a green result here means &quot;nothing rules it out yet&quot;,
            not a guarantee.
          </p>
          <h2>Checking the four hidden requirements</h2>
          <h3>1. Processor on the supported list</h3>
          <p>
            Open Settings &gt; System &gt; About and read the Processor line. Microsoft publishes supported processor
            lists for Intel, AMD and Qualcomm. As a rough guide, Intel 8th generation Core and AMD Ryzen 2000 series and
            newer are generally on the lists, with some exceptions, so check your exact model.
          </p>
          <h3>2. TPM 2.0</h3>
          <p>
            Press Win + R, type <code>tpm.msc</code>, press Enter. Look for <strong>Specification Version: 2.0</strong>.
            If it says &quot;Compatible TPM cannot be found&quot;, the firmware TPM is probably disabled; enable Intel
            PTT or AMD fTPM in the UEFI settings.
          </p>
          <h3>3. UEFI and Secure Boot</h3>
          <p>
            Run <code>msinfo32</code>. <strong>BIOS Mode</strong> should say UEFI. <strong>Secure Boot State</strong>{" "}can
            read Off and still be fine; the requirement is that the PC is capable of it. If BIOS Mode says Legacy, the
            system disk uses the older MBR layout and needs converting to GPT (Windows includes the{" "}<code>mbr2gpt</code>
            tool) before switching the firmware to UEFI. Back up first.
          </p>
          <h3>4. Storage</h3>
          <p>You need 64 GB or more. File Explorer &gt; This PC shows each drive&apos;s size and free space; the upgrade itself needs room to download and unpack.</p>
          <h2>The easiest official check</h2>
          <p>
            Microsoft&apos;s free <strong>PC Health Check</strong>{" "}app tests every requirement at once and tells you which
            one fails. Use this page for a quick look from any browser, and PC Health Check for the final answer.
          </p>
          <p>
            Our full walkthrough, including what to do if your PC isn&apos;t eligible, is <Link href="/blog/is-my-pc-windows-11-compatible/">Is my PC Windows 11 compatible?</Link>
          </p>
        </>
      }
    >
      <Win11Tool />
    </ToolPage>
  );
}
