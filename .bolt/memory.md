# Project memory

## Product intent & audience

- **Properta / Properta Finder AI (DOM Real Estate)**: real estate listings platform for North Macedonia, AI-powered React + Supabase platform.
- Audiences: buyers/renters, sellers (submit listings for review), agents/agencies, admins (moderation/publishing).
- Homepage v1 live: nav, hero, working search → filtered listings grid, featured cards, stats strip, popular cities (Skopje, Ohrid, Tetovo, Gostivar), agencies, footer. Sample data in one file, ready for Supabase swap.

## Brand personality & voice

- Trustworthy, professional, local-market oriented; phone/WhatsApp/Viber-first contact culture (MK).
- Locked visual tone: "Premium Modern" — deep navy, champagne gold, ivory/white.

## Visual design & UX direction

- **Palette:** deep navy primary, champagne gold accent, ivory/white backgrounds.
- Search bar: rent/buy toggle (live counts), city, property type, min/max price; filters drive the listings grid; no-results state + reset.
- Selects use a consistent pattern: native `<select>` inside a wrapper with a separate Lucide chevron set to `pointer-events: none`; avoid `background-image` arrows and inconsistent `appearance: none` (that combination broke dropdown interaction before).
- Sign-in and List Property are now modal flows (navy/gold, rounded cards, gold primary buttons; close on Escape/backdrop). List Property modal: title, rent/sale, city, type, price, area, bedrooms, description, contact phone, image upload w/ preview (max 4), per-field validation errors in active language.
- Icons: Lucide React; images via free Pexels URLs. Components in `src/`, stylesheet `src/App.css`.
- i18n: mk (default), sq, en, ar; Cairo font for Arabic; full RTL with auto-flipping directional icons; language persisted.

## Decisions, constraints & rationale

- Legacy blueprint (schema, RLS, D1–D12, M0–M10) still pending owner approval.
- Legacy security debt (blocking): publishable key pasted into Supabase `url` field (rotation = D1); GitHub Contents:write token in browser localStorage — feature to be deleted, never in repo; XSS vectors; client-declared admin; public `admin.html`.
- Target stack (owner-decided): React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links (D5), SEO (hreflang, JSON-LD, sitemaps), route-guarded `/admin` (UX only; RLS is real security).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no Supabase connection yet, no paid APIs.
- Latest fix session (build passed): dropdown interaction root cause was CSS arrow hack + inconsistent `appearance`; Sign in / List Property were dead `href="#..."` links → now real modals. Sign-in is a UI mock with explicit notice that auth comes in the next stage — **no Supabase auth wired**. List Property submissions save to browser storage only, with confirmation stating publishing awaits DB connection.
- Files changed this session: `src/App.jsx`, `src/App.css`, `src/i18n.js`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, new `src/components/Modal.jsx`, `SignInModal.jsx`, `ListPropertyModal.jsx`.

## Open questions & assumptions

- Blockers: **D1** key rotation; **D9** first admin identity for one-time promotion SQL. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 public-read vs signed-URL bucket, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host/network, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- RLS on legacy Supabase tables never verified — audit before go-live; legacy `seller_listings` contents unread.
- Local-only submissions in browser storage need migration path once DB connects; sample/Pexels data to be replaced by Supabase.
- Next step implied by blueprint: Supabase schema/migrations + auth wiring (not started).
- UI interactions verified by code review and passing build only; manual click-through by owner still recommended.