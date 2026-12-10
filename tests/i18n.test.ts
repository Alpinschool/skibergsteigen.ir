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
      expect(messages.mother.name.length).toBeGreaterThan(0);
      expect((messages as { sample?: unknown }).sample).toBeUndefined();
      expect(messages.disciplines.mountaineeringWithSkis.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.skiing.title.length).toBeGreaterThan(0);
    }
  });

  it("uses Persian brief + unit-translations.md names and fields", () => {
    expect(getMessages("fa").meta.unitName).toBe("واحد اسکی کوهستان");
    expect(getMessages("en").meta.unitName).toBe("Mountain skiing unit");
    expect(getMessages("ar").meta.unitName).toBe("وحدة التزلج الجبلي");
    expect(getMessages("fr").meta.unitName).toBe("unité de ski de montagne");
    expect(getMessages("de").meta.unitName).toBe("Bergski-Einheit");

    expect(getMessages("en").meta.unitName.toLowerCase()).not.toContain(
      "ski mountaineering",
    );
    expect(getMessages("fa").meta.unitName).not.toContain("کوهنوردی با اسکی");

    expect(getMessages("en").disciplines.mountaineeringWithSkis.title).toBe(
      "mountaineering with skis",
    );
    expect(getMessages("en").disciplines.skiing.title).toBe("skiing");
    expect(getMessages("fa").disciplines.mountaineeringWithSkis.title).toBe(
      "کوهنوردی با اسکی",
    );
    expect(getMessages("fa").disciplines.skiing.title).toBe("اسکی");
    expect(getMessages("fr").disciplines.mountaineeringWithSkis.title).toBe(
      "alpinisme à skis",
    );
    expect(getMessages("ar").disciplines.mountaineeringWithSkis.title).toBe(
      "تسلق الجبال بالتزلج",
    );
    expect(getMessages("de").disciplines.mountaineeringWithSkis.title).toBe(
      "Bergsteigen mit Ski",
    );

    expect(getMessages("fa").footer.alpine).toBe("واحد آلپاین");
    expect(getMessages("fa").footer.sport).toBe(
      "واحد سنگ‌نوردی و صعود ورزشی",
    );
    expect(getMessages("en").footer.alpine).toBe("Alpine unit");
    expect(getMessages("en").footer.sport).toBe(
      "Rock climbing and sport climbing unit",
    );
    expect(getMessages("ar").footer.sport).toBe(
      "وحدة تسلق الصخور والتسلق الرياضي",
    );
    expect(getMessages("fr").footer.sport).toBe(
      "unité d’escalade et d’escalade sportive",
    );
    expect(getMessages("de").footer.sport).toBe(
      "Einheit für Felsklettern und Sportklettern",
    );
  });
});
