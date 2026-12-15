# Project memory

## Product intent & audience

- **Properta (DOM Real Estate)**: real estate listings platform for North Macedonia.
- Audiences: buyers/renters, sellers (submit listings for review), agency admin (moderation/publishing).
- Goal inferred: migrate to a scalable, AI-powered platform launching in North Macedonia, backed by Supabase.

## Brand personality & voice

- Trustworthy, professional, local-market oriented (multilingual, phone/WhatsApp-first contact culture).

## Visual design & UX direction

- Single-page public catalog: rent/sale toggle, city/type dropdown filters, sorting (price, area), per-m² price, image lightbox/galleries, contact section with copy-to-clipboard (phone/email/WhatsApp).
- Account portal with role-based tabs (buyer: favorites/inquiries; seller: submit listings, received inquiries; admin: approve/reject workflow).
- RTL support required (Arabic); four UI languages.
- Per-listing URLs, map search, and richer search (price range, saved searches) are missing UX gaps.

## Decisions, constraints & rationale

- Current state (as of audit): zero-build static GitHub Pages site — plain HTML/CSS/vanilla JS, no package.json/server.
- Data lives in two disconnected stores: `listings.json` (edited by admin panel committing to GitHub via Contents API) + Supabase `seller_listings` rows merged at runtime; no reconciliation — known drift risk.
- Auth: Supabase email/password via CDN client; roles read client-side from `profiles`; no route protection — `admin.html` publicly accessible, admin identity client-declared.
- Supabase config is misconfigured (publishable key pasted into `url` field; `key` empty) — Supabase effectively dead; key should be revoked/rotated.
- Admin publishing requires operator to paste a GitHub fine-grained token (Contents: write) into browser form, stored in localStorage — critical vulnerability; no tokens committed to repo itself.
- Known XSS vectors: unescaped `place` map lookups and skipped `esc()` interpolations in admin/account scripts.
- i18n: hand-maintained dictionaries in `i18n.js` plus duplicated blocks in `app.js`/`admin.js`/`auth.js`; no URL-based locale or hreflang.
- Constraints honored last turn: analysis only — no file changes, installs, Supabase setup, or deployment.
- Agreed migration path: rotate credentials → unified Supabase schema (`profiles`, single `listings` table with i18n, `listing_images`, `favorites`, `inquiries`, `saved_searches`) with RLS-enforced admin → Supabase storage for images → retire GitHub publish/token flow → edge functions for notifications/AI with server-side keys.
- Target frontend: Vite + React + TypeScript, React Router (per-listing URLs), Tailwind or existing tokens, supabase-js v2, i18next with RTL.
- MK launch gaps: MKD/EUR dual pricing, ZASNZ/GDPR consent & data deletion, listing-owner verification, legal-status fields (legalization, building permit), neighborhoods beyond hardcoded places, agency accounts, trust signals (verified badge, agent profiles, report flow), SEO (hreflang ×4, `RealEstateListing` structured data, sitemap), moderation notifications, image watermarking.

## Open questions & assumptions

- RLS policies on Supabase tables could not be verified from source; audit required before any go-live.
- Whether the exposed publishable key has been rotated is unknown.
- Confirm whether agency/agent accounts (multi-listing) are in scope for launch vs. later phase.
- Currency display strategy (MKD default vs. dual) and preferred map/search provider not yet decided.
- AI feature scope (e.g., auto-descriptions, search) not yet defined; only that edge functions should host it with server-side keys.