# Project memory

## Product intent & audience

- **Properta / Properta Finder AI (DOM Real Estate)**: real estate listings platform for North Macedonia; AI-powered React + Supabase platform (Vite React framework).
- Audiences: buyers/renters, sellers (submit listings for review), agents/agencies, admins (moderation/publishing).
- Homepage v1 live: nav, hero, working search → filtered listings grid, featured cards, stats strip, popular cities (Skopje, Ohrid, Tetovo, Gostivar), agencies, footer.

## Brand personality & voice

- Trustworthy, professional, local-market oriented; phone/WhatsApp/Viber-first contact culture (MK).
- Locked visual tone: "Premium Modern" — deep navy, champagne gold, ivory/white.

## Visual design & UX direction

- **Palette:** deep navy primary, champagne gold accent, ivory/white backgrounds.
- Search bar: rent/buy toggle (live counts), city, property type, min/max price; no-results state + reset.
- Selects: native `<select>` in wrapper with Lucide chevron `pointer-events: none` (avoid `background-image` arrows — broke dropdowns before).
- Sign-in and List Property are modal flows (navy/gold, rounded cards, gold primary buttons; close on Escape/backdrop); List Property has image upload w/ preview (max 4), per-field localized validation errors.
- Icons: Lucide React; images via Pexels URLs; components in `src/`, styles in `src/App.css`.
- i18n: mk (default), sq, en, ar; Cairo font for Arabic; full RTL with auto-flipping icons; language persisted.
- Connection badge (connected/config-missing/failed) never blocks rendering or reveals env values.

## Decisions, constraints & rationale

- **Backend is the owner's independent Supabase project "properta-finder-ai" — Bolt Database forbidden** (no client imports, packages, env vars, and now explicitly no Bolt migration tool). Shared client `src/lib/supabase.js` reads exactly `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env.local`; missing config → localized error, never a Bolt reference. No project changes without approval.
- **Migration path decided:** reviewed SQL stays at `supabase/tmp/001_initial_schema.sql` (119 statements, 683 lines); pglast validation counts as grammar-only, not runtime proof. Owner applies it **manually via Supabase Dashboard → SQL Editor**; nothing executed by the assistant; exact step-by-step instructions provided (paste all → Run → verify via Table Editor + `pg_policies` count of 22; safe to re-run).
- Migration content: six tables in FK order (profiles, agencies, listings, listing_images, favorites, inquiries); profiles before `is_admin()`; 22 RLS policies, 34 grants, 4 triggers, 7 SECURITY DEFINER functions (`SET search_path = ''`, qualified names, EXECUTE revoked from PUBLIC/anon); 2 agency views. Confirmed Supabase-compatible: `auth.users` FK, `auth.uid()`/`auth.role()`, `anon`/`authenticated` grants, `on_auth_user_created` trigger creatable as `postgres` role, `gen_random_uuid()` native, views owner-rights by design with explicit grants for PostgREST.
- **Agency privacy:** anon has no grant/policy on `agencies` base table; `public_agencies` view exposes only id, name, description, logo_url, verification_status; `agencies_with_access` masks email/phone unless viewer owns the agency or is admin (owner-runs-view chosen over `security_invoker` to preserve anon reads).
- No self-elevation: `role`, `status`, `is_verified`, `verification_status` excluded from user UPDATE grants + trigger-guarded; moderation via two admin-gated functions; profiles' `user_id` unwritable.
- **First Super Admin (info@sdico-sa.com): manual two-step promotion** — verify query returns exactly one row, then run promotion `UPDATE`; signup trigger creates profile as `buyer`; account created via Auth → Users or app signup. No credentials/keys/secrets in memory or code, ever.
- Legacy debt (blocking): publishable key once pasted into Supabase `url` field (rotation = D1); GitHub token in localStorage feature to be deleted; XSS vectors; client-declared admin; public `admin.html`.
- Target stack: React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links (D5), SEO (hreflang, JSON-LD, sitemaps), `/admin` route guard (UX only; RLS is real security).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs, no backend architecture changes.
- Stability: app entry must not import anything that can throw at module-load time; bad env degrades to badge state, not blank page.
- Sign-in is a UI mock — no Supabase auth wired yet. List Property saves to browser storage only, with a note that publishing awaits DB connection.

## Open questions & assumptions

- Blockers: **D1** key rotation; **D9** admin promotion SQL drafted, pending owner execution. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 public-read vs signed-URL bucket, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host/network, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- Runtime verification of policies/views/triggers only after owner applies migration in dashboard; assistant must never execute anything against either database.
- RLS on legacy Supabase tables never audited; legacy `seller_listings` contents unread; legacy-table/new-schema compatibility unaddressed.
- Browser-storage submissions need a migration path once DB connects; sample/Pexels data to be replaced by Supabase data.
- **Next step once owner confirms migration applied: wire real sign-in/sign-up in the app against the new schema.**
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.