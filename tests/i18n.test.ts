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

  it("exposes section route keys including disciplines", () => {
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
      expect(messages.nav.disciplines.length).toBeGreaterThan(0);
      expect(messages.sample.badge.length).toBeGreaterThan(0);
      expect(messages.mother.url).toBe("https://climbingschool.ir");
      expect(messages.safety.disclaimer.length).toBeGreaterThan(0);
      expect(messages.disciplines.skiMountaineering.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.skiTouring.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.skiing.title.length).toBeGreaterThan(0);
    }
  });

  it("uses Skibergsteigen naming and glossary structure words", () => {
    expect(getMessages("de").meta.siteName).toBe("Skibergsteigen");
    expect(getMessages("en").meta.siteName).toBe("Skibergsteigen");
    expect(getMessages("fa").meta.siteName).toContain("اسکی");
    expect(getMessages("fa").meta.siteTagline).toContain("بخش");
    expect(getMessages("fa").meta.siteTagline).not.toContain("واحد");
    expect(getMessages("en").meta.siteTagline.toLowerCase()).toContain("section");
    expect(getMessages("en").meta.siteTagline.toLowerCase()).not.toContain("unit");
    expect(getMessages("ar").meta.siteTagline).toContain("قسم");
    expect(getMessages("ar").meta.siteTagline).not.toContain("وحدة");
    expect(getMessages("fr").meta.siteTagline.toLowerCase()).toContain("section");
    expect(getMessages("fr").meta.siteTagline.toLowerCase()).not.toContain("unité");
    expect(getMessages("de").meta.siteTagline).toContain("Fachbereich");
    expect(getMessages("en").disciplines.skiTouring.title).toBe("Ski touring");
    expect(getMessages("en").disciplines.skiMountaineering.title).toBe("Ski mountaineering");
    expect(getMessages("fa").disciplines.skiTouring.title).toBe("اسکی‌تورینگ");
    expect(getMessages("fa").disciplines.skiMountaineering.title).toBe("کوه‌نوردی با اسکی");
    expect(getMessages("fr").disciplines.skiTouring.title).toBe("Ski de randonnée");
    expect(getMessages("fr").disciplines.skiMountaineering.title).toBe("Ski-alpinisme");
  });
});
