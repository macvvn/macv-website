# MACV Electronics

Website for MACV's electronics manufacturing division (PCBA, box build, appliance assembly).
Planned address: **electronics.macv.com.vn**.

This project is **completely separate** from the merchandise website (`macv-website`, www.macv.com.vn).
It has its own code, git repo and Vercel project, so nothing here can change the live site.

## Site map

Main menu (exactly the service tree, defined in `lib/content.ts`):

```
/gia-cong-smt-pcba/                 Gia công SMT – PCBA (Lắp ráp SMT/DIP)
  /gia-cong-smt-pcba/pcba-tron-goi/
  /gia-cong-smt-pcba/pcba-khach-cap-linh-kien/
/lam-stencil-smt/
/thiet-ke-mach-dien-tu/
/mua-linh-kien-bom/
/box-build-lap-rap-hoan-thien/
```

Secondary pages (top utility bar + footer): `/nang-luc-san-xuat`, `/gioi-thieu` (about + quality; `/quan-ly-chat-luong` redirects there),
`/gioi-thieu`; `/linh-vuc` redirects to `/gioi-thieu#linh-vuc`. Quote form: `/bao-gia`.

To add or rename a service, edit the `services` array in `lib/content.ts`: the menu,
footer, sitemap, quote form and pages all follow it.

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3100
```

## Draft mode (off in production)

The site is approved and live. Only when `NEXT_PUBLIC_DRAFT_MODE` is exactly `"true"`
(for a private preview):

- a "BẢN NHÁP, CHỜ DUYỆT" banner shows at the top of every page
- every page is `noindex`, `X-Robots-Tag: noindex` is sent and `robots.txt` blocks all crawlers
- values written as `{ c: "..." }` or `<C>` are highlighted in **yellow**
- Google Analytics is off

## Approval checklist

All copy is in **`lib/content.ts`**, **`lib/service-details.ts`** (per service: files to send + short FAQ) and **`lib/site.ts`**.

**Audience:** engineers and technical buyers. Keep copy short and technical; every page ends in the RFQ form. No basics explained. A value written as `{ c: "..." }`
is a draft that MACV must confirm:

- confirmed → replace `{ c: "0201" }` with `"0201"`
- wrong → change the text
- MACV can't back it up → delete the line

All draft items were confirmed and the site was approved in Dec 2026. Use `{ c: "..." }`
again for any new claim that still needs checking.

Run `grep -rn "{ c:\|<C>" lib app components` to list every unconfirmed item still left.

## Where this lives and how it deploys

This app is the `electronics/` folder of the **macv-website** repo (www.macv.com.vn).
It is a separate Next.js app with its own `package.json` and lockfile; the root site
excludes this folder from its TypeScript, ESLint and Tailwind scans.

Vercel: a **second project** on the same repo (not the `macv-website` project).

1. Vercel → **Add New → Project** → import `macv-website`.
2. **Root Directory**: `electronics`. Framework: Next.js.
3. Environment variables: `GMAIL_USER`, `GMAIL_APP_PASSWORD` (same as macv-website),
   `RFQ_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL=https://electronics.macv.com.vn`, optionally
   `NEXT_PUBLIC_GA_ID`. Do not set `NEXT_PUBLIC_DRAFT_MODE`.
   `NEXT_PUBLIC_GA_ID` uses the same GA4 property as macv.com.vn (`G-PYV24P48DE`); add it
   as type **Config**, not Secret (public prefix). It is read at build time, so a new
   deploy is needed after changing it. A push that changes nothing under `electronics/`
   does not rebuild this project.
4. Settings → Domains → add `electronics.macv.com.vn`.
5. At the DNS provider for macv.com.vn, add a `CNAME` record `electronics` → the value Vercel shows.
6. Optional: in this project's Settings → Git → Ignored Build Step, use
   `git diff --quiet HEAD^ HEAD -- .` so it only rebuilds when `electronics/` changes.

The macv.com.vn footer links here ("MACV Electronics").

## Technical fact-check log (Dec 2026)

General technical statements on the site were checked against these sources:

| Statement on site | Source |
|---|---|
| Stencil area ratio ≥ 0.66, aspect ratio ≥ 1.5 (IPC-7525) | IPC-7525 TOC (ipc.org), JLCPCB stencil aperture guide, TI app note SLUA271 |
| J-STD-001 = requirements for soldered electrical & electronic assemblies; IPC-A-610 = acceptability; Classes 1/2/3 | IPC J-STD-001J TOC, ANSI webstore summaries |
| RoHS restricts 10 substances (6 original + 4 phthalates, Directive (EU) 2015/863) | eur-lex.europa.eu, European Commission RoHS page |
| MSD handling: moisture barrier bag (MBB), desiccant, humidity indicator card (HIC) (J-STD-033) | J-STD-033 preview (ANSI), TI moisture-sensitivity note |

Process descriptions (steps, deliverables) describe a **proposed** MACV workflow and must be approved by MACV.
