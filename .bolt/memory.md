# Project memory

## Product intent & audience

- **Properta / Properta Finder AI (DOM Real Estate)**: real estate listings platform for North Macedonia, being rebuilt as AI-powered React + Supabase platform.
- Audiences: buyers/renters, sellers (submit listings for review), agents/agencies, admins (moderation/publishing).
- Homepage v1 is built: single-page React homepage with nav, hero, working search → filtered listings grid, featured cards, stats strip, popular cities (Skopje, Ohrid, Tetovo, Gostivar), agencies & owners, footer. Sample listing data in one file, ready to swap for Supabase later.

## Brand personality & voice

- Trustworthy, professional, local-market oriented; phone/WhatsApp/Viber-first contact culture (MK).
- New visual tone locked in: "Premium Modern" — deep navy, champagne gold, ivory/white.

## Visual design & UX direction

- **Palette:** deep navy primary, champagne gold accent, ivory/white backgrounds.
- Nav: brand, section links, language dropdown, sign-in + "list property" actions. Hero: Skopje skyline photo with gradient overlay, localized headline.
- Search bar: rent/buy toggle (live counts), city, property type, min/max price, search button; filters scroll to and drive listings grid; no-results state + reset.
- Property cards: photo, price, location, rooms/area specs, verified badge, favorite button.
- Icons: Lucide React. Images: free Pexels stock URLs (no downloads, no paid APIs).
- Components in `src/` (clean/reusable), stylesheet for App, stats strip component added.
- i18n implemented: mk (default, **confirming D2**), sq, en, ar; Cairo font for Arabic; full RTL with auto-flipping directional icons; language choice persisted.
- Responsive: desktop, tablet, mobile.

## Decisions, constraints & rationale

- Legacy blueprint (architecture, schema, RLS, decisions D1–D12, milestones M0–M10) still pending owner approval; see prior plan for additive idempotent migrations, `_legacy_*` renames, `ref` id preservation, image bucket plan.
- Legacy security debt (blocking): publishable key pasted into Supabase `url` field (rotation = D1); GitHub Contents:write token in browser localStorage — feature to be deleted, never in repo; XSS vectors; client-declared admin; public `admin.html`.
- Homepage build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no Supabase connection yet, no paid APIs, existing property data preserved.
- Added a missing TypeScript config so the required build check runs; build passes cleanly.
- Target stack (owner-decided): React + TS via Bolt.new; Supabase for DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`), never internet-exposed; AI outputs as editable suggestions, never auto-publish.
- MK-specific requirements retained: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links (D5), SEO (hreflang, JSON-LD, per-locale sitemaps), route-guarded `/admin` (UX only; RLS is real security).

## Open questions & assumptions

- Blockers: **D1** key rotation; **D9** first admin identity for one-time promotion SQL. D2 default locale (mk) now effectively de facto confirmed by homepage build — await explicit sign-off.
- D3 map provider, D4 public-read vs signed-URL bucket, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host/network, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — all open.
- RLS on legacy Supabase tables never verified — audit before go-live.
- Legacy `seller_listings` contents unread; must inspect before merge phase.
- Homepage uses sample data + Pexels URLs; needs replacement by Supabase data and confirmation of image strategy (D4).
- Next step implied by blueprint: Supabase schema/migrations + auth wiring (not yet started).