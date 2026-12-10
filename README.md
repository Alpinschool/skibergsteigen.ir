# skibergsteigen.ir — Skibergsteigen (Tehran Climbing School)

Multilingual static site for the **ski mountaineering section** (بخش کوهنوردی با اسکی / Skibergsteigen) of Tehran Climbing School (مدرسه کوهنوردی تهران).

- Stack: Astro (static) + TypeScript + shared kit in `packages/tcs-shared`
- Locales: `fa` (default at `/`), `en`, `ar`, `fr`, `de`
- Deploy: GitHub Pages (`CNAME` → `skibergsteigen.ir`), workflow in `.github/workflows/deploy.yml`
- Mother site: [climbingschool.ir](https://climbingschool.ir)
- Backup of pre-rebuild Jekyll site: branch `backup/pre-rebuild-2026-12-10`

## Run locally

```bash
npm install
npm run dev            # http://localhost:4321
npm test
npm run build && npm run preview
```

## Shared design system / i18n

See [`docs/shared-kit.md`](docs/shared-kit.md) and [`docs/architecture.md`](docs/architecture.md).

## Content note

Courses, instructors, dates, prices, contacts, programs, events, and reports are **sample / replaceable** until the owner supplies confirmed data. Safety text is general awareness only. No outside organizational affiliations are claimed. Snow and avalanche conditions are never invented.
