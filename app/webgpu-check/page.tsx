import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { WebGpuCheck } from "@/components/tools/DisplayTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/webgpu-check/";
const DESC = "Does my browser support WebGPU? Check WebGPU availability, your GPU adapter's vendor and architecture, supported features and limits, and how to enable it.";
export const metadata = pageMeta({ title: "WebGPU Check — Does My Browser Support WebGPU?", description: DESC, path: PATH });

const FAQS = [
  { q: "What is WebGPU?", a: "WebGPU is the modern web API for GPU graphics and computation, the successor to WebGL. It powers newer 3D web apps and lets AI models run in the browser on your graphics card." },
  { q: "Which browsers support WebGPU?", a: "Chrome and Edge have shipped WebGPU on Windows, macOS and ChromeOS, with Android support on recent devices. Firefox and Safari have been adding it in stages, so support depends on your version and platform. This page tests your browser directly." },
  { q: "WebGPU is available but no adapter was returned. Why?", a: "The browser has WebGPU but refused to give the page a GPU, usually because the graphics driver or GPU is on its blocklist, or hardware acceleration is off. Update your graphics driver, turn on hardware acceleration in the browser settings and restart." },
  { q: "What is a fallback adapter?", a: "A software implementation that runs on the CPU when no suitable GPU is available. It works, but it's much slower than real GPU acceleration." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="WebGPU check"
      intro={<>Find out whether your browser supports WebGPU, which GPU adapter it exposes, and the features and limits web apps can use.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/gpu-detector/", "/browser-checker/", "/check-my-pc-performance/", "/check-my-pc-specs/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Status</h3>
          <p>
            There are three outcomes. <strong>Available</strong>{" "}means the browser handed this page a GPU adapter, so
            WebGPU apps should run.{" "}<strong>Present but blocked</strong>{" "}means the API exists but your GPU or driver
            isn&apos;t allowed, often for stability reasons.{" "}<strong>Not supported</strong>{" "}means the browser
            doesn&apos;t have WebGPU at all or has it switched off.
          </p>
          <h3>Adapter info</h3>
          <p>
            Vendor and architecture are deliberately coarse, for example &quot;nvidia&quot; and &quot;ampere&quot;, or
            &quot;apple&quot; and &quot;metal-3&quot;, to limit fingerprinting. Some browsers fill in device and
            description too. For the exact GPU model, use the{" "}<Link href="/gpu-detector/">GPU detector</Link>.
          </p>
          <h3>Features</h3>
          <p>
            Optional features are extras a GPU may support. A few that matter in practice: <code>shader-f16</code>
            enables half-precision math, which speeds up in-browser AI models; <code>texture-compression-bc</code>{" "}is
            the compressed texture format on desktop GPUs, while{" "}<code>-etc2</code> and <code>-astc</code>{" "}are common on
            mobile and Apple silicon;{" "}<code>timestamp-query</code>{" "}lets developers measure GPU timing.
          </p>
          <h3>Limits</h3>
          <p>
            Limits cap what an app can ask for, such as the biggest texture (<code>maxTextureDimension2D</code>) or the
            largest buffer (<code>maxBufferSize</code>, which matters for loading large AI models). Values shown are
            the adapter&apos;s maximums; apps get conservative defaults unless they request more.
          </p>
          <h2>Turning WebGPU on</h2>
          <ol>
            <li>Update your browser to the latest version.</li>
            <li>Make sure hardware acceleration is on (Chrome and Edge: Settings &gt; System).</li>
            <li>Update your graphics driver from NVIDIA, AMD or Intel.</li>
            <li>In Chrome, <code>chrome://gpu</code> shows whether WebGPU is enabled and why not.</li>
          </ol>
          <p>
            To measure your GPU rather than inspect it, run the <Link href="/check-my-pc-performance/">performance test</Link>,
            which includes a WebGL shader benchmark.
          </p>
        </>
      }
    >
      <WebGpuCheck />
    </ToolPage>
  );
}
