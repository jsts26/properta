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
- Signed-in navbar: user chip + dropdown (Admin panel entry for DB admins only, gold "Admin" badge, Sign out); logical positioning so RTL works automatically.
- Icons: Lucide React; images via Pexels URLs; components in `src/`, styles in `src/App.css`.
- i18n: mk (default), sq, en, ar; Cairo font for Arabic; full RTL with auto-flipping icons; language persisted.
- Connection badge (connected/config-missing/failed) never blocks rendering or reveals env values.

## Decisions, constraints & rationale

- **Backend is the owner's independent Supabase project "properta-finder-ai" — Bolt Database forbidden** (no client imports, packages, env vars, Bolt migration tool, or execution against either DB). Shared client `src/lib/supabase.js` reads exactly the two `VITE_SUPABASE_*` variable names from `.env.local`; missing config → localized error, never a Bolt reference.
- **Standing directive (owner): STOP editing/executing SQL schema. Frontend integration is read-only toward the DB; no key/secret exposure.**
- **Auth is real (build-verified):** `src/lib/auth.js` wraps `signInWithPassword`/`signUp`/sign-out with error code mapping → localized UI errors. Sign-up stores name in metadata; DB trigger fills profile row — **frontend never inserts profiles**. Admin flag **only** from `profile.role === 'admin'` in DB. Email-confirmation handled with localized "check your email" notice.
- **Env status:** `.env.local` exists per owner screenshot, but sandbox can't read it; definitive test = connection badge / working sign-in in preview. Declined owner-side "paste values into temp file" workaround per no-secrets rule.
- **DB schema (from applied `supabase/tmp/001_initial_schema.sql`; direct DB inspection forbidden):** `listings` has all form fields incl. `transaction_type`, `property_type`, `city`, `neighborhood`, `address`, `price_eur` (required, ≥0), `price_mkd`, `area_sqm`, `bedrooms`, `bathrooms`, `agency_id`; defaults `status='pending'`, `is_verified=false` — new listings auto-pending, published only by admin. `listing_images` FK `listing_id` ON DELETE CASCADE + `sort_order` with composite index.
- **RLS/grants verified in schema:** public SELECT published-only; authenticated see own + published; admin all. INSERT column-restricted (excludes `status`/`is_verified`). UPDATE/DELETE owner-or-admin. Favorites require auth. Least-privilege revision complete (revoke-then-grant, `agencies` zero anon grants via `public_agencies` view). pglast-validated; always re-validate trigger/function bodies after edits (dollar-quote mangling lesson).
- **Read-only audit findings:** listings grid/search/cities/partners read from `LISTINGS` constant in `src/data.js` (sample Pexels data). `PropertyCard` uses display-style field names (`mode/type/place/rooms`) — needs mapping layer to DB names. List Property form writes only to localStorage (`properta-submissions`), images stored locally as base64. No Storage bucket or policies exist in schema — `listing-images` bucket must be created manually by owner. No property-details page (cards link to `#listing-id` stub). Dead code `src/supabase-test.js` flagged.
- RLS is the real security guard; `/admin` route guard is UX only. No self-elevation paths.
- Legacy debt (blocking): publishable key once pasted into Supabase `url` field (**D1 rotation still required**); GitHub token in localStorage feature to be deleted; XSS vectors; public `admin.html`.
- Target stack: React + TS; Supabase DB/Auth/Storage/RLS; repo `jsts26/properta`, branch `properta-ai-development`; AI via local Ollama behind Edge Function proxy (`ai-proxy`); AI outputs editable, never auto-published.
- MK requirements: MKD/EUR dual pricing (EUR canonical), legal-status fields, ZASNZ/GDPR consent, Viber deep links, SEO (hreflang, JSON-LD, sitemaps).
- Build constraints honored: no `package.json`/`vite.config.js` changes, legacy files untouched, no paid APIs, no backend architecture changes.
- Stability: app entry must not import anything that can throw at module-load time; bad env degrades to badge state, not blank page.
- No credentials/keys/secrets in memory or code, ever.

## Open questions & assumptions

- **Agreed execution plan (owner asked for review; plan proposed, awaiting approval):** 1) wire listings grid to `listings` queries + field mapping (keep sample data as fallback); 2) connect List Property INSERT (requires login, "pending review" message); 3) Storage — owner creates `listing-images` bucket manually, then wire uploads → `listing_images`; 4) property-details page; 5) favorites; 6) Admin panel (review/publish).
- **Risks noted:** empty grid until listings published; image upload fails before bucket exists; `price_eur` required + `city` constrained; legacy localStorage submissions need migration path; favorites need auth.
- **Supabase config to confirm:** "Confirm email" toggle — app handles both states.
- **D1** key rotation still outstanding. D2 (default locale mk) de facto confirmed; explicit sign-off pending.
- D3 map provider, D4 bucket policy, D6 captcha, D7 watermarks, D8 currency default, D10 Ollama host, D11 agency accounts at launch, D12 fate of legacy `admin.html`/`account.html` — open.
- RLS on legacy Supabase tables never audited; legacy `seller_listings` contents unread; legacy/new-schema compatibility unaddressed.
- UI interactions verified by code review and passing builds only; manual click-through by owner still recommended.