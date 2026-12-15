# Project memory

## Product intent & audience

- **Properta / Properta Finder AI (DOM Real Estate)**: real estate listings platform for North Macedonia, being migrated to an AI-powered React + Supabase platform.
- Audiences: buyers/renters, sellers (submit listings for review), agents/agencies, admins (moderation/publishing).
- Blueprint for migration delivered (architecture, schema, RLS, migration plan, milestones, decisions D1–D12); awaiting owner approval before build.

## Brand personality & voice

- Trustworthy, professional, local-market oriented (multilingual, phone/WhatsApp-first contact culture; Viber also dominant in MK).

## Visual design & UX direction

- Public catalog: rent/sale toggle, city/type filters, sorting (price, area), per-m² price, image lightbox/galleries, copy-to-clipboard contacts.
- Account portal with role-based tabs; admin approval workflow.
- RTL support (Arabic); four UI languages (mk, sq, en, ar).
- Blueprint adds: per-listing URLs (`/listings/:ref`), city SEO pages (`/cities/:slug`), route-guarded `/admin` (UX guard only; RLS is the real security), map view, pagination, favorites.
- i18n: i18next, URL-prefixed locales, hreflang ×4, logical CSS properties for RTL, Cairo font for Arabic. Existing `i18n.js` dictionaries as starting corpus; dedupe blocks in `app.js`/`admin.js`/`auth.js`. Default locale shift `en`→`mk` proposed (D2).
- Frontend: Vite + React + TS in Bolt.new; folder structure `lib/supabase.ts`, `lib/api/`, `pages/`, `hooks/`, generated DB types.

## Decisions, constraints & rationale

- **Confirmed stack (owner-decided):** React + TS via Bolt.new; Supabase (not Bolt Database) for DB (PostgreSQL), Auth, Storage, RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama on owner hardware.
- Legacy state: zero-build static GitHub Pages site; data split between `listings.json` (12 listings, admin commits via GitHub Contents API) and Supabase `seller_listings` merged at runtime — drift risk.
- Critical legacy vulnerabilities: publishable key pasted into Supabase `url` field (rotation = D1, blocking); GitHub fine-grained token (Contents: write) pasted into browser admin, stored in localStorage — feature to be deleted entirely, no tokens in repo; unescaped XSS vectors; client-declared admin; `admin.html` publicly accessible.
- Migration strategy (blueprint): additive idempotent migrations; map JSON fields (place→city/neighborhood, floor parsing, tags→features, contact→agency row); preserve old ids as `ref` (`DOM-R01`); merge `seller_listings` with dedup flags for owner review; rename legacy tables `_legacy_*` (no drops); `listings.json` kept as fallback until cutover sign-off; trivial rollback.
- Images: `listing-images` bucket (`owner_id/listing_id/n.jpg`), migrate existing `/images/*.jpg`, retire GitHub base64 upload path for direct Storage upload; server-side MIME/size/count validation.
- Security plan: keys via env injection, React auto-escaping + eslint ban on `dangerouslySetInnerHTML`, roles via DB/`is_admin()` RLS, private address columns via security_invoker views, rate-limited inquiries, strict CSP/SRI.
- MK-specific: MKD/EUR dual pricing (EUR canonical), legal-status fields (legalization, permit), ZASNZ/GDPR consent + data deletion, Viber deep links (D5), trust signals (verified badge, report flow), SEO (hreflang, `RealEstateListing` JSON-LD, per-locale sitemap).
- AI architecture: Ollama host never internet-exposed; Edge Function proxy (`ai-proxy`) over private network (e.g., Tailscale); small quantized models (e.g., llama3.2:3b Q4). Phase-ordered: (1) description/translation drafts as editable suggestions (never auto-publish), (2) moderation assist, (3) NL→filter-JSON search (no vector DB initially). Rate limits, strict JSON schemas, graceful manual fallback when host offline.
- Milestones M0–M10 with critical path M0→M1→M3→M5→M6; M2/M4 parallelizable; each has acceptance criteria (e.g., anon cannot read non-approved listings; seller listings hidden until admin approval).
- Constraints honored: no file changes, no SQL executed, no external service changes, no deployment, no secrets requested; preserve existing functionality/data through migration.

## Open questions & assumptions

- Decisions D1–D12 pending owner approval; blockers: **D1** (key rotation + moving keys out of `config.js`) and **D9** (first admin identity for one-time promotion SQL).
- D2 default locale (mk proposed); D3 map provider (OSM/Leaflet recommended); D4 public-read vs signed-URL image bucket; D5 Viber; D6 captcha choice; D7 watermarking scope; D8 currency default; D10 Ollama host machine/model/network path; D11 agency accounts at launch vs later; D12 fate of legacy `admin.html`/`account.html`.
- RLS on legacy Supabase tables never verified — audit required before go-live.
- Whether the exposed publishable key has already been rotated is unknown.
- Contents of legacy `seller_listings` rows unknown — must be read before merge phase.