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

/** Data-derived text blocks plus a visible FAQ (the same questions go into the page's FAQPage JSON-LD). */
export default function AnalysisSection({ analysis, title, showFaq = true }: { analysis: Analysis; title: string; showFaq?: boolean }) {
  if (!analysis.blocks.length && !analysis.faqs.length) return null;
  return (
    <section aria-label={title} className="prose-site min-w-0">
      {analysis.blocks.map((b) => (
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
      ))}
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
