import { SCHEDULE, type ScheduledGuide } from "./_schedule.generated";

export interface Env {
  /** Pages static assets. */
  ASSETS: Fetcher;
  /** Local testing only: pretend it is this ISO time (wrangler pages dev --binding SCHEDULE_NOW=...). */
  SCHEDULE_NOW?: string;
}

export const SITE = "https://inspectmypc.com";

/** The one clock every decision uses. */
export function clock(env: Env): number {
  const t = env.SCHEDULE_NOW ? Date.parse(env.SCHEDULE_NOW) : NaN;
  return Number.isNaN(t) ? Date.now() : t;
}

const TIMES = new Map<string, number>(SCHEDULE.map((g) => [g.slug, Date.parse(g.publishAt)]));

/** True when a guide with this slug exists and its publishAt is after `now`. Unknown slugs are not guides. */
export function isScheduled(slug: string, now: number): boolean {
  const t = TIMES.get(slug);
  return t !== undefined && t > now;
}

export function released(now: number): ScheduledGuide[] {
  return SCHEDULE.filter((g) => Date.parse(g.publishAt) <= now);
}
