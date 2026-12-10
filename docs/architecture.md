# Skibergsteigen section architecture

Authoritative owner brief: Project store `docs/site-brief.md`. Mother shared kit: climbingschool.ir `docs/shared-kit.md`.

## Stack

Astro static output → `dist/`, GitHub Pages. `public/CNAME` = `skibergsteigen.ir`. `public/.nojekyll` kept.

Backup of pre-rebuild Jekyll site: branch `backup/pre-rebuild-2026-12-10`.

## Routing

| Locale | Prefix | Direction |
| --- | --- | --- |
| fa | `/` | RTL |
| en | `/en/` | LTR |
| ar | `/ar/` | RTL |
| fr | `/fr/` | LTR |
| de | `/de/` | LTR |

Page views in `src/views/*`; thin stubs under `src/pages/`.

## Content

`src/data/sample.ts` — all courses, programs, events, reports, news, instructor blurbs marked `sample: true`. Safety copy is general awareness only, not expert-reviewed. No fabricated snow/avalanche conditions. No outside org affiliations.

## Reused from previous site

- Domain `CNAME`, Google site verification file
- Damavand winter hero + destination WebP photos (with existing CC attributions)
- Conceptual destinations (Damavand / Alborz as geography) only as sample framing — no confirmed expedition dates/prices
