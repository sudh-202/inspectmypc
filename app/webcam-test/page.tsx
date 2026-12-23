import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { WebcamTest } from "@/components/tools/MediaTools";
import { pageMeta } from "@/lib/seo";

const PATH = "/webcam-test/";
const DESC = "Free online webcam test: check your camera works, see its real resolution and frame rate, switch cameras and save a snapshot. Video never leaves your device.";
export const metadata = pageMeta({ title: "Webcam Test — Check Your Camera Online (Resolution & FPS)", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test my webcam online?", a: "Press Start camera and allow access when the browser asks. If you see yourself, the camera works. The panel on the right shows the resolution it's streaming at and the measured frame rate." },
  { q: "Is this webcam test private?", a: "Yes. The video is shown only in this tab and is never uploaded or recorded by us. Snapshots are created in your browser and saved straight to your downloads. Stop the camera or close the tab and the camera turns off." },
  { q: "Why is my webcam not working?", a: "The usual causes are a blocked permission in the browser (click the icon at the left of the address bar), the camera being turned off in Windows Settings > Privacy & security > Camera or macOS Privacy & Security, another app such as Teams or Zoom holding the camera, or a closed privacy shutter or function-key toggle." },
  { q: "Why does my 1080p webcam show 640×480?", a: "The camera may be connected through a slow USB port or hub, another app may have locked it at a lower mode, or the camera only supports high resolution at low frame rates. Try another USB port (directly on the PC) and close other camera apps." },
  { q: "What frame rate should my webcam have?", a: "30 fps looks smooth for calls. Some webcams offer 60 fps at 720p or 1080p. If the measured rate is far below 30, the room is probably too dark: many webcams lower their frame rate to get a brighter picture." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Webcam test"
      intro={<>Check your camera works before a call. See the live picture, the real resolution and frame rate it delivers, and switch between cameras. The video stays on your device.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/mic-test/", "/internet-speed-analysis/", "/screen-resolution/", "/browser-checker/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Resolution</h3>
          <p>
            We ask the browser for the highest mode available (up to 4K at 60 fps) and show what the camera actually
            delivers. Common results are 1280×720 (720p), 1920×1080 (1080p) and 3840×2160 (4K). Max resolution, where
            your browser reports it, is the camera&apos;s ceiling. If the streaming resolution is well below the max,
            the USB connection or another app is the usual limit.
          </p>
          <p>
            Bear in mind that video-call apps choose their own resolution based on your connection, so a 1080p camera
            often sends 720p or less in Zoom, Teams or Meet. This page shows what the camera can do locally.
          </p>
          <h3>Frame rate</h3>
          <p>
            The measured figure counts the frames that actually arrive each second. Webcams often slow down in dim light
            to expose each frame longer, so a 30 fps camera can drop to 15 fps in a dark room. If the picture is smooth
            in daylight and choppy at night, add light in front of you rather than buying a new camera.
          </p>
          <h3>Mirror</h3>
          <p>
            Mirroring flips your preview like a mirror, which feels natural. Other people on a call see the unflipped
            image, so text on a shirt or whiteboard looks backwards to you but correct to them.
          </p>
          <h2>Fixing a camera that won&apos;t start</h2>
          <ol>
            <li><strong>Browser permission:</strong> click the camera or lock icon at the left of the address bar and set Camera to Allow, then reload.</li>
            <li><strong>Windows:</strong> Settings &gt; Privacy &amp; security &gt; Camera. Turn on Camera access and Let apps access your camera, and make sure desktop apps (your browser) are allowed.</li>
            <li><strong>macOS:</strong> System Settings &gt; Privacy &amp; Security &gt; Camera, enable your browser, then quit and reopen it.</li>
            <li><strong>Another app:</strong> only one app can use most webcams at a time. Quit Teams, Zoom, OBS, the Camera app, and any other tabs using the camera.</li>
            <li><strong>Hardware:</strong> many laptops have a sliding shutter or a camera key (often F8 or F10 with a camera icon). For USB cameras try another port.</li>
          </ol>
          <p>Next, check your <Link href="/mic-test/">microphone</Link> and your <Link href="/internet-speed-analysis/">upload speed</Link>, which affects how good you look to others. Our full guide: <Link href="/blog/how-to-test-webcam-and-microphone/">how to test your webcam and microphone</Link>.</p>
        </>
      }
    >
      <WebcamTest />
    </ToolPage>
  );
}
