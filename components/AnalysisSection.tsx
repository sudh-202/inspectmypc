import { Fragment } from "react";
import Link from "@/components/Link";
import type { Analysis, Rich } from "@/lib/analysis";

function Para({ r }: { r: Rich }) {
  return (
    <p>
      {r.map((x, i) =>
        typeof x === "string" ? x : (
          <Link key={i} href={x.href}>
            {x.t}
          </Link>
        ),
      )}
    </p>
  );
}

/** Data-derived text blocks plus a visible FAQ (the same questions go into the page's FAQPage JSON-LD). `wide` sets short blocks two abreast. */
export default function AnalysisSection({ analysis, title, showFaq = true, wide = false }: { analysis: Analysis; title: string; showFaq?: boolean; wide?: boolean }) {
  if (!analysis.blocks.length && !analysis.faqs.length) return null;
  const block = (b: Analysis["blocks"][number]) => (
    <Fragment key={b.heading}>
      <h2>{b.heading}</h2>
      {b.paras.map((p, i) => (
        <Para key={i} r={p} />
      ))}
      {b.table && (
        <div className="table-wrap">
          <table>
            <thead><tr>{b.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{b.table.rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </Fragment>
  );
  if (wide) {
    return (
      <section aria-label={title} className="grid min-w-0 gap-4 lg:grid-cols-2">
        {analysis.blocks.map((b) => (
          <div key={b.heading} className={`prose-site min-w-0 rounded-xl border border-line bg-surface p-5 sm:p-7 [&>h2]:mt-0 ${b.table ? "lg:col-span-2" : ""}`}>{block(b)}</div>
        ))}
        {showFaq && analysis.faqs.length > 0 && (
          <div className="mt-10 min-w-0 lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl">Quick answers</h2>
            <dl className="mt-5 grid gap-x-12 gap-y-7 md:grid-cols-2">
              {analysis.faqs.map((f) => (
                <div key={f.q} className="border-t-[3px] border-signal pt-3"><dt className="font-display text-lg font-bold leading-snug">{f.q}</dt><dd className="mt-1.5 leading-relaxed text-muted">{f.a}</dd></div>
              ))}
            </dl>
          </div>
        )}
      </section>
    );
  }
  return (
    <section aria-label={title} className="prose-site min-w-0">
      {analysis.blocks.map(block)}
      {showFaq && analysis.faqs.length > 0 && (
        <Fragment>
          <h2>Quick answers</h2>
          {analysis.faqs.map((f) => (
            <Fragment key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </Fragment>
          ))}
        </Fragment>
      )}
    </section>
  );
}
