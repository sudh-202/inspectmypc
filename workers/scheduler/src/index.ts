/**
 * inspectmypc-scheduler: runs at the top of every hour.
 *
 * 1. Reads the released guides from https://inspectmypc.com/feed/latest-guides.json (the Pages Function
 *    only ever lists guides whose publishAt has passed).
 * 2. Keeps the ones published within the last 70 minutes (an hour plus slack for a late cron).
 * 3. Submits them, plus /blog/ and /sitemap.xml, to IndexNow.
 * 4. If the secret GOOGLE_SERVICE_ACCOUNT_JSON is set, also notifies the Google Indexing API for each new
 *    guide. Without the secret that step is skipped silently.
 */
import { INDEXNOW_KEY, INDEXNOW_KEY_LOCATION } from "../../../lib/indexnow";

interface Env { GOOGLE_SERVICE_ACCOUNT_JSON?: string }
interface Item { title: string; url: string; publishedAt: string }

const HOST = "inspectmypc.com";
const FEED = `https://${HOST}/feed/latest-guides.json?limit=20`;
const WINDOW_MS = 70 * 60 * 1000;

export async function recentGuides(now: number): Promise<Item[]> {
  const res = await fetch(FEED, { headers: { "User-Agent": "inspectmypc-scheduler" } });
  if (!res.ok) throw new Error(`feed HTTP ${res.status}`);
  const { items } = (await res.json()) as { items: Item[] };
  return items.filter((i) => {
    const t = Date.parse(i.publishedAt);
    return t <= now && now - t <= WINDOW_MS;
  });
}

async function pingIndexNow(urls: string[]) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: INDEXNOW_KEY_LOCATION, urlList: urls }),
  });
  console.log(`indexnow: HTTP ${res.status} for ${urls.length} URL(s)`);
}

const b64url = (b: ArrayBuffer | string) =>
  btoa(typeof b === "string" ? b : String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/** Minimal service-account JWT flow for the Google Indexing API. */
async function pingGoogle(json: string, urls: string[]) {
  const sa = JSON.parse(json) as { client_email: string; private_key: string };
  const pem = sa.private_key.replace(/-----[A-Z ]+-----/g, "").replace(/\s+/g, "");
  const key = await crypto.subtle.importKey("pkcs8", Uint8Array.from(atob(pem), (c) => c.charCodeAt(0)), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const iat = Math.floor(Date.now() / 1000);
  const claims = b64url(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/indexing", aud: "https://oauth2.googleapis.com/token", iat, exp: iat + 3600 }));
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const sig = b64url(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${head}.${claims}`)));
  const tok = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${claims}.${sig}` }),
  });
  if (!tok.ok) return console.log(`google: token HTTP ${tok.status}`);
  const { access_token } = (await tok.json()) as { access_token: string };
  for (const url of urls) {
    const r = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${access_token}` },
      body: JSON.stringify({ url, type: "URL_UPDATED" }),
    });
    console.log(`google: ${url} HTTP ${r.status}`);
  }
}

export async function run(env: Env, now = Date.now()) {
  const fresh = await recentGuides(now);
  if (!fresh.length) return console.log("no guides published in the last 70 minutes");
  console.log(`new guides: ${fresh.map((i) => i.url).join(", ")}`);
  const urls = [...new Set([...fresh.map((i) => i.url), `https://${HOST}/blog/`, `https://${HOST}/sitemap.xml`])];
  await pingIndexNow(urls).catch((e) => console.log(`indexnow failed: ${e}`));
  if (env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    await pingGoogle(env.GOOGLE_SERVICE_ACCOUNT_JSON, fresh.map((i) => i.url)).catch((e) => console.log(`google failed: ${e}`));
  }
}

export default {
  async scheduled(event: { scheduledTime: number }, env: Env, ctx: { waitUntil(p: Promise<unknown>): void }) {
    ctx.waitUntil(run(env, event.scheduledTime));
  },
  async fetch() {
    return new Response("inspectmypc-scheduler: cron only", { status: 404 });
  },
};
