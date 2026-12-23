import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { MicTest } from "@/components/tools/MediaTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/mic-test/";
const DESC = "Free online mic test: see a live input level meter and waveform, record a 5-second clip and play it back, and check your microphone settings. Nothing is uploaded.";
export const metadata = pageMeta({ title: "Mic Test — Check Your Microphone Online", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test my microphone online?", a: "Press Start microphone, allow access, and speak. The meter and waveform should move with your voice. Use Record 5 s & play back to hear exactly what others hear." },
  { q: "Why is my mic not picking up anything?", a: "Check that the right microphone is selected in the dropdown, that it isn't muted by a hardware switch or headset button, and that the input level isn't at zero in Windows Settings > System > Sound > Input or macOS System Settings > Sound > Input." },
  { q: "What is a good microphone level?", a: "For speech, the meter should mostly sit between about −40 and −12 dBFS, with peaks staying below −3. If peaks hit 0 you'll hear distortion; lower the input volume. If you barely reach −40, raise it or move closer." },
  { q: "Should I turn noise suppression on or off?", a: "Leave it on for calls in noisy rooms. Turn it off to hear the raw microphone, for example when checking a new mic's quality or recording music, because suppression can make voices sound thin or cut off quiet sounds." },
  { q: "Is my recording uploaded?", a: "No. The level, waveform and 5-second recording are processed in your browser. The clip lives only in this tab's memory and disappears when you close it." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Mic test"
      intro={<>A live level meter and waveform for your microphone, plus a 5-second record-and-playback so you hear what other people hear. Audio never leaves your device.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/webcam-test/", "/internet-speed-analysis/", "/keyboard-tester/", "/browser-checker/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>The level meter (dBFS)</h3>
          <p>
            dBFS means decibels relative to full scale: 0 is the loudest the system can record, and everything quieter
            is negative. A silent room sits somewhere around −60 to −50. Normal speech at arm&apos;s length on a laptop
            mic lands between about −40 and −20, a headset mic close to your mouth higher. The bar turns red above −6,
            where loud words risk clipping.
          </p>
          <h3>Peak</h3>
          <p>
            Peak is the loudest moment since you started. Speak at your normal volume for ten seconds, including a
            laugh or emphasis, then look at it. Below −30 means you&apos;ll sound quiet; above −1 means some words
            distort. Adjust the input volume in your OS sound settings and restart the test.
          </p>
          <h3>Waveform</h3>
          <p>
            A flat line with tiny fuzz is background noise. A thick, constant band even when you&apos;re silent means a
            noisy mic, a fan, or electrical hum from a bad cable or USB port. A waveform squashed flat at the top and
            bottom is clipping.
          </p>
          <h3>Processing settings</h3>
          <p>
            Browsers apply echo cancellation, noise suppression and automatic gain by default, the same as most call
            apps. Untick the box to hear the raw signal. If your recording sounds much better with processing off, the
            suppression is too aggressive for your voice; some call apps let you lower it.
          </p>
          <h2>Fixing a microphone that doesn&apos;t work</h2>
          <ol>
            <li><strong>Wrong input:</strong> pick the right device in the dropdown. Webcams, monitors and headsets all add microphones, and the default may not be the one you&apos;re talking into.</li>
            <li><strong>Blocked:</strong> allow the microphone in the browser&apos;s address-bar permissions and in Windows Settings &gt; Privacy &amp; security &gt; Microphone or macOS Privacy &amp; Security.</li>
            <li><strong>Bluetooth headsets</strong> switch to a lower-quality &quot;hands-free&quot; mode when the mic is used. That&apos;s normal, but it makes both you and your audio sound worse; a wired or USB mic avoids it.</li>
            <li><strong>Muted in hardware:</strong> check inline mute switches on headsets and the mic-mute key on laptops (often F4 or F8).</li>
          </ol>
          <p>Test your <Link href="/webcam-test/">webcam</Link> next, or read the full <Link href="/blog/how-to-test-webcam-and-microphone/">webcam and microphone troubleshooting guide</Link>.</p>
        </>
      }
    >
      <MicTest />
    </ToolPage>
  );
}
