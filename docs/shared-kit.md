# Shared kit usage (skibergsteigen.ir)

Copied from mother site `packages/tcs-shared` (climbingschool.ir rebuild) and adapted for the ski mountaineering unit.

## Copied

- `packages/tcs-shared/styles/tokens.css` + `base.css`
- Locale helpers pattern (`locales.ts`, `i18n/*`)
- Component patterns: header/footer, language switcher, sample badge, contact form, BaseLayout SEO

## Unit adaptations

- Route keys: `home`, `disciplines`, `courses`, `programs`, `reports`, `news`, `about`, `contact` (no library)
- Translation catalogs rewritten for Skibergsteigen / اسکی‌برگ‌اشتایگن
- `--tcs-*` accent overrides in `src/styles/site.css` (cooler glacier/snow tones)
- Mother-site link to `https://climbingschool.ir` in header/footer/home/about

Keep `--tcs-` token prefix stable for suite coherence.
