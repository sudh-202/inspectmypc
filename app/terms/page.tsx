import SimplePage from "@/components/SimplePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "InspectMyPC terms of service: free to use, provided as is, results are estimates based on what your browser exposes.",
  path: "/terms/",
});

export default function Page() {
  return (
    <SimplePage title="Terms of service" path="/terms/" updated="December 5, 2026">
      <p>By using inspectmypc.com you agree to these terms.</p>
      <h2>Free to use</h2>
      <p>The tools and content are free for personal and commercial use. Please don&apos;t use automated scripts to load pages at high volume or attempt to disrupt the site.</p>
      <h2>Results are estimates</h2>
      <p>
        Readings depend on what your browser chooses to report, and browsers deliberately round, cap or hide some values.
        Benchmark results vary with background activity, power settings and browser versions. GPU specifications and
        game requirements are compiled from third-party sources and may contain errors or change. Don&apos;t rely on the
        site as the only basis for purchases, repairs, warranty claims or upgrades; confirm with the manufacturer.
      </p>
      <h2>No warranty</h2>
      <p>The site is provided &quot;as is&quot; without warranties of any kind. To the extent allowed by law, we aren&apos;t liable for any loss arising from use of the site or reliance on its results.</p>
      <h2>Your equipment</h2>
      <p>Some tools put load on your hardware (the performance test) or display full-screen colors (the dead pixel test). Use them at your own discretion. If you are sensitive to flashing or rapidly changing colors, use the dead pixel test with care.</p>
      <h2>Third-party content</h2>
      <p>GPU data is derived from Wikipedia under CC BY-SA 4.0. Game names and requirements belong to their respective publishers and are shown for reference with links to the source.</p>
      <h2>Changes</h2>
      <p>We may update these terms; the date above shows the latest version.</p>
    </SimplePage>
  );
}
