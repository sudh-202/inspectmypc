import Link from "@/components/Link";
import SimplePage from "@/components/SimplePage";
import { CPU_SOURCE, MIN_BLENDER_RUNS, fmtIsoDate } from "@/lib/cpuData";
import { pageMeta } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Editorial Policy: Sources, Checks and AI",
  description: "How InspectMyPC gathers and checks its data, estimates gaming speed, corrects mistakes, uses AI for guides and pictures, and keeps ads apart from results.",
  path: "/editorial-policy/",
});

export default function Page() {
  return (
    <SimplePage title="Editorial policy" path="/editorial-policy/">
      <p>This page explains where our numbers and texts come from, what we do to keep them right, and what they can&apos;t tell you.</p>

      <h2 id="sources">Our sources</h2>
      <ul>
        <li><strong>Processor specs</strong> come from Wikipedia&apos;s processor tables, read on {fmtIsoDate(CPU_SOURCE.fetched)}. Each page links to its table.</li>
        <li><strong>Graphics card specs</strong> come from Wikipedia&apos;s tables too, mostly through an open dataset called gpu-info-api.</li>
        <li><strong>Game requirements</strong> are the publisher&apos;s own, read from the game&apos;s page on Steam. Each game page shows the link and the date.</li>
        <li><strong>Console specs</strong> come from Sony, Microsoft, Nintendo, Valve and other official pages. Wikipedia fills what they don&apos;t publish.</li>
        <li><strong>Rendering scores</strong> come from <a href="https://opendata.blender.org/">Blender Open Data</a>, where Blender users send in their results.</li>
        <li><strong>Guides</strong> link to the pages they rely on. Most end with a list of sources.</li>
      </ul>

      <h2 id="numbers">How we work out the numbers</h2>
      <h3>Can my graphics card run it?</h3>
      <p>
        We compare your card with the card of the same brand that the publisher lists. Your card needs to be at least as
        fast and have as much video memory. If a game needs ray tracing hardware, cards without it don&apos;t pass.
      </p>
      <h3>Speed in games</h3>
      <p>
        The speed we give a graphics card is an estimate. For cards that Tom&apos;s Hardware has tested, it follows their
        published 1080p results. For other cards, we work it out from the specs and from tested cards of the same design.
        For some very old cards there is no such test, so we use a cautious guess. When two cards are within 4% of each
        other, we call them equally fast. We don&apos;t show frame rates for games, because we have not measured any.
      </p>
      <h3>Rendering scores</h3>
      <p>
        We take the middle value of all results for a chip on one version of Blender, and show how many results there are.
        With fewer than {MIN_BLENDER_RUNS}, we leave the score out. It tells you about 3D rendering, not about games.
      </p>
      <h3>Benchmarks in your browser</h3>
      <p>Those scores are measured on your own device. A browser is slower than a normal program, so don&apos;t compare them with scores from other benchmarks.</p>

      <h2 id="checks">How we check</h2>
      <ul>
        <li>Scripts read the tables, so nobody retypes thousands of numbers by hand.</li>
        <li>A value the source doesn&apos;t give stays empty. We don&apos;t guess a spec.</li>
        <li>Before each update of the site, a program tests every game against every card in our data. It stops the update if, for example, a card passes the recommended level but fails the minimum.</li>
        <li>Sources can be wrong or out of date, and so can we. Before you buy, check the maker&apos;s or publisher&apos;s own page.</li>
      </ul>

      <h2 id="ai">How we use AI</h2>
      <p>
        <strong>Texts:</strong>{" "}guides are written and checked by the InspectMyPC team with AI help. AI can make mistakes, so
        guides name their sources and you can check them. The specs, requirements and scores in our tables are not written by AI.
        They are copied from the sources above.
      </p>
      <p>
        <strong>Pictures:</strong>{" "}some pictures, such as the open PC on the home page, were made with Google&apos;s Gemini.
        They show an idea and never a real product. The other pictures are photos with a free licence, official game art,
        and screenshots of our own tools.
      </p>

      <h2 id="corrections">How we correct mistakes</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}with the page and, if you can, a link to the right
        value. We compare it with the source. If we are wrong, we correct the data itself, so every page that uses it is
        corrected too. The{" "}<Link href="/contact/">contact page</Link>{" "}lists what to send.
      </p>

      <h2 id="ads">Ads</h2>
      <p>
        Ads from Google AdSense pay for the site. Google chooses which ads you see. Advertisers don&apos;t choose our
        subjects, and a brand can&apos;t pay for a better result: all chips go through the same calculation. Ads are marked
        as ads. Pages that show little more than a table of data carry none.
      </p>

      <h2 id="author">Who writes this</h2>
      <p>The InspectMyPC team writes and checks the guides, and its name is on each one. More about the site is on the <Link href="/about/">about page</Link>.</p>
    </SimplePage>
  );
}
