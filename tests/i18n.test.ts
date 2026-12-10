import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  localeMeta,
  localePath,
  locales,
  routeKeys,
  switchLocalePath,
} from "../packages/tcs-shared/locales";
import { getMessages } from "../packages/tcs-shared/i18n";

describe("locale routing", () => {
  it("keeps Persian at the domain root", () => {
    expect(defaultLocale).toBe("fa");
    expect(localePath("fa", "home")).toBe("/");
    expect(localePath("fa", "disciplines")).toBe("/disciplines/");
  });

  it("prefixes non-default locales", () => {
    expect(localePath("en", "home")).toBe("/en/");
    expect(localePath("ar", "contact")).toBe("/ar/contact/");
    expect(switchLocalePath("de", "programs")).toBe("/de/programs/");
  });

  it("marks fa/ar as RTL and others as LTR", () => {
    expect(localeMeta.fa.dir).toBe("rtl");
    expect(localeMeta.ar.dir).toBe("rtl");
    expect(localeMeta.en.dir).toBe("ltr");
    expect(localeMeta.fr.dir).toBe("ltr");
    expect(localeMeta.de.dir).toBe("ltr");
  });

  it("exposes unit route keys including disciplines", () => {
    expect(routeKeys).toContain("disciplines");
    expect(routeKeys).toContain("programs");
    expect(routeKeys).not.toContain("library");
  });
});

describe("translation catalogs", () => {
  it("exposes catalogs for every locale", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      expect(messages.meta.siteName.length).toBeGreaterThan(0);
      expect(messages.meta.unitName.length).toBeGreaterThan(0);
      expect(messages.nav.disciplines.length).toBeGreaterThan(0);
      expect(messages.sample.badge.length).toBeGreaterThan(0);
      expect(messages.mother.name.length).toBeGreaterThan(0);
      expect(messages.disciplines.mountaineeringWithSkis.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.skiing.title.length).toBeGreaterThan(0);
      expect(
        (messages.disciplines as { skiTouring?: unknown }).skiTouring,
      ).toBeUndefined();
    }
  });

  it("uses brief-wording unit names and exact fields", () => {
    expect(getMessages("fa").meta.unitName).toBe("واحد کوهنوردی با اسکی");
    expect(getMessages("en").meta.unitName).toBe("Ski mountaineering unit");
    expect(getMessages("ar").meta.unitName).toBe("وحدة تسلق الجبال بالتزلج");
    expect(getMessages("fr").meta.unitName).toBe("unité de ski-alpinisme");
    expect(getMessages("de").meta.unitName).toBe("Skibergsteigen-Einheit");

    expect(getMessages("fa").meta.siteTagline).toContain("واحد");
    expect(getMessages("fa").meta.siteTagline).not.toContain("بخش");
    expect(getMessages("en").meta.siteTagline.toLowerCase()).toContain("unit");
    expect(getMessages("en").meta.siteTagline.toLowerCase()).not.toContain("section");
    expect(getMessages("ar").meta.siteTagline).toContain("وحدة");
    expect(getMessages("ar").meta.siteTagline).not.toContain("قسم");
    expect(getMessages("fr").meta.siteTagline.toLowerCase()).toContain("unité");
    expect(getMessages("de").meta.siteTagline).toContain("Einheit");
    expect(getMessages("de").meta.siteTagline).not.toContain("Fachbereich");

    expect(getMessages("en").disciplines.mountaineeringWithSkis.title).toBe(
      "mountaineering with skis",
    );
    expect(getMessages("en").disciplines.skiing.title).toBe("skiing");
    expect(getMessages("fa").disciplines.mountaineeringWithSkis.title).toBe(
      "کوهنوردی با اسکی",
    );
    expect(getMessages("fa").disciplines.skiing.title).toBe("اسکی");
    expect(getMessages("fr").disciplines.mountaineeringWithSkis.title).toBe(
      "ski-alpinisme",
    );
    expect(getMessages("fr").disciplines.skiing.title).toBe("ski");
    expect(getMessages("de").disciplines.mountaineeringWithSkis.title).toBe(
      "Bergsteigen mit Ski",
    );
    expect(getMessages("de").disciplines.skiing.title).toBe("Skifahren");

    expect(getMessages("en").footer.alpine).toBe("Alpine unit");
    expect(getMessages("en").footer.sport).toBe("Sport climbing unit");
    expect(getMessages("fa").footer.alpine).toBe("واحد آلپی");
    expect(getMessages("fa").footer.sport).toBe("واحد سنگ‌نوردی ورزشی");
  });
});
