import Link from "@/components/Link";
import JsonLd from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export default function SimplePage({ title, path, children, updated }: { title: string; path: string; children: React.ReactNode; updated?: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: title, path }])]} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">{title}</span></nav>
      <h1 className="text-4xl leading-[1.02] sm:text-5xl">{title}</h1>
      {updated && <p className="mt-2 text-sm text-muted">Last updated {updated}</p>}
      <div className="prose-site mt-8">{children}</div>
    </div>
  );
}
