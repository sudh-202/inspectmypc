import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { getPosts } from "@/lib/blog";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Guides — Check Your PC, GPU, RAM, Display and More",
  description: "Practical guides to checking your PC: find your GPU, CPU, RAM and VRAM, test Windows 11 compatibility, battery health, webcam, mic, refresh rate and dead pixels.",
  path: "/blog/",
});

export default function Page() {
  const posts = getPosts();
  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/blog/" }])]} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">Guides</span></nav>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Guides</h1>
      <p className="mt-3 text-lg text-muted">Step-by-step help for finding out what&apos;s inside your computer and checking that it works properly.</p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {posts.map((p) => (
          <li key={p.slug} className="py-6">
            <Link href={`/blog/${p.slug}/`} className="group block">
              <h2 className="text-xl font-semibold group-hover:text-accent">{p.title}</h2>
              <p className="mt-1.5 text-muted">{p.description}</p>
              <p className="mt-2 text-xs text-muted">{Math.max(1, Math.round(p.words / 230))} min read</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
