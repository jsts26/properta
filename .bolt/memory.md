# Project memory

## Product intent & audience

- **Properta / Properta Finder AI (DOM Real Estate)**: real estate listings platform for North Macedonia; AI-powered React + Supabase platform.
- Audiences: buyers/renters, sellers (submit listings for review), agents/agencies, admins (moderation/publishing).
- Homepage v1 live: nav, hero, working search → filtered listings grid, featured cards, stats strip, popular cities (Skopje, Ohrid, Tetovo, Gostivar), agencies, footer. Sample data in one file, ready for Supabase swap.

## Brand personality & voice

- Trustworthy, professional, local-market oriented; phone/WhatsApp/Viber-first contact culture (MK).
- Locked visual tone: "Premium Modern" — deep navy, champagne gold, ivory/white.

## Visual design & UX direction

- **Palette:** deep navy primary, champagne gold accent, ivory/white backgrounds.
- Search bar: rent/buy toggle (live counts), city, property type, min/max price; drives the listings grid; no-results state + reset.
- Selects: native `<select>` in a wrapper with separate Lucide chevron set to `pointer-events: none`; avoid `background-image` arrows + inconsistent `appearance: none` (broke dropdown interaction before).
- Sign-in and List Property are modal flows (navy/gold, rounded cards, gold primary buttons; close on Escape/backdrop). List Property modal: full field set, image upload w/ preview (max 4), per-field validation errors in active language.
- Icons: Lucide React; images via free Pexels URLs. Components in `src/`, stylesheet `src/App.css`.
- i18n: mk (default), sq, en, ar; Cairo font for Arabic; full RTL with auto-flipping directional icons; language persisted.
- Connection badge in a corner of the UI with three states: connected (green), configuration missing (amber, names the two required env vars in tooltip, localized in all four languages), connection failed. Fails gracefully, never blocks rendering; never reveals env values.

## Decisions, constraints & rationale

- **Owner-mandated architecture: the app uses the owner's own Supabase project exclusively — Bolt Database is forbidden** (no client imports, packages, or env vars). Shared client is `src/lib/supabase.js`, reading exactly `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env.local` (Vite-native). `ConnectionStatus.jsx` imports that client; connectivity check via `supabase.auth.getSession()`. Missing config → clear localized configuration error, never a Bolt Database reference. Do not ask the owner for a Bolt Database URL/key, do not create tables or modify the Supabase project.
- Full-codebase search (app + config) confirmed zero Bolt Database references; earlier blank-page crash was a malformed Supabase URL in env, not a Bolt dependency.
- Legacy blueprint (schema, RLS, D1–D12, M0–M10) still pending owner approval.
- Legacy security debt (blocking): publishable key pasted into Supabase `url` field (rotation = D1); GitHub Contents:write token in browser localStorage — feature to be deleted, never in repo; XSS vectors; client-declared admin; public `admin.html`. No such values may ever appear in memory or code.
- Target stack (owner-decided): React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links (D5), SEO (hreflang, JSON-LD, sitemaps), route-guarded `/admin` (UX only; RLS is real security).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs.
- Stability pattern: app entry must not import anything that can throw at module-load time; Supabase client creation is wrapped safely — bad env degrades to badge state instead of a blank-page crash.
- Sign-in is a UI mock with explicit notice that auth comes next — **no Supabase auth wired**. List Property submissions save to browser storage only, with confirmation stating publishing awaits DB connection.
- Changed files across sessions: `src/App.jsx`, `src/App.css`, `src/i18n.js`, `src/components/Navbar.jsx`, `Hero.jsx`, `Modal.jsx`, `SignInModal.jsx`, `ListPropertyModal.jsx`, `ConnectionStatus.jsx`, the Supabase client file, and an unused standalone test file (imports the shared client; not in runtime).

## Open questions & assumptions

- Blockers: **D1** key rotation; **D9** first admin identity for one-time promotion SQL. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 public-read vs signed-URL bucket, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host/network, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- Badge shows "Connected" only once the two env vars hold the owner project's correct values — configuration step on the owner's side, not a code issue.
- RLS on legacy Supabase tables never verified — audit before go-live; legacy `seller_listings` contents unread.
- Local-only submissions in browser storage need migration path once DB connects; sample/Pexels data to be replaced by Supabase.
- Next step implied by blueprint: Supabase schema/migrations + auth wiring (not started).
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.