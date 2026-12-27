import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import SpeakerTest from "@/components/tools/audio/SpeakerTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/speaker-test/";
const DESC = "Test speakers and headphones online: left and right channels, stereo panning, phase check, pink noise, a 20 Hz to 20 kHz sweep and bass tones. No downloads.";
export const metadata = pageMeta({ title: "Speaker and Headphone Test: Left, Right, Bass and Sweep", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test whether my left and right speakers work?", a: "Press Left only, then Right only in section 1. You should hear a steady tone from that side alone, at a similar loudness. If a side is silent, check the cable, the balance setting in your system sound settings, and try the same test with other headphones or speakers." },
  { q: "Why can't I hear the 30 Hz or 40 Hz bass tones?", a: "Most laptop, phone and small desktop speakers can't reproduce very low frequencies, and human hearing is also much less sensitive down there. Hearing nothing at 30 to 60 Hz on small speakers is normal. Don't raise the volume to force it." },
  { q: "What does out of phase mean?", a: "It means one speaker's cone moves out while the other moves in, so the sound waves partly cancel. Music then sounds thin and hard to place, with weak bass. In the test, the in-phase tone should sound fuller and more centred than the out-of-phase one." },
  { q: "Is this test safe for my speakers and my ears?", a: "It starts quiet, caps its own maximum level and has a limiter, but pure tones and noise can still be fatiguing if you turn them up. Set your system volume low first, raise the slider gradually, and use Stop all or the Escape key if anything is too loud." },
  { q: "Can I test headphones and speakers separately?", a: "In browsers that support it you can pick the output device in the Output device menu. Otherwise sound goes to your system default, so change the output in your system sound settings and run the test again." },
  { q: "Why does the sweep go silent near the top?", a: "Hearing fades at high frequencies, especially with age, and many speakers and headphones roll off before 20 kHz. Note the point where you stop hearing it. A drop to silence well below 10 kHz on headphones is worth comparing with another pair." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Speaker and headphone test"
      intro={<>Check left and right channels, stereo movement, phase, bass and the full frequency range, all by ear, using tones generated in your browser. Nothing plays until you press a button.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/mic-test/", "/webcam-test/", "/gamepad-tester/", "/keyboard-tester/"]}
      guide={
        <>
          <h2>How to run the checks</h2>
          <p>
            Set your system volume low, then work through the sections in order. Each tone stops by itself, and pressing the same button again stops it early. The tones
            are made in your browser with the Web Audio API, so there are no audio files and nothing is uploaded.
          </p>
          <h3>Left and right</h3>
          <p>
            Each channel should come only from its own side at a similar level. If left and right are swapped, the cause is usually a reversed cable, a driver option or an app
            that remaps channels. If one side is quiet or missing, check the balance slider in your system sound settings, then the cable and connector.
          </p>
          <h3>Panning sweep</h3>
          <p>
            The tone should glide smoothly across and back, with no jumps and no point where one side cuts out. The dot on the Left/Right bar shows where the sound is
            meant to be.
          </p>
          <h3>In phase and out of phase</h3>
          <p>
            Both buttons play the same 200 Hz tone. In phase, the sound is solid and seems to come from between the speakers. Out of phase, one channel is flipped, so
            it sounds thin and is hard to place. If your in-phase tone is the thin one, one speaker may be wired backwards. This check is most useful with two separate
            speakers; on headphones the difference is a change in how the sound sits in your head.
          </p>
          <h3>Sweep and bass</h3>
          <p>
            The sweep rises from 20 Hz to 20 kHz. Note where it first becomes audible and where it fades or starts to buzz. The frequency shown comes from the audio clock,
            not a measurement of your speakers. Bass tones are 30, 40, 50, 60, 80 and 100 Hz. Many laptop speakers give out around 100 Hz, and a subwoofer or good headphones
            should carry on lower.
          </p>
          <h3>Pink noise</h3>
          <p>Use it to hear rattles, a buzzing panel, or one speaker sounding duller than the other. Try left only and right only as well.</p>
          <h2>What this test can&apos;t tell you</h2>
          <p>
            A browser can&apos;t measure what your speakers actually produce, so there are no decibel or frequency-response readings here. Everything is judged by ear, and your room,
            your hearing and any equaliser or spatial-sound effect in your system change what you hear. Turn those effects off while you test.
          </p>
          <h2>If something sounds wrong</h2>
          <ul>
            <li>Check the output selected in system sound settings (Windows: Settings &gt; System &gt; Sound; macOS: System Settings &gt; Sound).</li>
            <li>Try another cable, port or app to find which part is at fault.</li>
            <li>For crackling or dropouts, update the audio driver and close apps that take exclusive control of the device.</li>
          </ul>
          <p>
            Calls need a working microphone as well, so run the <Link href="/mic-test/">mic test</Link>{" "}too.
          </p>
        </>
      }
    >
      <SpeakerTest />
    </ToolPage>
  );
}
