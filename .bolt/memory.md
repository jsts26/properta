# Project memory

## Product intent & audience

- **Properta / Properta Finder AI (DOM Real Estate)**: real estate listings platform for North Macedonia; AI-powered React + Supabase platform.
- Audiences: buyers/renters, sellers (submit listings for review), agents/agencies, admins (moderation/publishing).
- Homepage v1 live: nav, hero, working search → filtered listings grid, featured cards, stats strip, popular cities (Skopje, Ohrid, Tetovo, Gostivar), agencies, footer.

## Brand personality & voice

- Trustworthy, professional, local-market oriented; phone/WhatsApp/Viber-first contact culture (MK).
- Locked visual tone: "Premium Modern" — deep navy, champagne gold, ivory/white.

## Visual design & UX direction

- **Palette:** deep navy primary, champagne gold accent, ivory/white backgrounds.
- Search bar: rent/buy toggle (live counts), city, property type, min/max price; no-results state + reset.
- Selects: native `<select>` in wrapper with Lucide chevron set to `pointer-events: none` (avoid `background-image` arrows — broke dropdowns before).
- Sign-in and List Property are modal flows (navy/gold, rounded cards, gold primary buttons; close on Escape/backdrop); List Property has image upload w/ preview (max 4), per-field localized validation errors.
- Icons: Lucide React; images via Pexels URLs; components in `src/`, styles in `src/App.css`.
- i18n: mk (default), sq, en, ar; Cairo font for Arabic; full RTL with auto-flipping icons; language persisted.
- Connection badge (connected/config-missing/failed) never blocks rendering or reveals env values.

## Decisions, constraints & rationale

- **Owner-mandated: owner's own Supabase project exclusively — Bolt Database forbidden** (no client imports, packages, env vars). Shared client `src/lib/supabase.js` reads exactly `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` from `.env.local`; missing config → localized error, never a Bolt reference. No table creation or project changes without approval.
- **Migration rewritten cleanly from scratch at `supabase/tmp/001_initial_schema.sql`** (platform blocked writing to `supabase/migrations/`; will pass exact SQL through the migration tool on approval). NOT executed anywhere; awaits owner approval. Earlier draft at `supabase/migrations/001_initial_schema.sql` superseded.
- New migration content: six tables in FK order (profiles, agencies, listings, listing_images, favorites, inquiries); profiles before `is_admin()`; 22 RLS policies, 34 grants, 4 triggers, 7 SECURITY DEFINER functions (all with `SET search_path = ''`, fully qualified names, EXECUTE revoked from PUBLIC/anon); 2 agency views.
- **Agency privacy:** anon has no grant/policy on `agencies` base table; public `public_agencies` view exposes only id, agency_name, description, logo_url, verification_status (no owner_id/email/phone); authenticated `agencies_with_access` view masks email/phone to NULL unless viewer owns the agency or is admin (owner-runs-view design chosen after `security_invoker` would break anon reads).
- No self-elevation: `role`, `status`, `is_verified`, `verification_status` excluded from user UPDATE grants + trigger-guarded; moderation only via two admin-gated functions; profiles' `user_id` unwritable; users update own name/phone/language.
- **First Super Admin promotion (info@sdico-sa.com) stays manual**, fully commented in migration; no user promoted yet. No credentials/keys/secrets in file or memory.
- Validated with pglast (real PostgreSQL grammar): 119 statements, zero syntax errors; dependency order and protected-column grants checked programmatically. **Not runtime-tested** — policy/view/trigger behavior unproven until applied to a staging instance.
- Legacy debt (blocking): publishable key once pasted into Supabase `url` field (rotation = D1); GitHub token in localStorage feature to be deleted; XSS vectors; client-declared admin; public `admin.html`. No such values may ever appear in memory or code.
- Target stack: React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links (D5), SEO (hreflang, JSON-LD, sitemaps), `/admin` route guard (UX only; RLS is real security).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs.
- Stability: app entry must not import anything that can throw at module-load time; bad env degrades to badge state, not blank page.
- Sign-in is a UI mock — no Supabase auth wired yet. List Property saves to browser storage only, with a note that publishing awaits DB connection.

## Open questions & assumptions

- Blockers: **D1** key rotation; **D9** admin identity → promotion steps drafted, awaiting owner approval of the whole migration. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 public-read vs signed-URL bucket, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host/network, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- Application method: Supabase migration tool vs dashboard SQL editor; runtime verification (ideally staging) still needed after application.
- RLS on legacy Supabase tables never audited; legacy `seller_listings` contents unread; legacy-table/new-schema compatibility unaddressed.
- Browser-storage submissions need a migration path once DB connects; sample/Pexels data to be replaced by Supabase data.
- After migration approval, auth wiring is the next implied step.
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.