import Link from "@/components/Link";
import SimplePage from "@/components/SimplePage";
import { CONSOLES } from "@/lib/consoleData";
import { CPUS } from "@/lib/cpuData";
import { GAMES, GPUS } from "@/lib/gpuData";
import { pageMeta } from "@/lib/seo";
import { TOOLS } from "@/lib/site";

export const metadata = pageMeta({
  title: "About InspectMyPC: What It Does and How",
  description: "InspectMyPC shows what is in your PC and tests it in the browser, without a download. What the site offers, where its data comes from and who pays for it.",
  path: "/about/",
});

export default function Page() {
  return (
    <SimplePage title="About InspectMyPC" path="/about/">
      <p>
        InspectMyPC answers one question: what is in this computer, and is it good enough? You open a page and it tells
        you. There is nothing to install and no account to make.
      </p>

      <h2>What you can do here</h2>
      <ul>
        <li><strong>See your specs.</strong> <Link href="/check-my-pc/">Check My PC</Link> reads what your browser can see: graphics card, processor threads, screen, memory and system.</li>
        <li><strong>Test your hardware.</strong> There are {TOOLS.length} free tools, from <Link href="/benchmarks/">benchmarks</Link> to tests for the screen, keyboard, mouse, controller, webcam and microphone.</li>
        <li><strong>Check a game.</strong> For {GAMES.length} games you can see <Link href="/can-my-gpu-run/">whether your graphics card can run them</Link>, going by the publisher&apos;s requirements on Steam.</li>
        <li><strong>Look up and compare chips.</strong> We list {CPUS.length} <Link href="/cpu/">processors</Link>, {GPUS.length} <Link href="/gpu/">graphics cards</Link> and {CONSOLES.length} <Link href="/consoles/">consoles</Link>. You can <Link href="/compare/">compare two chips side by side</Link>.</li>
        <li><strong>Read a guide.</strong> Our <Link href="/blog/">guides</Link> explain how to find a part in your PC, fix a common problem or decide what to upgrade.</li>
      </ul>

      <h2>What happens to your data</h2>
      <p>
        The tools run in your browser tab, and your readings stay there. We have no server that receives them. The speed
        and ping tests are the exception: they have to send data to Cloudflare to measure your connection. The{" "}
        <Link href="/privacy/">privacy policy</Link>{" "}has the details, including the cookies used for visitor counts and ads.
      </p>

      <h2>What a browser can&apos;t see</h2>
      <p>
        Browsers hide or round some values on purpose. They never give the name of your processor, and they report at most
        8 GB of memory even if you have more. When a value is hidden, we say so and show you where Windows, macOS or Linux
        lists the exact one.
      </p>

      <h2>Where the data comes from</h2>
      <ul>
        <li><strong>Processors and graphics cards:</strong> Wikipedia&apos;s specification tables.</li>
        <li><strong>Game requirements:</strong> each game&apos;s page on Steam, with a link and the date we read it.</li>
        <li><strong>Rendering scores:</strong> results that Blender users sent to Blender Open Data.</li>
        <li><strong>Consoles:</strong> the makers&apos; own pages first, then Wikipedia for what they don&apos;t publish.</li>
      </ul>
      <p>
        If a source has no value, we write &quot;Not listed&quot;. How we check the data, estimate gaming speed and use AI is
        in our{" "}<Link href="/editorial-policy/">editorial policy</Link>.
      </p>

      <h2>Who writes the guides</h2>
      <p>
        The InspectMyPC team writes and checks the guides, with help from AI. The{" "}
        <Link href="/editorial-policy/#ai">editorial policy</Link>{" "}says what we use AI for.
      </p>

      <h2>Who pays for the site</h2>
      <p>
        Ads from Google pay for it, and everything on the site is free to use. Ads don&apos;t change a result: every chip
        goes through the same calculation, whoever makes it.
      </p>

      <h2>Mistakes and questions</h2>
      <p>
        Did you find a wrong number, or does a tool not work on your PC? <Link href="/contact/">Tell us</Link>. That page
        lists what helps us find the problem.
      </p>
    </SimplePage>
  );
}
