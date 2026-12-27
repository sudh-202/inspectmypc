import Link from "@/components/Link";
import ToolPage from "@/components/ToolPage";
import { SensorTest } from "@/components/tools/misc/SensorTest";
import { pageMeta } from "@/lib/seo";

const PATH = "/sensor-test/";
const DESC = "Test your phone or tablet's accelerometer, gyroscope, tilt, magnetometer and light sensor online, plus touch points and vibration. Works on iPhone and Android.";
export const metadata = pageMeta({ title: "Device Sensor Test: Accelerometer, Gyroscope, Tilt", description: DESC, path: PATH });

const FAQS = [
  { q: "How do I test the accelerometer and gyroscope on my phone?", a: "Open this page on the phone, tap the start button, allow motion access if asked, then tilt and shake the device. The tilt dial and the acceleration and rotation numbers should change straight away." },
  { q: "Why does it say no motion data on my computer?", a: "Most desktops and many laptops have no motion sensors, so the browser has nothing to report. That is expected and doesn't mean anything is broken." },
  { q: "Why does my iPhone ask for permission?", a: "Safari on iOS requires an explicit tap and an Allow choice before a page can read motion and orientation data. The page must also be served over https." },
  { q: "Why are the Generic Sensor buttons missing or failing?", a: "The Generic Sensor API is available only in some Chromium-based browsers, and the light sensor is often disabled. If the API is present but the device has no sensor, you will see a not readable error." },
  { q: "Does the vibration test work on iPhone?", a: "No. Safari on iPhone and iPad doesn't support the Vibration API, so the button is disabled there. Android phones in Chrome usually support it." },
  { q: "Is my sensor data recorded or sent anywhere?", a: "No. Readings are shown on screen and discarded. The page has no server component and stops all sensor listeners when you leave it." },
];

export default function Page() {
  return (
    <ToolPage
      path={PATH}
      h1="Device sensor test"
      intro={<>Check whether your phone, tablet or laptop reports motion, orientation, magnetic and light readings, and see the live values. On a desktop with no sensors, this page says so plainly.</>}
      schemaDescription={DESC}
      faqs={FAQS}
      related={["/touch-screen-test/", "/battery-checker/", "/screen-resolution/", "/browser-checker/", "/check-my-pc-specs/"]}
      guide={
        <>
          <h2>How to read your results</h2>
          <h3>Motion and orientation</h3>
          <p>
            These are the widely supported browser events. <strong>Orientation</strong>{" "}gives three angles: alpha is the
            turn around the vertical axis, beta is front-to-back tilt (−180° to 180°) and gamma is left-to-right tilt
            (−90° to 90°). Lay the device flat and beta and gamma should sit near zero, which puts the dot in the
            middle of the dial. Alpha is only a true compass bearing when{" "}<em>Absolute</em>{" "}says Yes. Otherwise it is
            relative to wherever the device started.
          </p>
          <p>
            <strong>Acceleration</strong>{" "}is in metres per second squared. The reading that includes gravity should
            show about 9.8 on one axis when the device is still. The reading without gravity sits near zero until you
            move it.{" "}<strong>Rotation rate</strong>{" "}is in degrees per second and should be close to zero when the
            device is resting.
          </p>
          <h3>Generic Sensor API</h3>
          <p>
            This newer API gives direct access to the accelerometer, gyroscope, magnetometer and light sensor. It is
            limited to some Chromium-based browsers. A sensor that is listed but returns a &quot;not readable&quot;
            error usually means the hardware isn&apos;t there. A &quot;not allowed&quot; error means permission was
            refused or blocked.
          </p>
          <h3>What a desktop shows</h3>
          <p>
            Desktops and most laptops don&apos;t have these sensors. You will see &quot;No motion data arrived&quot; and
            that is the correct answer. Some two-in-one laptops and tablets running Windows do report orientation, so
            try those by rotating the screen.
          </p>
          <h3>Touch and vibration</h3>
          <p>
            <code>maxTouchPoints</code>{" "}is the number of simultaneous touches the browser says the screen supports. For
            a hands-on check of the screen itself, use the{" "}<Link href="/touch-screen-test/">touch screen test</Link>. The
            vibration button asks the browser to buzz for a moment. A page can&apos;t tell whether the motor actually
            ran, so you have to feel it.
          </p>
          <h2>If your sensors don&apos;t respond</h2>
          <ul>
            <li>Use the https address and tap the button yourself. Sensor access is blocked without a user gesture.</li>
            <li>Reload and allow motion access when asked. On iOS, close and reopen the tab if you declined once.</li>
            <li>Turn off battery saver and check that screen rotation isn&apos;t locked.</li>
            <li>Try another browser. Sensor support differs between Chrome, Safari and Firefox.</li>
            <li>If every browser shows nothing, the sensor itself may be faulty or disabled by the system.</li>
          </ul>
        </>
      }
    >
      <SensorTest />
    </ToolPage>
  );
}
