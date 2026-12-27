import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { GpuTool } from "@/components/tools/HardwareTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/gpu-detector/";
const DESC = "What GPU do I have? Detect your graphics card name, vendor, WebGL support and specs instantly in your browser. Free GPU checker, no download needed.";
export const metadata = pageMeta({ title: "GPU Detector — What GPU Do I Have?", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I find out what graphics card I have?", a: "This page reads it from your browser through WebGL in under a second. In Windows you can also open Task Manager > Performance and look for GPU 0 and GPU 1, or run dxdiag and open the Display tab. On a Mac, Apple menu > About This Mac shows the chip or graphics card." },
  { q: "Why does my GPU say 'Unknown' or a generic name?", a: "Some browsers hide the real name to reduce fingerprinting. Safari reports 'Apple GPU', and Firefox with resist-fingerprinting enabled shows a generic value. Chrome and Edge usually show the real model. WebGL being disabled also leaves the name blank." },
  { q: "Why does it show my Intel GPU instead of my NVIDIA card?", a: "Laptops with two GPUs run the browser on the integrated one to save power. In Windows Settings > System > Display > Graphics, set your browser to High performance and restart it. On NVIDIA systems you can also pick the high-performance processor for the browser in the NVIDIA Control Panel." },
  { q: "Does this show how much VRAM I have?", a: "Not directly, because browsers don't expose video memory. If we can match your GPU to our database, we show the card's published memory size. For the exact figure, open Task Manager > Performance > GPU and read Dedicated GPU memory." },
  { q: "What does ANGLE mean in my GPU name?", a: "ANGLE is the layer Chrome and Edge use to translate WebGL into Direct3D on Windows or Metal on Mac. The text inside the brackets is your real GPU; we strip the extra parts to show a clean name." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="GPU detector: what graphics card do I have?"
      intro={<>Your graphics card name, vendor and WebGL capabilities, read straight from the browser. If we recognise the model, you also get its published specs.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/webgpu-check/", "/check-my-pc-performance/", "/check-my-pc-specs/", "/refresh-rate-test/", "/hdr-check/", "/screen-resolution/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>The name and the badge</h3>
          <p>
            The big line is the cleaned-up GPU name. The badge sorts it into one of four groups. <strong>Dedicated
            graphics card</strong>{" "}means a separate NVIDIA GeForce, AMD Radeon RX or Intel Arc chip with its own video
            memory.{" "}<strong>Integrated graphics</strong>{" "}means graphics built into the processor (Intel UHD and Iris Xe,
            AMD Radeon Graphics in Ryzen laptops), which shares system RAM.{" "}<strong>Apple silicon GPU</strong>{" "}is the
            graphics part of an M-series chip.{" "}<strong>Software rendering</strong>{" "}means no GPU is being used at all,
            usually because acceleration is off or the driver failed; everything graphical will be slow until that&apos;s
            fixed.
          </p>
          <h3>The renderer string</h3>
          <p>
            The raw string on the right is what the driver returned. On Windows in Chrome it looks like
            <code>ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 (0x00002503) Direct3D11 vs_5_0 ps_5_0, D3D11)</code>. Reading it
            left to right: the vendor, the exact model, the PCI device ID in hex (handy for finding drivers for an
            unlabelled card), and the graphics API the browser is using. If you&apos;re asked for your &quot;GPU
            model&quot; in a support ticket, the middle part is what they want.
          </p>
          <h3>Published specs</h3>
          <p>
            When the name matches our <Link href="/gpu/">GPU database</Link>, you&apos;ll see the card&apos;s video
            memory and FP32 compute from its spec sheet, with a link to every other figure. These are the reference
            numbers for that model, not measurements of your card. A laptop chip with the same name as a desktop card
            usually runs at lower power, and we flag that when the browser reports a laptop GPU.
          </p>
          <h3>WebGL details</h3>
          <p>
            WebGL 2 support matters for browser games, 3D product viewers, map apps and tools like Figma. Max texture
            size (often 16384 on desktop GPUs) limits the largest image a web app can draw in one go. Anisotropy and the
            extension count are mostly of interest to developers testing compatibility.
          </p>
          <h2>Other ways to check your GPU</h2>
          <ul>
            <li><strong>Windows:</strong> Task Manager &gt; Performance lists each GPU with its dedicated memory. Device Manager &gt; Display adapters lists the installed adapters. <code>dxdiag</code> shows the driver version and DirectX feature levels.</li>
            <li><strong>macOS:</strong> Apple menu &gt; About This Mac shows the chip; System Information &gt; Graphics/Displays has more detail.</li>
            <li><strong>Linux:</strong> <code>lspci | grep -iE &apos;vga|3d&apos;</code> lists the cards, and <code>glxinfo -B</code> shows the active renderer.</li>
          </ul>
          <p>
            Step-by-step instructions are in <Link href="/blog/how-to-check-gpu-windows-11/">how to check
            your GPU on Windows 11</Link>, and <Link href="/blog/how-much-vram-do-i-have/">how much VRAM do I have</Link>{" "}
            covers video memory. To see whether your card is enough for a particular game, check <Link href="/can-my-gpu-run/">Can my GPU run it?</Link>
          </p>
        </>
      }
    >
      <GpuTool />
    </ToolPage>
  );
}
