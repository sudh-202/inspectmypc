import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { VideoCodecSupport } from "@/components/tools/misc/VideoCodecSupport";
import { pageMeta } from "@/lib/seo";

const PATH = "/video-codec-support/";
const DESC = "Check which video codecs your browser plays: H.264, HEVC, VP9, AV1, 4K60 and HDR10, plus audio, containers, DRM and encoding, with smooth and efficient flags.";
export const metadata = pageMeta({ title: "Video Codec Support Check: HEVC, AV1, VP9, 4K HDR", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I check if my browser supports HEVC or H.265?", a: "Look at the HEVC rows in the video table. A Yes in the 1080p30 and 4K60 columns means the browser expects to decode it, and a Smooth, efficient badge usually means a hardware decoder is doing the work." },
  { q: "Why does the same browser show different results on another computer?", a: "Browsers rely on the operating system and graphics hardware for many codecs. A different GPU, driver, OS version or installed codec extension changes what the browser reports." },
  { q: "What do smooth and efficient mean?", a: "Smooth means the browser expects playback without dropped frames. Efficient means it expects low power use, which usually means a hardware decoder. Not efficient normally means the CPU would decode in software." },
  { q: "Why is HEVC missing in some browsers?", a: "HEVC is covered by patent licensing, so some browsers only offer it when the operating system or GPU supplies a licensed decoder. If the rows say No, it may be unavailable on your system rather than broken." },
  { q: "Does passing the 4K HDR check mean HDR will look right?", a: "No. It only says the decoder is there. You also need a screen and operating system in HDR mode, and a site that delivers HDR to your setup." },
  { q: "Is anything sent to a server during this test?", a: "No. The checks are API calls to your own browser. Nothing is uploaded, and the DRM check only asks your browser whether a key system exists." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Video codec support check"
      intro={<>See which video, audio and HDR formats this browser can decode, which ones it expects to play smoothly, and which it can do with low power. Also checks DRM, encoding and WebCodecs.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/hdr-check/", "/screen-resolution/", "/gpu-detector/", "/webgl-report/", "/browser-checker/", "/webcam-test/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <p>
            The summary at the top answers one question: can this browser decode 4K HDR video? It looks at the 10-bit
            codecs (HEVC Main 10, VP9 Profile 2 and AV1 10-bit) with HDR10 and HLG, and also reports whether your
            screen says it is in HDR mode. Decoding and display are separate. You need both.
          </p>
          <h3>The three kinds of check</h3>
          <ul>
            <li><strong>canPlayType</strong> is the old media element answer: probably, maybe or no. It says little about speed.</li>
            <li><strong>Streaming (MSE)</strong> asks whether the browser accepts that codec for adaptive streaming through Media Source Extensions.</li>
            <li><strong>MediaCapabilities</strong> is the detailed one. For each resolution and frame rate it returns supported, smooth and power efficient.</li>
          </ul>
          <p>
            <strong>Smooth, efficient</strong> is the best result and usually means a hardware decoder.{" "}
            <strong>Smooth, not efficient</strong>{" "}means it works but likely uses the CPU, so expect more heat and
            battery drain.{" "}<strong>Not smooth</strong>{" "}means the format is accepted but you may see dropped frames at
            that resolution.{" "}<strong>Can&apos;t test</strong>{" "}means the browser refused to answer.
          </p>
          <h2>Why results differ between browsers and computers</h2>
          <p>
            Browsers don&apos;t carry every decoder. Many pass the work to the operating system or the GPU. That makes
            support depend on your hardware, driver and OS version. AV1 hardware decoding only arrived in GPUs from
            around 2020 onwards. HEVC is patent-licensed, so some browsers expose it only when the system supplies a
            decoder. VP9 and AV1 are royalty-free and tend to be more widely available in software. Codec packs or
            Store extensions on Windows can change the HEVC result.
          </p>
          <h2>If a format is missing</h2>
          <ol>
            <li>Update the browser, the operating system and the graphics driver, then run the test again.</li>
            <li>Make sure hardware acceleration is on in the browser settings. Without it, hardware-only formats disappear.</li>
            <li>Check your GPU model on the <Link href="/gpu-detector/">GPU detector</Link> and look up its published video decode support.</li>
            <li>For HDR, turn on HDR in the OS display settings and confirm it on the <Link href="/hdr-check/">HDR check</Link>.</li>
            <li>For a local file that won&apos;t play, a desktop player such as VLC bundles its own decoders.</li>
          </ol>
          <h2>What this page doesn&apos;t tell you</h2>
          <p>
            It can&apos;t say what any particular website or service requires, because those rules are set by the site.
            It also can&apos;t test Dolby Vision, since browsers expose no standard check for it. The DRM section only
            reports whether a key system exists in your browser.
          </p>
        </>
      }
    >
      <VideoCodecSupport />
    </ToolPage>
  );
}
