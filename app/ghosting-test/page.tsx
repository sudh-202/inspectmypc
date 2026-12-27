import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { GhostingTest } from "@/components/tools/screen/GhostingTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/ghosting-test/";
const DESC = "Monitor ghosting test: frame-exact moving targets on grey backgrounds reveal trailing, inverse ghosting, black smearing and skipped frames at any Hz.";
export const metadata = pageMeta({ title: "Ghosting Test — Monitor Motion Blur & Overshoot Check", description: DESC, path: PATH });

const FAQS = [
  { q: "What is monitor ghosting?", a: "Ghosting is a faint trail behind moving objects, caused by pixels that take longer than one frame to change to their new color. It's most visible on dark or mid-grey transitions and at high speeds." },
  { q: "How do I test my monitor for ghosting?", a: "Follow one of the moving blocks with your eyes and look just behind it. A smear or faded copy is ghosting, a bright or dark halo is overshoot, and a long dark trail in the dark scene is black smearing. Try each overdrive setting in your monitor's menu and compare." },
  { q: "What is inverse ghosting?", a: "Inverse ghosting, also called overshoot or coronas, is a halo behind a moving object that is brighter or darker than both the object and the background. It happens when the monitor's overdrive pushes pixels too hard and they shoot past their target. Lowering the overdrive setting fixes it." },
  { q: "Can this test measure response time in milliseconds?", a: "No. Response time is measured with a light sensor and an oscilloscope held against the panel. A web page can only show controlled motion so you can see the artefacts and compare settings by eye." },
  { q: "Why is there motion blur even with fast response times?", a: "Most displays hold each frame still until the next one. Your eyes keep moving while the image doesn't, which smears it across your retina. Higher refresh rates and backlight strobing reduce this kind of blur; faster pixels alone don't." },
  { q: "Why does my VA monitor smear in dark scenes?", a: "VA panels are slowest when a pixel rises from black to a dark grey, sometimes several frames slow. Dark objects moving over dark backgrounds leave a long shadowy trail known as black smearing. A stronger overdrive setting helps on some models." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Ghosting and motion blur test"
      intro={<>Moving targets that step an exact whole number of pixels every frame, on several grey backgrounds, so you can see trailing, overshoot halos and black smearing and compare your monitor&apos;s overdrive settings.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/refresh-rate-test/", "/screen-test/", "/dead-pixel-test/", "/screen-resolution/", "/mouse-test/"]}
      guide={
        <>
          <h2>How to run the test</h2>
          <p>
            First make sure the display is at the refresh rate you intend to use. The measured figure under the animation
            should match; if not, fix it with the{" "}<Link href="/refresh-rate-test/">refresh rate test</Link>. Close heavy
            tabs so the late-frame counter stays at zero, then open the test full screen. Pick a speed, follow one block
            with your eyes and look at the area just behind it.
          </p>
          <p>
            Each lane uses a different pair of grey levels, because pixel speed depends on which shade a pixel starts from
            and which it has to reach. A monitor can be clean on white-on-black and poor on grey-to-grey.
          </p>
          <h2>What you&apos;re looking for</h2>
          <ul>
            <li><strong>Ghosting (trailing).</strong> A faded copy or smear behind the block, the same tone as the block. Pixels are too slow for this refresh rate, or overdrive is too low.</li>
            <li><strong>Inverse ghosting (overshoot, coronas).</strong> A halo behind the block that is brighter or darker than everything around it, sometimes tinted. Overdrive is too high. The mid-grey scene shows it best.</li>
            <li><strong>Black smearing.</strong> In the dark scene, long dark trails behind black objects, or dark grey blocks whose leading edge fades away. This is typical of VA panels.</li>
            <li><strong>Blur with no trail.</strong> Edges that look soft but clean are sample-and-hold blur from your eyes tracking a frame that stands still. That is how most displays work, not a fault.</li>
            <li><strong>Hitches.</strong> A jump in the motion with the late-frame counter rising means the computer missed a frame.</li>
          </ul>
          <h2>What a pass looks like</h2>
          <p>
            No monitor is perfect at every speed. A good result is a block with a clean trailing edge and a thin bar that
            stays a thin bar, at the speeds that match what you play. A short, faint trail at 16 px per frame or more is
            ordinary on LCDs. A halo, or a trail several block-widths long, is worth fixing.
          </p>
          <h2>Tuning overdrive</h2>
          <p>
            Open the monitor&apos;s menu and find the response time or overdrive setting. Watch the mid-grey scene and step
            through the options. Trails shrink as you go up; at some point a halo appears. Use the setting just below that.
            If you use variable refresh (G-Sync or FreeSync), check at a lower refresh rate too, since overdrive tuned for
            the maximum often overshoots when the frame rate drops.
          </p>
          <h2>What a browser test can&apos;t tell you</h2>
          <p>
            This page can&apos;t measure response time, and it won&apos;t give you a number in milliseconds. It also
            can&apos;t see what you see: your judgement of a trail depends on how well your eyes track. For a record you can
            compare, reviewers use a{" "}<strong>pursuit camera</strong>: a camera that slides along a rail at the same speed as the
            moving object, so the photo captures the blur a tracking eye would see. A still photo from a fixed camera with a
            fast shutter shows pixel transitions but not perceived blur.
          </p>
          <p>
            The speed in pixels per second is the speed per frame multiplied by the refresh rate this page measured, in
            physical device pixels.
          </p>
          <h2>What to do next</h2>
          <p>
            If no overdrive setting gives a clean result at your refresh rate, that is the panel&apos;s limit. On a new
            monitor that is a reason to return it while you can; it isn&apos;t normally a warranty defect. While you&apos;re
            testing, the full{" "}<Link href="/screen-test/">screen test</Link>{" "}covers the static checks.
          </p>
        </>
      }
    >
      <GhostingTest />
    </ToolPage>
  );
}
