// Link to a service's page for one city, when that city page is registered;
// otherwise fall back to the service hub. Server-side only (reads the route registry).
// Uses the lightweight location index instead of getDynamicLocationComponent so
// pages like the home page do not pull in every landing-page chunk.
import { locationPages } from "@/data/services/locationPages";

const cityPages = new Set(
  locationPages.map(({ slug, location }) => `${slug}/${location}`)
);

export function cityServiceHref(slug: string, citySlug?: string): string {
  return citySlug && cityPages.has(`${slug}/${citySlug}`) ? `/service/${slug}/${citySlug}` : `/service/${slug}`;
}
