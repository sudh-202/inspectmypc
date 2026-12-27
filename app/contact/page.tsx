import Link from "@/components/Link";
import SimplePage from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us and Report a Mistake",
  description: "Email InspectMyPC about a wrong spec, a tool that doesn't work or a privacy question. See what to include and how we handle corrections.",
  path: "/contact/",
});

export default function Page() {
  return (
    <SimplePage title="Contact" path="/contact/">
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. A reply can take a few days.
      </p>

      <h2>A number is wrong</h2>
      <p>Send us these three things:</p>
      <ul>
        <li>the address of the page,</li>
        <li>the value that is wrong, and what it should be,</li>
        <li>a link that shows the right value, such as the maker&apos;s product page or the game&apos;s Steam page.</li>
      </ul>
      <p>
        We compare it with the source. If you are right, we correct our data, and every page that uses that value changes
        with it. If our source is wrong too, we go by the maker or publisher. More about this is in our{" "}
        <Link href="/editorial-policy/#corrections">editorial policy</Link>.
      </p>

      <h2>A tool doesn&apos;t work</h2>
      <p>Your readings stay in your browser, so we can&apos;t look them up. Please tell us:</p>
      <ul>
        <li>which tool you used,</li>
        <li>your browser and system (the <Link href="/browser-checker/">browser checker</Link> shows both),</li>
        <li>your graphics card, if it is about graphics (see the <Link href="/gpu-detector/">GPU detector</Link>),</li>
        <li>what you expected, and what you saw. A screenshot helps.</li>
      </ul>

      <h2>Before you write</h2>
      <ul>
        <li><strong>The tool shows 8 GB of memory but I have more.</strong> Older browser versions and Android stop counting at 8 GB, so update Chrome or Edge. See <Link href="/ram-checker/">RAM checker</Link>.</li>
        <li><strong>It shows the wrong graphics card.</strong> Many laptops have two, and the browser often uses the slower one. The <Link href="/gpu-detector/">GPU detector</Link> explains how to change that.</li>
        <li><strong>My processor isn&apos;t named.</strong> No browser gives that name. <Link href="/blog/what-cpu-do-i-have/">This guide</Link> shows where to find it.</li>
        <li><strong>A game is missing.</strong> We only list games whose Steam page names a graphics card we have data for. You can still suggest one.</li>
      </ul>

      <h2>Privacy</h2>
      <p>
        Questions about your data go to the same address. The <Link href="/privacy/">privacy policy</Link>{" "}
        explains what is
        stored and how to change your choice about ads. Please don&apos;t send passwords, product keys or other private
        information.
      </p>
    </SimplePage>
  );
}
