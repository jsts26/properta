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

- **Backend is the owner's independent Supabase project "properta-finder-ai" — Bolt Database forbidden** (no client imports, packages, env vars, Bolt migration tool, or any execution against either DB). Shared client `src/lib/supabase.js` reads exactly the two `VITE_SUPABASE_*` variable names from `.env.local`; missing config → localized error, never a Bolt reference.
- **Current standing directive (owner): schema migration applied and admin verified. STOP editing SQL migration files; do not execute or modify any database schema. Frontend integration inspection only, read-only, no key/secret exposure.**
- **Env file status:** owner confirmed via screenshot that `.env.local` exists in project root with both required variable names. However, the sandbox shell cannot see the file or the variables, so runtime verification from the assistant's side is impossible. Definitive end-to-end test = connection badge showing "connected" in the running preview (the app is the actual consumer of these variables). Client code confirmed compatible via read-only inspection (defensive construction, `isConfigured` flag, no Bolt references). Assistant declined the owner-side "paste values into a temp file" workaround per no-secrets-exposure rule.
- **Frontend integration status:** listings grid uses sample data, sign-in is a UI mock, List Property saves to browser storage only. Dead code `src/supabase-test.js` flagged for cleanup.
- Least-privilege SQL revision complete: revoke-then-grant pattern, column-level grants exclude role/status fields, `agencies` table zero anon grants (public uses `public_agencies` view), `service_role` full DML for edge functions. pglast-validated.
- **Edit-process lesson:** scripted edits to SQL mangled `$$` dollar-quote tags while visual checks passed. Rule: after editing trigger/function bodies, re-validate with pglast.
- RLS is the real security guard; `/admin` route guard is UX only. No self-elevation paths (trigger-guarded role fields).
- Legacy debt (blocking): publishable key once pasted into Supabase `url` field (**D1 rotation still required**); GitHub token in localStorage feature to be deleted; XSS vectors; client-declared admin; public `admin.html`.
- Target stack: React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links, SEO (hreflang, JSON-LD, sitemaps).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs, no backend architecture changes.
- Stability: app entry must not import anything that can throw at module-load time; bad env degrades to badge state, not blank page.
- No credentials/keys/secrets in memory or code, ever.

## Open questions & assumptions

- **Next step:** owner to check connection badge in the running preview as the definitive connectivity test; then wire real sign-in/sign-up against the new schema; replace sample listings with `listings` queries; connect List Property modal to real inserts. Awaiting owner go-ahead.
- **D1** key rotation still outstanding. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 bucket policy, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- RLS on legacy Supabase tables never audited; legacy `seller_listings` contents unread; legacy-table/new-schema compatibility unaddressed.
- Browser-storage submissions need a migration path once DB connects; sample/Pexels data to be replaced by Supabase data.
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.