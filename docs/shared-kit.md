# Shared kit usage (skibergsteigen.ir)

Copied from mother site `packages/tcs-shared` (climbingschool.ir rebuild) and adapted for the mountain skiing unit.

## Copied

- `packages/tcs-shared/styles/tokens.css` + `base.css`
- Locale helpers pattern (`locales.ts`, `i18n/*`)
- Component patterns: header/footer, language switcher, contact form, BaseLayout SEO

## Section adaptations

- Route keys: `home`, `disciplines`, `courses`, `programs`, `reports`, `news`, `about`, `contact` (no library)
- Translation catalogs for Skibergsteigen / اسکی‌برگ‌اشتایگن using brief-wording unit names (`واحد` / `unit` / `وحدة` / `unité` / `Einheit`)
- Disciplines split: ski mountaineering, ski touring, mountain skiing
- `--tcs-*` accent overrides in `src/styles/site.css` (cooler glacier/snow tones)
- Mother-site link to `https://climbingschool.ir` in header/footer/home/about

## Fonts (same as the mother site)

- FA/AR headings: Lalezar, `public/fonts/lalezar/Lalezar-Regular.woff2` (`--tcs-font-fa-display`). It has a single weight, so headings use `font-weight: 400`. The file is Google Fonts v1.004 with an empty U+200C (ZWNJ) glyph added.
- FA/AR body and UI: Vazirmatn, `public/fonts/vazirmatn/Vazirmatn-Variable.woff2` (`--tcs-font-fa`)
- Vazirmatn is variable (`wght` 100–900). Both are self-hosted and under the SIL Open Font License; each folder carries its `OFL.txt`.
- FA/AR pages preload both files and load no third-party fonts. Never add letter-spacing to FA/AR text.
- Latin pair: Syne (display) + Figtree (UI), loaded on LTR pages only.

Keep `--tcs-` token prefix stable for suite coherence.
