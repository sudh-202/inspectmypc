// GET /feed/latest-guides.json?limit=6  -> newest RELEASED guides first. Used by the scheduler Worker and
// anything else that wants to show or ping the latest guides. Unreleased guides are never listed.
import { SITE, clock, released, type Env } from "../_shared";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, OPTIONS" };

export const onRequestOptions: PagesFunction<Env> = () => new Response(null, { status: 204, headers: CORS });

export const onRequestGet: PagesFunction<Env> = ({ request, env }) => {
  const asked = Number(new URL(request.url).searchParams.get("limit") ?? 6);
  const limit = Math.min(20, Math.max(1, Number.isFinite(asked) ? Math.floor(asked) : 6));
  const items = released(clock(env))
    .sort((a, b) => (a.publishAt < b.publishAt ? 1 : a.publishAt > b.publishAt ? -1 : a.slug.localeCompare(b.slug)))
    .slice(0, limit)
    .map((g) => ({ title: g.title, url: SITE + g.path, description: g.description, image: g.image, publishedAt: g.publishAt }));
  return Response.json({ items }, { headers: { ...CORS, "Cache-Control": "public, max-age=300" } });
};
