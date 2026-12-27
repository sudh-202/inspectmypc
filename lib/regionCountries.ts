import popular from "@/data/popular-by-country.json";

/** Countries for the control in PopularGames, by name. For server components: the lists themselves load on demand. */
export const REGION_COUNTRIES = Object.entries(popular.countries)
  .map(([code, c]) => ({ code, name: c.name }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
