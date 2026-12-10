import { describe, expect, it } from "vitest";
import { locales } from "../packages/tcs-shared/locales";
import { getMessages } from "../packages/tcs-shared/i18n";
import {
  alpineUrl,
  motherUrl,
  sportUrl,
  suiteSites,
  suiteUrl,
} from "../packages/tcs-shared/suite";

/** Cross-site targets this site emits — must exist on destination route lists. */
const emittedLinks = [
  { site: "mother" as const, route: "home" },
  { site: "mother" as const, route: "about" },
  { site: "mother" as const, route: "library" },
  { site: "mother" as const, route: "programs" },
  { site: "mother" as const, route: "courses" },
  { site: "mother" as const, route: "contact" },
  { site: "alpine" as const, route: "home" },
  { site: "alpine" as const, route: "disciplines" },
  { site: "sport" as const, route: "home" },
];

describe("suite config", () => {
  it("keeps domains separate from UI catalogs", () => {
    expect(suiteSites.mother.origin).toBe("https://climbingschool.ir");
    expect(suiteSites.alpine.origin).toBe("https://logbook.rocks");
    expect(suiteSites.sport.origin).toBe("https://sportclimbing.ir");
    expect(suiteSites.ski.origin).toBe("https://skibergsteigen.ir");
  });

  it("only emits cross-site routes that exist on destination sites", () => {
    for (const link of emittedLinks) {
      const routes = suiteSites[link.site].routes as readonly string[];
      expect(routes).toContain(link.route);
    }
  });

  it("builds language-aware deep links", () => {
    expect(motherUrl("fa", "about")).toBe("https://climbingschool.ir/about/");
    expect(motherUrl("en", "library")).toBe(
      "https://climbingschool.ir/en/library/",
    );
    expect(alpineUrl("de", "disciplines")).toBe(
      "https://logbook.rocks/de/disciplines/",
    );
    expect(sportUrl("ar")).toBe("https://sportclimbing.ir/ar/");
    expect(suiteUrl("mother", "fr", "missing-route")).toBe(
      "https://climbingschool.ir/fr/",
    );
  });

  it("exposes mother/sibling link labels in every catalog", () => {
    for (const locale of locales) {
      const t = getMessages(locale);
      expect(t.mother.links.about.length).toBeGreaterThan(0);
      expect(t.mother.links.library.length).toBeGreaterThan(0);
      expect(t.safety.summary.length).toBeGreaterThan(0);
      expect(t.safety.linkLabel.length).toBeGreaterThan(0);
      expect(t.values.summary.length).toBeGreaterThan(0);
      expect(t.disciplines.siblingAlpineLink.length).toBeGreaterThan(0);
      expect(t.programs.howToJoinLink.length).toBeGreaterThan(0);
      expect(t.footer.alpine.length).toBeGreaterThan(0);
      expect(t.footer.sport.length).toBeGreaterThan(0);
      expect(t.footer.copyrightPrefix).toBe("© 2026");
      expect(t.footer.kavehrs).toBe("Kavehrs.com");
      expect(t.footer.copyrightAnd.length).toBeGreaterThan(0);
      expect(t.home.title.toLowerCase()).toContain(
        locale === "fa" ? "اسکی" : locale === "ar" ? "سكي" : "skibergsteigen",
      );
    }
  });
});
