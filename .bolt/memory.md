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
- Signed-in navbar: user chip + dropdown (Admin panel entry for DB admins only, gold "Admin" badge, Sign out); uses logical positioning so RTL works automatically.
- Icons: Lucide React; images via Pexels URLs; components in `src/`, styles in `src/App.css`.
- i18n: mk (default), sq, en, ar; Cairo font for Arabic; full RTL with auto-flipping icons; language persisted.
- Connection badge (connected/config-missing/failed) never blocks rendering or reveals env values.

## Decisions, constraints & rationale

- **Backend is the owner's independent Supabase project "properta-finder-ai" — Bolt Database forbidden** (no client imports, packages, env vars, Bolt migration tool, or execution against either DB). Shared client `src/lib/supabase.js` reads exactly the two `VITE_SUPABASE_*` variable names from `.env.local`; missing config → localized error, never a Bolt reference.
- **Standing directive (owner): STOP editing/executing SQL schema. Frontend integration is read-only toward the DB; no key/secret exposure.**
- **Auth is now real (implemented, build-verified):** `src/lib/auth.js` wraps `signInWithPassword` / `signUp` / sign-out with error code mapping (wrong password, unconfirmed email, rate limit, already registered, weak password) → localized UI errors. Sign-up stores name in user metadata; the DB profile-creation trigger fills the profile row — **frontend never inserts profiles** (no duplicates). App fetches the user's `public.profiles` row after login; admin flag comes **only** from `profile.role === 'admin'` in the DB, never client-declared. Email-confirmation handled (localized "check your email" notice).
- **Env status:** `.env.local` exists per owner screenshot with both variable names, but sandbox can't read it; definitive test = connection badge / working sign-in in the preview. Declined owner-side "paste values into temp file" workaround per no-secrets rule.
- **Remaining mock areas:** listings grid uses sample data; List Property saves to browser storage only. Dead code `src/supabase-test.js` flagged for cleanup.
- Least-privilege SQL revision complete: revoke-then-grant, column-level grants exclude role/status, `agencies` zero anon grants (public uses `public_agencies` view), `service_role` full DML. pglast-validated.
- **Edit-process lesson:** scripted edits mangled `$$` dollar-quote tags while visual checks passed — always re-validate trigger/function bodies with pglast after edits.
- RLS is the real security guard; `/admin` route guard is UX only. No self-elevation paths (trigger-guarded role fields).
- Legacy debt (blocking): publishable key once pasted into Supabase `url` field (**D1 rotation still required**); GitHub token in localStorage feature to be deleted; XSS vectors; public `admin.html`.
- Target stack: React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links, SEO (hreflang, JSON-LD, sitemaps).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs, no backend architecture changes.
- Stability: app entry must not import anything that can throw at module-load time; bad env degrades to badge state, not blank page.
- No credentials/keys/secrets in memory or code, ever.

## Open questions & assumptions

- **Next steps:** owner to verify live sign-up/sign-in in the preview (fresh email, confirm if enabled, check user chip + Admin badge for the designated admin account); then replace sample listings with `listings` queries; connect List Property modal to real inserts; wire the Admin panel destination.
- **Supabase config to confirm:** "Confirm email" toggle in Auth providers — app handles both states, owner's choice.
- **D1** key rotation still outstanding. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 bucket policy, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- RLS on legacy Supabase tables never audited; legacy `seller_listings` contents unread; legacy-table/new-schema compatibility unaddressed.
- Browser-storage submissions need a migration path once real inserts are wired; sample/Pexels data to be replaced by Supabase data.
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.