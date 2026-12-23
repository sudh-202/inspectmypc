import Link from "@/components/Link";
import { TOOLS } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <title>Page not found | InspectMyPC</title>
      <meta name="robots" content="noindex" />
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-2 text-[2rem] leading-[1.02]">Page not found</h1>
      <p className="mt-3 text-muted">That page doesn&apos;t exist. Try one of these instead:</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {TOOLS.slice(0, 10).map((t) => (
          <Link key={t.path} href={t.path} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm hover:border-accent">{t.name}</Link>
        ))}
      </div>
      <Link href="/" className="mt-8 inline-block text-accent underline">Go to the homepage</Link>
    </div>
  );
}
