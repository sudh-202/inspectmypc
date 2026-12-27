import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { WebGlReport } from "@/components/tools/misc/WebGlReport";
import { pageMeta } from "@/lib/seo";

const PATH = "/webgl-report/";
const DESC = "Full WebGL 1 and 2 report: GPU renderer, texture and uniform limits, shader precision, every extension and compressed texture support. Copy or export it.";
export const metadata = pageMeta({ title: "WebGL Report: Limits, Extensions and Renderer", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I check if WebGL is enabled in my browser?", a: "Open this page. If the WebGL 1 and WebGL 2 badges say Available, a context was created and WebGL works. If both say Not available, hardware acceleration is probably off or your graphics driver is blocked." },
  { q: "Why does the renderer say ANGLE?", a: "ANGLE is a translation layer used by Chrome, Edge and Firefox on Windows. It converts WebGL calls into Direct3D 11 (or Metal and Vulkan on other systems), so the renderer string names both ANGLE and your real GPU." },
  { q: "Why is my renderer name masked or generic?", a: "Some browsers hide the exact GPU to reduce fingerprinting, so you see something like Apple GPU or a generic string. When the debug renderer extension is exposed, the unmasked row shows the detailed name." },
  { q: "What does a major performance caveat mean?", a: "The browser can create a normal WebGL context but refuses one that must not be slow. It usually means rendering falls back to the CPU, which makes 3D pages and games run poorly." },
  { q: "Does WebGL 2 replace WebGL 1?", a: "No. WebGL 2 is a superset based on OpenGL ES 3.0, and most pages that use WebGL 1 also run on WebGL 2. Both can be available at once, as this report shows." },
  { q: "Does this report send my GPU details anywhere?", a: "No. Everything is read locally in your browser. The report is only shared if you copy it or download the text file yourself." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="WebGL report"
      intro={<>Create a WebGL 1 and WebGL 2 context in your browser and list the renderer, every limit, shader precision, extensions and compressed texture support. Copy it or save it as a text file.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/gpu-detector/", "/webgpu-check/", "/browser-checker/", "/check-my-pc-performance/", "/hdr-check/"]}
      guide={
        <>
          <h2>How to read your WebGL report</h2>
          <h3>Renderer and vendor</h3>
          <p>
            Each version lists a <strong>masked</strong> vendor and renderer, which every browser must provide, and an{" "}
            <strong>unmasked</strong> pair from the <code>WEBGL_debug_renderer_info</code>{" "}extension. The masked strings are
            often generic on purpose, since the exact GPU model is a fingerprinting signal. If the unmasked row says
            &quot;Not exposed&quot;, your browser chose not to reveal more. For a friendlier name and specs, use the{" "}
            <Link href="/gpu-detector/">GPU detector</Link>.
          </p>
          <p>
            On Windows you will usually see <strong>ANGLE</strong>{" "}in the string. ANGLE translates WebGL into Direct3D 11,
            Metal or Vulkan, depending on the system. It is normal, and the text in brackets after it is your real GPU
            and the backend in use. Names such as SwiftShader or llvmpipe mean software rendering on the CPU.
          </p>
          <h3>Limits</h3>
          <p>
            Limits are ceilings a page can ask for. <strong>Max texture size</strong>{" "}is the largest image side in pixels,
            and 16,384 is common on desktop GPUs. Vertex attributes, uniform vectors, varying vectors and texture units
            cap how complex a shader can be. In WebGL 2 you also get 3D textures, array textures, uniform buffers and
            more render targets. A low number is not a fault by itself. It only matters if an app asks for more.
          </p>
          <h3>Precision and extensions</h3>
          <p>
            Shader precision shows the range and accuracy of floats and integers. High-precision floats in the fragment
            shader are standard on modern hardware. Extensions add optional features. The checklist shows the commonly
            used ones, and anything WebGL 2 builds in is marked{" "}<em>Built in</em>{" "}rather than missing. Compressed texture
            formats follow the hardware: S3TC and BPTC on desktop GPUs, ETC2 and ASTC on phones and Apple silicon.
          </p>
          <h2>If WebGL is not available</h2>
          <ol>
            <li>Turn on hardware acceleration in the browser (Chrome and Edge: Settings &gt; System).</li>
            <li>Update your graphics driver from NVIDIA, AMD or Intel, then restart the browser.</li>
            <li>Check <code>chrome://gpu</code> or <code>about:support</code> in Firefox. It shows whether the GPU is blocklisted and why.</li>
            <li>On a laptop with two GPUs, make sure the browser is not forced onto a disabled adapter.</li>
            <li>Reinstall the driver cleanly if WebGL stopped working after an update. A rollback to the previous version often helps.</li>
            <li>Remote desktop sessions and some virtual machines have no GPU, so WebGL falls back to software or fails.</li>
          </ol>
          <p>
            To see how fast your GPU draws, run the <Link href="/check-my-pc-performance/">performance test</Link>. For the
            newer graphics API, try the{" "}<Link href="/webgpu-check/">WebGPU check</Link>.
          </p>
        </>
      }
    >
      <WebGlReport />
    </ToolPage>
  );
}
