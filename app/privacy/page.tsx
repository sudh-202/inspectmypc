import SimplePage from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How InspectMyPC handles data: device readings stay in your browser, camera and mic never leave your device, Google Analytics counts visits, Google AdSense shows ads, and the speed test uses Cloudflare.",
  path: "/privacy/",
});

export default function Page() {
  return (
    <SimplePage title="Privacy policy" path="/privacy/" updated="December 27, 2026">
      <p>This policy explains what happens to your data when you use inspectmypc.com. The short version: device readings stay on your device; we use Google Analytics to count visits.</p>
      <h2>Device readings</h2>
      <p>
        The tools read information your browser makes available to every website, such as your operating system, screen
        size, graphics card name and CPU thread count. This happens in your browser tab. We don&apos;t upload these
        readings to our servers or store them. If you press Copy report, the text goes to your clipboard only.
      </p>
      <h2>Camera, microphone and controllers</h2>
      <p>
        The webcam and mic tests only start after you allow access in your browser. Video and audio are processed in
        the page and are never uploaded or recorded by us. Snapshots and recordings exist only in your browser until you
        save or discard them. Gamepad, keyboard and mouse tests read input events locally.
      </p>
      <h2>Speed test</h2>
      <p>
        When you press Start on the internet speed test, your browser downloads and uploads test data to Cloudflare&apos;s
        speed-test service (speed.cloudflare.com). Like any web request, this shares your IP address with Cloudflare,
        under{" "}<a href="https://www.cloudflare.com/privacypolicy/">Cloudflare&apos;s privacy policy</a>. We don&apos;t
        receive or store your results.
      </p>
      <h2>Game pictures</h2>
      <p>
        Cover art and banners on the game pages load from Steam&apos;s picture servers, so Steam receives your IP address
        and browser type when such a picture loads. We don&apos;t send Steam your readings or which page you are on.
      </p>
      <h2>Analytics</h2>
      <p>
        We use Google Analytics 4 to understand how many people visit and which pages are useful. Google Analytics sets
        cookies and collects information such as pages viewed, approximate location, device type and how you arrived
        at the site. It does not receive the readings from our tools. Google&apos;s use of this data is described in{" "}
        <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites that use its services</a>.
        In the European Economic Area, the United Kingdom and Switzerland it sets no cookies unless you agree in the
        consent message; until then it only receives a cookieless signal that a page was viewed.
        You can block analytics with a browser extension or opt out with Google&apos;s{" "}
        <a href="https://tools.google.com/dlpage/gaoptout">opt-out add-on</a>.
      </p>
      <h2>Advertising</h2>
      <p>
        We show ads served by Google AdSense. Google and its advertising partners may use cookies and similar
        technologies to show ads based on your visits to this and other sites, to limit how often you see an ad, and
        to measure how ads perform. Third-party vendors, including Google, may therefore store and read cookies in your
        browser. The readings from our tools are never shared with advertisers. You can learn how Google uses data from
        sites that use its services at{" "}
        <a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a>,
        and turn off personalised ads in Google&apos;s{" "}
        <a href="https://adssettings.google.com/">Ads Settings</a> or at{" "}
        <a href="https://www.aboutads.info/choices/">aboutads.info</a>.
      </p>
      <p>
        If you visit from the European Economic Area, the United Kingdom or Switzerland, Google shows its own consent
        message (served by the AdSense tag, not by us) before it uses cookies for ads, on the pages that can carry ads. You can accept, decline or
        manage your choices there. To change your choice later, clear this site&apos;s cookies and site data in your
        browser and Google will show the message again, or manage personalised ads in Google&apos;s{" "}
        <a href="https://adssettings.google.com/">Ads Settings</a>. More on how Google handles ads and your data:{" "}
        <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>.
      </p>
      <h2>Hosting</h2>
      <p>
        The site is served through Cloudflare, which processes standard request information (IP address, browser,
        requested page) to deliver and protect the site.
      </p>
      <h2>Local storage</h2>
      <p>
        The performance test keeps your last ten results in your browser&apos;s local storage so you can compare runs.
        You can clear them with the Clear button or by clearing site data in your browser. If you pick a graphics card
        on a game page, that choice (card, RAM, laptop or not) is kept the same way until you press Forget it. Neither
        is sent to us.
      </p>
      <p>
        After a few page views the site may ask whether to show what&apos;s popular in your country first. It reads the
        country from your connection to Cloudflare, which serves this site. Your answer, the country you chose and, until
        you answer, a count of your page views stay in this browser and are not sent to us.
      </p>
      <h2>Children</h2>
      <p>The site isn&apos;t directed at children under 13 and we don&apos;t knowingly collect their personal information.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </SimplePage>
  );
}
