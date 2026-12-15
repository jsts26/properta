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
- Connection badge in a corner of the UI with three states: connected (green), configuration missing (amber), connection failed. Fails gracefully, never blocks rendering; never reveals env values.

## Decisions, constraints & rationale

- **Owner-mandated architecture: the app uses the owner's own Supabase project exclusively — Bolt Database is forbidden** (no client imports, packages, or env vars). Shared client is `src/lib/supabase.js`, reading exactly `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env.local`. Missing config → localized configuration error, never a Bolt Database reference. Do not create tables or modify the Supabase project without approval.
- Earlier blank-page crash was a malformed Supabase URL in env, not a Bolt dependency.
- **Initial schema migration drafted at `supabase/migrations/001_initial_schema.sql` — reviewed and shown to owner, NOT applied.** Owner must approve before execution; frontend unchanged for now; no data modified.
- Schema scope: `profiles` (user_id → auth.users, role: buyer/seller/agency/admin, preferred_language), `agencies` (owner_id, verification_status), `listings` (owner_id, nullable agency_id, transaction_type rent/sale, price_eur canonical + price_mkd nullable, status draft/pending/published/rejected/archived, is_verified, timestamps), `listing_images` (sort_order), `favorites` (unique user+listing), `inquiries` (nullable sender_id, public insert on published listings only).
- Security model in migration: RLS on every table; public reads only published listings/images; owners manage only their own listings/images; favorites forced to own user via `DEFAULT auth.uid()`; column-level GRANTs exclude `role`, `status`, `is_verified`, `verification_status` from user updates; `enforce_listing_status` SECURITY DEFINER trigger blocks non-admins from publishing/verifying; `is_admin()` helper gates admin access; `touch_updated_at` trigger maintains `updated_at`. New users default to `buyer` via signup trigger. service_role granted full DML for future edge functions.
- Admin promotion: pending one-time SQL, run only after owner review; designated first super admin identity exists but no user promoted yet. No credentials, keys, or secrets in migration or memory.
- Legacy security debt (blocking): publishable key once pasted into Supabase `url` field (rotation = D1); GitHub Contents:write token in browser localStorage — feature to be deleted, never in repo; XSS vectors; client-declared admin; public `admin.html`. No such values may ever appear in memory or code.
- Target stack (owner-decided): React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links (D5), SEO (hreflang, JSON-LD, sitemaps), route-guarded `/admin` (UX only; RLS is real security).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs.
- Stability pattern: app entry must not import anything that can throw at module-load time; bad env degrades to badge state instead of a blank-page crash.
- Sign-in is a UI mock — **no Supabase auth wired yet**. List Property submissions save to browser storage only, with confirmation stating publishing awaits DB connection.

## Open questions & assumptions

- Blockers: **D1** key rotation; **D9** first admin identity → secure promotion process drafted in migration section 8, awaiting owner review and approval of the whole migration. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 public-read vs signed-URL bucket, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host/network, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- Migration application method undecided: Supabase migration tool vs dashboard SQL editor.
- RLS on legacy Supabase tables never verified — audit before go-live; legacy `seller_listings` contents unread; compatibility between legacy tables and new schema not addressed.
- Local-only submissions in browser storage need migration path once DB connects; sample/Pexels data to be replaced by Supabase.
- After migration approval: auth wiring is the next implied step (schema exists only as a reviewed file, nothing applied).
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.