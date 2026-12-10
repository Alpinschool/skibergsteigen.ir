import {
  defaultLocale,
  type Locale,
  localePath as localLocalePath,
} from "./locales";

/** Suite domains — keep separate from UI strings. */
export const suiteSites = {
  mother: {
    id: "mother",
    origin: "https://climbingschool.ir",
    routes: [
      "home",
      "about",
      "courses",
      "programs",
      "reports",
      "instructors",
      "news",
      "library",
      "contact",
    ] as const,
  },
  alpine: {
    id: "alpine",
    origin: "https://logbook.rocks",
    routes: [
      "home",
      "about",
      "disciplines",
      "courses",
      "programs",
      "reports",
      "news",
      "archive",
      "contact",
      "account",
    ] as const,
  },
  sport: {
    id: "sport",
    origin: "https://sportclimbing.ir",
    routes: [
      "home",
      "about",
      "disciplines",
      "courses",
      "programs",
      "reports",
      "news",
      "contact",
    ] as const,
  },
  ski: {
    id: "ski",
    origin: "https://skibergsteigen.ir",
    routes: [
      "home",
      "about",
      "disciplines",
      "courses",
      "programs",
      "reports",
      "news",
      "contact",
    ] as const,
  },
} as const;

export type SuiteSiteId = keyof typeof suiteSites;
export type MotherRoute = (typeof suiteSites.mother.routes)[number];
export type AlpineRoute = (typeof suiteSites.alpine.routes)[number];
export type SportRoute = (typeof suiteSites.sport.routes)[number];

function prefixedPath(locale: Locale, segment: string): string {
  if (!segment) {
    return locale === defaultLocale ? "/" : `/${locale}/`;
  }
  return locale === defaultLocale
    ? `/${segment}/`
    : `/${locale}/${segment}/`;
}

/** Deep link to another suite site; falls back to that site's language home if route missing. */
export function suiteUrl(
  site: SuiteSiteId,
  locale: Locale,
  route: string = "home",
): string {
  const config = suiteSites[site];
  const allowed = config.routes as readonly string[];
  const segment = allowed.includes(route) && route !== "home" ? route : "";
  return new URL(prefixedPath(locale, segment), config.origin).toString();
}

export function motherUrl(locale: Locale, route: MotherRoute = "home"): string {
  return suiteUrl("mother", locale, route);
}

export function alpineUrl(locale: Locale, route: AlpineRoute = "home"): string {
  return suiteUrl("alpine", locale, route);
}

export function sportUrl(locale: Locale, route: SportRoute = "home"): string {
  return suiteUrl("sport", locale, route);
}

/** Local helper re-export for pages that already import suite helpers together. */
export { localLocalePath as selfLocalePath };
