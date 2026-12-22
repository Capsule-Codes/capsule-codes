# orbys-online-store

## Objective
Update the Orbys product card to the new product live at https://getorbys.com (online store for small Argentine businesses), mirroring the change made on facundopascale.dev, in en/es/it.

## Constraints
- Static data only (`lib/products.ts`); no Supabase or live DB changes.
- Copy uses only the confirmed facts: online menu with orders, Mercado Pago payments, loyalty points, 0% commission per order; for kioscos, restós, panaderías, verdulerías. No "agency management", "MCP" or "Capsule Codes runs on it".
- Keep the existing `Product` structure and the tone/length of the Stagionaly and Elevate entries. Every string in en/es/it; es/it never fall back to English.
- Cover copied from facundopascale.dev `public/images/work/orbys/cover.webp` (1600x1000) to `public/images/products/orbys.webp` (same filename).
- TDD: runner `npm test` (node:test). Update the test first (RED), then the data (GREEN).
- Allowed edits: `lib/products.ts`, `lib/products.test.ts`, `public/images/products/orbys.webp`, this file.

## Tasks
- [x] T1 RED: `lib/products.test.ts` expects `https://getorbys.com` and asserts Orbys copy/alt/tags never mention agency management or MCP in any locale
- [x] T2 GREEN: `lib/products.ts` Orbys entry (href, alt, tags, en/es/it copy)
- [x] T3 Replace `public/images/products/orbys.webp` with the new cover
- [x] T4 Grep repo (excluding node_modules, .next, .claude) for orbys|getorbys and fix leftovers describing the old product (odd/ history stays)
- [x] T5 Checks

## Checks
`npm test`, `npx tsc --noEmit`, `npm run lint`, `RESEND_API_KEY=re_dummy npm run build`.

## Progress / evidence
- Branch `feat/orbys-online-store` created from main (4af70a4).
- RED: `npm test` 117/119, 2 failing: links test (actual `https://www.getorbys.com`) and the new Orbys test (`tags`: MCP still present, no Mercado Pago).
- GREEN: `npm test` 119/119 after updating the Orbys entry.
- Cover: copied from facundopascale.dev, byte-identical (`cmp`), WebP 1600x1000.
- Grep: no other Orbys mentions outside `lib/products*` and odd/ history; `MCP` hits in docs/superpowers refer to the Supabase MCP, unrelated.
- `npx tsc --noEmit`: exit 0. `RESEND_API_KEY=re_dummy npm run build`: exit 0.
- `npm run lint`: exit 1 before linting, because there is no ESLint config and `next lint` opens its interactive setup prompt. This was already the case on main; nothing was configured here.
