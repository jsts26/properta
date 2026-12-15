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

- **Backend is the owner's independent Supabase project "properta-finder-ai" — Bolt Database forbidden** (no client imports, packages, env vars, Bolt migration tool, or any execution against either DB). Shared client `src/lib/supabase.js` reads exactly `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env.local`; missing config → localized error, never a Bolt reference. No project changes without approval.
- **Migration path decided:** reviewed SQL at `supabase/tmp/001_initial_schema.sql`; owner applies **manually via Supabase Dashboard → SQL Editor** (paste all → Run → verify via Table Editor + `pg_policies` count of 22; safe to re-run).
- Migration content: six tables in FK order (profiles, agencies, listings, listing_images, favorites, inquiries); profiles before `is_admin()`; 22 RLS policies, 4 triggers, 7 SECURITY DEFINER functions (`SET search_path = ''`, qualified names), 2 agency views; Supabase-compatible throughout.
- **Least-privilege revision (owner-requested, latest turn):** new section 8 revokes ALL from `PUBLIC, anon, authenticated` on all tables/views/functions *before* re-granting, because Supabase default table-level DML grants to anon/authenticated would bypass column-level restrictions; EXECUTE revoked from PUBLIC (PostgreSQL default) then re-granted deliberately; trigger functions get no direct EXECUTE. Column grants: `profiles` UPDATE limited to non-role fields; `agencies` base table has zero anon grants (public uses `public_agencies` view); `listings.status`/`is_verified` and `agencies.verification_status` absent from all user column grants; `service_role` re-granted full DML on all six tables (needed for edge functions; bypasses RLS but not grants). Views re-granted after revocation (public view: anon+authenticated; private-contact view: authenticated only).
- **session_user = 'postgres' trigger fix verified for Supabase:** dashboard SQL Editor connects as `postgres` superuser (unaffected by revocations); API traffic runs as `authenticator`, so app users can never reach that path. Retained in file.
- **Super Admin bootstrap (info@sdico-sa.com):** 3-step manual SQL Editor procedure in file section 9 — create/verify account, run promotion UPDATE (passes trigger via postgres session), confirm role. Signup trigger creates profiles as `buyer`. No credentials/keys/secrets in memory or code, ever.
- **Edit-process lesson:** scripted edits to the SQL file mangled `$$` dollar-quote tags; visual/grep checks contradicted the parser. Rule: after editing trigger/function bodies, always re-validate with pglast (parser is authoritative).
- Agency privacy: anon has no grant on `agencies` base table; `public_agencies` view exposes only safe columns; `agencies_with_access` masks email/phone unless owner/admin (security_invoker).
- No self-elevation: `role`, `status`, `is_verified`, `verification_status` excluded from user UPDATE grants + trigger-guarded; moderation via two admin-gated functions; profiles' `user_id` unwritable.
- Legacy debt (blocking): publishable key once pasted into Supabase `url` field (rotation = D1); GitHub token in localStorage feature to be deleted; XSS vectors; client-declared admin; public `admin.html`.
- Target stack: React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links, SEO (hreflang, JSON-LD, sitemaps), `/admin` route guard (UX only; RLS is real security).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs, no backend architecture changes.
- Stability: app entry must not import anything that can throw at module-load time; bad env degrades to badge state, not blank page.
- Sign-in is a UI mock — no Supabase auth wired yet. List Property saves to browser storage only, with a note that publishing awaits DB connection.
- **Owner review discrepancy (noted):** owner claimed the SQL file still referenced Bolt Database; a search found zero Bolt references (file already names properta-finder-ai / Supabase SQL Editor). Possibly a stale export on owner's side — confirm which file version owner reviewed if it resurfaces.

## Open questions & assumptions

- Blockers: **D1** key rotation; **D9** admin promotion — least-privilege SQL revision complete (141 statements, pglast clean), pending owner execution. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 bucket policy, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- Runtime verification of policies/views/triggers/grants only after owner applies migration in dashboard (verify `pg_policies` = 22; also verify revocations landed, e.g. anon has no grants on `agencies` base table).
- RLS on legacy Supabase tables never audited; legacy `seller_listings` contents unread; legacy-table/new-schema compatibility unaddressed.
- Browser-storage submissions need a migration path once DB connects; sample/Pexels data to be replaced by Supabase data.
- **Next step once owner confirms migration applied: wire real sign-in/sign-up in the app against the new schema.**
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.