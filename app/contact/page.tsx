import SimplePage from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Questions, bug reports or corrections for InspectMyPC? Email us. Include your browser and the page you were on and we'll take a look.",
  path: "/contact/",
});

export default function Page() {
  return (
    <SimplePage title="Contact" path="/contact/">
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We&apos;re a small team, so replies can take a
        few days.
      </p>
      <h2>Reporting a problem</h2>
      <p>It helps a lot if you include:</p>
      <ul>
        <li>the page address where something went wrong,</li>
        <li>your browser and operating system (the <a href="/browser-checker/">browser checker</a> shows both),</li>
        <li>what you expected to see and what you saw instead.</li>
      </ul>
      <p>
        For a wrong GPU spec or game requirement, a link to the manufacturer&apos;s or publisher&apos;s page with the
        correct figure lets us fix it quickly.
      </p>
      <p>Please don&apos;t send passwords, product keys or other sensitive information.</p>
    </SimplePage>
  );
}
