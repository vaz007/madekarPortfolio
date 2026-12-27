# Madekar & Company website

Next.js App Router, TypeScript, Tailwind CSS v4, Motion. Needs Node 22.18 or later.

## Open it locally
```bash
npm install
npm run build:review && npm run start:review   # http://127.0.0.1:3000
```
To see the items behind flags that the previews show (nationwide page, map, timeline, practice descriptions):
```bash
npm run build:review:content && npm run start:review
```
`npm run build:review:all` also turns on appointments, insights and the stages page.

## Publication build
`npm run build` shows approved entries only and **fails until the advocates approve the content**. Only the
firm's written confirmation changes a `status` in `src/content/`. Also complete `specs/08-publication-checklist.md`.
`node scripts/publish-gate.mjs --list` lists placeholders in a review build.

## Checks
`npm run typecheck`, `npm test`, `npm run build:review && npm run test:e2e`

See `CONTENT-SOURCES.md` for what was filled, from where, and what is still open.

## Vercel
`vercel.json` runs `build:vercel`: a **review preview** (drafts and placeholders visible, search engines blocked).
Anyone with the address can read it. To go live once the advocates have approved the content, change
`buildCommand` to `npm run build` and set `NEXT_PUBLIC_SITE_URL` to the domain.
