import Link from "@/components/Link";
import { SharedReportView } from "@/components/tools/ShareReport";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shared Device Report",
  description: "View a device report that someone shared from InspectMyPC. The report is stored inside the link itself and is never uploaded.",
  path: "/report/",
  noindex: true,
});

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-12">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted print:hidden"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">Shared report</span></nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">Shared device report</h1>
      <p className="mt-3 text-lg text-muted">Someone sent you the specs their browser reported. Here&apos;s what was in the link.</p>
      <div className="mt-8"><SharedReportView /></div>
    </div>
  );
}
