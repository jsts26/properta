/*
# 001 — Initial schema for Properta Finder AI (owner's independent Supabase project)

## 1. Purpose
Creates the six core tables for the Properta Finder AI real estate platform
(North Macedonia) on the owner's own Supabase PostgreSQL project:
profiles, agencies, listings, listing_images, favorites, inquiries.

## 2. Tables
- `profiles` — one row per auth user; `user_id` references `auth.users(id)`;
  `role` is buyer | seller | agency | admin; `preferred_language` is mk | sq | en | ar.
- `agencies` — agency records owned by a user; `verification_status` is
  unverified | pending | verified | rejected.
- `listings` — property listings; `transaction_type` rent | sale;
  `property_type` apartment | house | office | shop | land;
  `status` draft | pending | published | rejected | archived;
  EUR canonical (`price_eur` NOT NULL) with MKD companion (`price_mkd`).
- `listing_images` — images per listing, ordered by `sort_order`.
- `favorites` — user's saved listings, unique per (user, listing).
- `inquiries` — contact messages on listings; `sender_id` nullable for guests.

## 3. Security model
- RLS enabled on every table; separate SELECT/INSERT/UPDATE/DELETE policies.
- Explicit REVOKEs first (section 8): Supabase's default privileges grant
  `anon` and `authenticated` broad table-level DML on `public` tables.
  This migration strips default privileges from PUBLIC, anon, and
  authenticated on every table, view, and function IT CREATES OR NAMES in
  this file (the six tables, two views, and eight functions in sections
  0-8) BEFORE applying least-privilege column-level grants. It does NOT
  revoke privileges on other pre-existing objects in the public schema.
  `postgres` (the dashboard SQL Editor session) is the OWNER of the tables
  this migration creates: owners implicitly hold all privileges on their
  own tables and are exempt from RLS unless FORCE RLS is set, so it needs
  no grants.
- Public (anon) access ONLY through:
  * listings: SELECT where status = 'published'
  * listing_images: SELECT where parent listing is published
  * inquiries: INSERT on published listings only
  * agencies: ONLY via the `public_agencies` view (id, agency_name, description,
    logo_url, verification_status) — no owner_id, email or phone.
- Signed-in users read agency private contact details (email, phone) ONLY for
  agencies they own or if they are admins, via `agencies_with_access`.
- Users cannot change their own role, listing status, listing verification, or
  agency verification status: enforced by column-level GRANTs + SECURITY DEFINER
  triggers with explicit authorization checks.
- Admin moderation happens only through `admin_moderate_listing` and
  `admin_set_agency_verification`, both admin-gated.
- All SECURITY DEFINER functions use `SET search_path = ''` with fully
  qualified object names, and EXECUTE is revoked from PUBLIC/anon.

## 4. First Super Admin (manual, NOT executed by this migration)
After this migration is applied and info@sdico-sa.com has signed up once,
the project owner runs a two-step verification + promotion SQL in the
Supabase dashboard SQL Editor (provided as a comment at the end of this file).
This migration never promotes any account.

Why the promotion works from the SQL Editor without weakening security:
the role-guard triggers accept a database session whose `session_user` is
`postgres` — the role the SQL Editor always connects as. `session_user` is
fixed by the server at connection time and CANNOT be set or spoofed by any
API client: every request through the Supabase Data API (PostgREST) runs on
a pooled connection whose session_user is `authenticator`, regardless of the
JWT presented. Only someone holding the owner's dashboard/database
credentials can ever present `session_user = 'postgres'`.

## 5. Notes
- No existing tables are modified; nothing is dropped or deleted.
- Idempotent WITHIN LIMITS: IF NOT EXISTS / DROP ... IF EXISTS make the
  file safe to re-run only against a database where these objects either
  do not exist or already match this exact structure. CREATE TABLE
  IF NOT EXISTS does NOT reconcile an existing table that has a DIFFERENT
  structure — if any of these tables already exist under another shape,
  review and reconcile manually before re-running.
- Atomic: the whole file is wrapped in an explicit BEGIN/COMMIT — the
  Supabase SQL Editor runs statements in autocommit by default, so this
  guarantees either the entire schema is created or nothing is.
- Targets the owner's independent Supabase PostgreSQL project
  (project: properta-finder-ai; auth schema, auth.uid(), auth.role());
  standard Supabase platform features only. This project does NOT use
  Bolt Database — no Bolt tools, imports, or migration runners are involved.
*/

BEGIN;

-- ============================================================
-- 0. PROFILES (created FIRST — all functions depend on it)
-- ============================================================

CREATE TABLE IF NOT EXISTS public.profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  role text NOT NULL DEFAULT 'buyer'
    CHECK (role IN ('buyer', 'seller', 'agency', 'admin')),
  preferred_language text
    CHECK (preferred_language IN ('mk', 'sq', 'en', 'ar'))
    NOT NULL DEFAULT 'mk',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- 1. SHARED HELPERS
-- ============================================================

-- Server-side admin check. EXECUTE granted to authenticated only.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE user_id = auth.uid()
      AND role = 'admin'
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- Maintains updated_at on listings.
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

-- ============================================================
-- 2. PROFILES: trigger + policies
-- ============================================================

-- Auto-create a profile (role buyer) for every new auth user.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, phone, role, preferred_language)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', ''),
    'buyer',
    COALESCE(NEW.raw_user_meta_data ->> 'preferred_language', 'mk')
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Block role changes unless done by an admin, the service role, or the
-- project owner's own dashboard/database session (session_user = postgres).
-- session_user is set by the server when the connection is established and
-- cannot be influenced by any Data API request: PostgREST pools connections
-- that log in as the 'authenticator' role, so an API client can never make
-- this condition true. It admits only direct owner-controlled sessions
-- (dashboard SQL Editor, psql with owner credentials).
CREATE OR REPLACE FUNCTION public.enforce_profile_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF auth.role() = 'service_role'
       OR session_user = 'postgres'
       OR public.is_admin() THEN
      RETURN NEW;
    END IF;
    RAISE EXCEPTION 'Role changes require an administrator';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_enforce_role ON public.profiles;
CREATE TRIGGER profiles_enforce_role
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.enforce_profile_role();

-- Policies: own row; admins read all.
DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own" ON public.profiles
FOR SELECT TO authenticated
USING (user_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own" ON public.profiles
FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid() AND role = 'buyer');

-- Buyers, sellers and agency users may update their own contact fields.
-- role is protected by the trigger above and by column grants (section 8).
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles
FOR UPDATE TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- ============================================================
-- 3. AGENCIES
-- ============================================================

CREATE TABLE IF NOT EXISTS public.agencies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  agency_name text NOT NULL,
  description text,
  phone text,
  email text,
  logo_url text,
  verification_status text NOT NULL DEFAULT 'unverified'
    CHECK (verification_status IN ('unverified', 'pending', 'verified', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_agencies_owner ON public.agencies(owner_id);

ALTER TABLE public.agencies ENABLE ROW LEVEL SECURITY;

-- Private access helper: owner or admin gets private contact details.
CREATE OR REPLACE FUNCTION public.agency_private_access(p_owner uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT p_owner = auth.uid() OR public.is_admin();
$$;

REVOKE EXECUTE ON FUNCTION public.agency_private_access(uuid) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.agency_private_access(uuid) FROM anon;
GRANT EXECUTE ON FUNCTION public.agency_private_access(uuid) TO authenticated;

-- Policies on the base table: only the owner and admins reach it
-- (authenticated only — anon has NO grant and NO policy on this table).
DROP POLICY IF EXISTS "agencies_select_owner" ON public.agencies;
CREATE POLICY "agencies_select_owner" ON public.agencies
FOR SELECT TO authenticated
USING (owner_id = auth.uid() OR public.is_admin());

-- Only agency-role users (or admins) may create agency records,
-- and they cannot set verification_status (column grant, section 8).
DROP POLICY IF EXISTS "agencies_insert_agency_role" ON public.agencies;
CREATE POLICY "agencies_insert_agency_role" ON public.agencies
FOR INSERT TO authenticated
WITH CHECK (
  owner_id = auth.uid()
  AND EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.user_id = auth.uid()
      AND p.role IN ('agency', 'admin')
  )
);

DROP POLICY IF EXISTS "agencies_update_own" ON public.agencies;
CREATE POLICY "agencies_update_own" ON public.agencies
FOR UPDATE TO authenticated
USING (owner_id = auth.uid() OR public.is_admin())
WITH CHECK (owner_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "agencies_delete_own" ON public.agencies;
CREATE POLICY "agencies_delete_own" ON public.agencies
FOR DELETE TO authenticated
USING (owner_id = auth.uid() OR public.is_admin());

-- PUBLIC DIRECTORY VIEW (anon-safe): no owner_id, no email, no phone.
-- Runs with view-owner rights BY DESIGN: it exposes only a fixed, non-sensitive
-- column set from every agency so anon visitors (who have no base-table grant)
-- can browse the public directory. RLS on the base table is not weakened:
-- anon still cannot read the base table directly.
CREATE OR REPLACE VIEW public.public_agencies
AS
  SELECT id, agency_name, description, logo_url, verification_status
  FROM public.agencies;

-- AUTHENTICATED VIEW: directory columns for ALL agencies; private contact
-- details (email, phone) are masked to NULL unless the viewer is the agency
-- owner or an admin. Runs with view-owner rights so it can see all rows,
-- while the masking CASE guarantees values never leave the database for
-- non-privileged viewers.
CREATE OR REPLACE VIEW public.agencies_with_access
AS
  SELECT
    a.id,
    a.agency_name,
    a.description,
    a.logo_url,
    a.verification_status,
    CASE WHEN public.agency_private_access(a.owner_id) THEN a.email END AS email,
    CASE WHEN public.agency_private_access(a.owner_id) THEN a.phone END AS phone,
    public.agency_private_access(a.owner_id) AS has_private_access
  FROM public.agencies a;

GRANT SELECT ON public.public_agencies TO anon, authenticated;
GRANT SELECT ON public.agencies_with_access TO authenticated;

-- Admin-only verification changes (users have no grant on that column).
CREATE OR REPLACE FUNCTION public.admin_set_agency_verification(
  p_agency_id uuid,
  p_status text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Only administrators can change verification status';
  END IF;
  IF p_status NOT IN ('unverified', 'pending', 'verified', 'rejected') THEN
    RAISE EXCEPTION 'Invalid verification status';
  END IF;
  UPDATE public.agencies
  SET verification_status = p_status
  WHERE id = p_agency_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_set_agency_verification(uuid, text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.admin_set_agency_verification(uuid, text) FROM anon;
GRANT EXECUTE ON FUNCTION public.admin_set_agency_verification(uuid, text) TO authenticated;

-- ============================================================
-- 4. LISTINGS
-- ============================================================

CREATE TABLE IF NOT EXISTS public.listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  agency_id uuid REFERENCES public.agencies(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text,
  transaction_type text NOT NULL CHECK (transaction_type IN ('rent', 'sale')),
  property_type text NOT NULL
    CHECK (property_type IN ('apartment', 'house', 'office', 'shop', 'land')),
  city text NOT NULL,
  neighborhood text,
  address text,
  price_eur numeric(12,2) NOT NULL CHECK (price_eur >= 0),
  price_mkd numeric(14,2) CHECK (price_mkd >= 0),
  area_sqm numeric(8,2) CHECK (area_sqm > 0),
  bedrooms integer CHECK (bedrooms >= 0),
  bathrooms integer CHECK (bathrooms >= 0),
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('draft', 'pending', 'published', 'rejected', 'archived')),
  is_verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_listings_status_type ON public.listings(status, transaction_type);
CREATE INDEX IF NOT EXISTS idx_listings_city ON public.listings(city);
CREATE INDEX IF NOT EXISTS idx_listings_owner ON public.listings(owner_id);
CREATE INDEX IF NOT EXISTS idx_listings_price_eur ON public.listings(price_eur);

ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;

DROP TRIGGER IF EXISTS listings_touch_updated_at ON public.listings;
CREATE TRIGGER listings_touch_updated_at
BEFORE UPDATE ON public.listings
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Owners can never publish or verify; admins, the service role, and the
-- project owner's own dashboard session (session_user = postgres) can.
-- As with enforce_profile_role, no API client can spoof session_user.
CREATE OR REPLACE FUNCTION public.enforce_listing_status()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.role() = 'service_role' OR session_user = 'postgres' THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    IF NOT public.is_admin() AND NEW.status NOT IN ('draft', 'pending') THEN
      RAISE EXCEPTION 'Only administrators can publish listings';
    END IF;
    IF NOT public.is_admin() AND NEW.is_verified THEN
      RAISE EXCEPTION 'Only administrators can verify listings';
    END IF;
    RETURN NEW;
  END IF;

  IF (NEW.status IS DISTINCT FROM OLD.status)
     OR (NEW.is_verified IS DISTINCT FROM OLD.is_verified) THEN
    IF NOT public.is_admin() THEN
      RAISE EXCEPTION 'Only administrators can change listing status or verification';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS listings_enforce_status ON public.listings;
CREATE TRIGGER listings_enforce_status
BEFORE INSERT OR UPDATE ON public.listings
FOR EACH ROW EXECUTE FUNCTION public.enforce_listing_status();

-- Public visitors: published only (policy does not call is_admin for anon).
DROP POLICY IF EXISTS "listings_select_anon" ON public.listings;
CREATE POLICY "listings_select_anon" ON public.listings
FOR SELECT TO anon
USING (status = 'published');

DROP POLICY IF EXISTS "listings_select_authenticated" ON public.listings;
CREATE POLICY "listings_select_authenticated" ON public.listings
FOR SELECT TO authenticated
USING (
  status = 'published'
  OR owner_id = auth.uid()
  OR public.is_admin()
);

DROP POLICY IF EXISTS "listings_insert_own" ON public.listings;
CREATE POLICY "listings_insert_own" ON public.listings
FOR INSERT TO authenticated
WITH CHECK (
  owner_id = auth.uid()
  AND (
    agency_id IS NULL
    OR EXISTS (
      SELECT 1 FROM public.agencies a
      WHERE a.id = listings.agency_id
        AND a.owner_id = auth.uid()
    )
  )
);

-- WITH CHECK re-validates agency ownership so an owner cannot re-point
-- a listing at another user's agency on update.
DROP POLICY IF EXISTS "listings_update_own" ON public.listings;
CREATE POLICY "listings_update_own" ON public.listings
FOR UPDATE TO authenticated
USING (owner_id = auth.uid() OR public.is_admin())
WITH CHECK (
  (owner_id = auth.uid() OR public.is_admin())
  AND (
    agency_id IS NULL
    OR EXISTS (
      SELECT 1 FROM public.agencies a
      WHERE a.id = listings.agency_id
        AND (a.owner_id = auth.uid() OR public.is_admin())
    )
  )
);

DROP POLICY IF EXISTS "listings_delete_own" ON public.listings;
CREATE POLICY "listings_delete_own" ON public.listings
FOR DELETE TO authenticated
USING (owner_id = auth.uid() OR public.is_admin());

-- Sanctioned admin moderation path (status + verification).
CREATE OR REPLACE FUNCTION public.admin_moderate_listing(
  p_listing_id uuid,
  p_status text,
  p_verified boolean DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Only administrators can moderate listings';
  END IF;
  IF p_status NOT IN ('draft', 'pending', 'published', 'rejected', 'archived') THEN
    RAISE EXCEPTION 'Invalid listing status';
  END IF;
  UPDATE public.listings
  SET status = p_status,
      is_verified = COALESCE(p_verified, is_verified)
  WHERE id = p_listing_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_moderate_listing(uuid, text, boolean) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.admin_moderate_listing(uuid, text, boolean) FROM anon;
GRANT EXECUTE ON FUNCTION public.admin_moderate_listing(uuid, text, boolean) TO authenticated;

-- ============================================================
-- 5. LISTING IMAGES
-- ============================================================

CREATE TABLE IF NOT EXISTS public.listing_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_listing_images_listing
  ON public.listing_images(listing_id, sort_order);

ALTER TABLE public.listing_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "listing_images_select_anon" ON public.listing_images;
CREATE POLICY "listing_images_select_anon" ON public.listing_images
FOR SELECT TO anon
USING (
  EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND l.status = 'published'
  )
);

DROP POLICY IF EXISTS "listing_images_select_authenticated" ON public.listing_images;
CREATE POLICY "listing_images_select_authenticated" ON public.listing_images
FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND (l.status = 'published' OR l.owner_id = auth.uid() OR public.is_admin())
  )
);

DROP POLICY IF EXISTS "listing_images_insert_own" ON public.listing_images;
CREATE POLICY "listing_images_insert_own" ON public.listing_images
FOR INSERT TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND (l.owner_id = auth.uid() OR public.is_admin())
  )
);

DROP POLICY IF EXISTS "listing_images_update_own" ON public.listing_images;
CREATE POLICY "listing_images_update_own" ON public.listing_images
FOR UPDATE TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND (l.owner_id = auth.uid() OR public.is_admin())
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND (l.owner_id = auth.uid() OR public.is_admin())
  )
);

DROP POLICY IF EXISTS "listing_images_delete_own" ON public.listing_images;
CREATE POLICY "listing_images_delete_own" ON public.listing_images
FOR DELETE TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND (l.owner_id = auth.uid() OR public.is_admin())
  )
);

-- ============================================================
-- 6. FAVORITES
-- ============================================================

CREATE TABLE IF NOT EXISTS public.favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid()
    REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  listing_id uuid NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, listing_id)
);

CREATE INDEX IF NOT EXISTS idx_favorites_user ON public.favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_listing ON public.favorites(listing_id);

ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "favorites_select_own" ON public.favorites;
CREATE POLICY "favorites_select_own" ON public.favorites
FOR SELECT TO authenticated
USING (user_id = auth.uid());

DROP POLICY IF EXISTS "favorites_insert_own" ON public.favorites;
CREATE POLICY "favorites_insert_own" ON public.favorites
FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "favorites_delete_own" ON public.favorites;
CREATE POLICY "favorites_delete_own" ON public.favorites
FOR DELETE TO authenticated
USING (user_id = auth.uid());

-- ============================================================
-- 7. INQUIRIES
-- ============================================================

CREATE TABLE IF NOT EXISTS public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES public.profiles(user_id) ON DELETE SET NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_listing ON public.inquiries(listing_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_sender ON public.inquiries(sender_id);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Anyone can send an inquiry on a published listing (works logged-out).
DROP POLICY IF EXISTS "inquiries_insert_public" ON public.inquiries;
CREATE POLICY "inquiries_insert_public" ON public.inquiries
FOR INSERT TO anon, authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND l.status = 'published'
  )
  AND (sender_id IS NULL OR sender_id = auth.uid())
);

-- Readable by the sender, the listing owner, and admins.
DROP POLICY IF EXISTS "inquiries_select" ON public.inquiries;
CREATE POLICY "inquiries_select" ON public.inquiries
FOR SELECT TO authenticated
USING (
  sender_id = auth.uid()
  OR public.is_admin()
  OR EXISTS (
    SELECT 1 FROM public.listings l
    WHERE l.id = listing_id
      AND l.owner_id = auth.uid()
  )
);

-- ============================================================
-- 8. PRIVILEGES — REVOKE DEFAULTS FIRST, THEN LEAST-PRIVILEGE GRANTS
-- ============================================================
-- Supabase projects ship default privileges that grant broad table-level
-- DML to anon and authenticated on tables in `public` (and EXECUTE on
-- functions to PUBLIC). Those default table-level grants would silently
-- defeat the column-level restrictions below, because a table-level UPDATE
-- covers every column. We therefore revoke ALL first, then re-grant exactly
-- what the app needs. postgres (the dashboard SQL Editor session) is the
-- table owner on Supabase and is unaffected by any of this — the bootstrap
-- in section 9 keeps working.

-- 8.0 Strip default privileges from every table. (postgres, the owner of
--     these tables, is unaffected: owners implicitly hold all privileges.)
REVOKE ALL ON public.profiles FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.agencies FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.listings FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.listing_images FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.favorites FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.inquiries FROM PUBLIC, anon, authenticated;

-- 8.1 Functions: PostgreSQL grants EXECUTE to PUBLIC by default on every
--     new function. Revoke on ALL of them, then re-grant deliberately.
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.touch_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.enforce_profile_role() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.agency_private_access(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_set_agency_verification(uuid, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.enforce_listing_status() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_moderate_listing(uuid, text, boolean) FROM PUBLIC, anon, authenticated;

-- Trigger functions (touch_updated_at, handle_new_user, enforce_profile_role,
-- enforce_listing_status) are never called directly by clients — no EXECUTE
-- grant is given to anyone; PostgreSQL runs them via the trigger mechanism.

GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.agency_private_access(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_set_agency_verification(uuid, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_moderate_listing(uuid, text, boolean) TO authenticated;

-- 8.2 Views: re-establish clean access after the revocations above.
REVOKE ALL ON public.public_agencies FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.agencies_with_access FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.public_agencies TO anon, authenticated;
GRANT SELECT ON public.agencies_with_access TO authenticated;

-- 8.3 profiles: users can never write role or user_id (column-level grants
--     only; the earlier table-level revoke ensures these are the ONLY
--     writable columns for authenticated users).
GRANT SELECT ON public.profiles TO authenticated;
GRANT INSERT (user_id, full_name, phone, preferred_language) ON public.profiles TO authenticated;
GRANT UPDATE (full_name, phone, preferred_language) ON public.profiles TO authenticated;

-- 8.4 agencies: NO anon grant on the base table at all (public uses the
--     public_agencies view). After 8.0, anon has literally zero privileges
--     here. authenticated may SELECT the base table (RLS limits rows to
--     their own agency or, for admins, all rows) — required for
--     UPDATE ... WHERE id filters. verification_status is NOT writable by
--     users: no column grant exists for it and the table-level grant is gone.
GRANT SELECT ON public.agencies TO authenticated;
GRANT INSERT (owner_id, agency_name, description, phone, email, logo_url)
  ON public.agencies TO authenticated;
GRANT UPDATE (agency_name, description, phone, email, logo_url)
  ON public.agencies TO authenticated;
GRANT DELETE ON public.agencies TO authenticated;

-- 8.5 listings: INSERT is column-level and excludes status/is_verified
--     (a table-level INSERT grant would cover EVERY column and restore
--     write access to the protected ones). status/is_verified are therefore
--     guarded at BOTH layers: the grant list and the trigger. DELETE has
--     no columns, so a table-level grant is correct there.
GRANT SELECT ON public.listings TO anon, authenticated;
GRANT INSERT (owner_id, agency_id, title, description, transaction_type,
              property_type, city, neighborhood, address, price_eur,
              price_mkd, area_sqm, bedrooms, bathrooms)
  ON public.listings TO authenticated;
GRANT DELETE ON public.listings TO authenticated;
GRANT UPDATE (title, description, transaction_type, property_type, city, neighborhood,
              address, price_eur, price_mkd, area_sqm, bedrooms, bathrooms, agency_id)
  ON public.listings TO authenticated;

GRANT SELECT ON public.listing_images TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.listing_images TO authenticated;

GRANT SELECT, INSERT, DELETE ON public.favorites TO authenticated;

GRANT INSERT ON public.inquiries TO anon, authenticated;
GRANT SELECT ON public.inquiries TO authenticated;

-- 8.6 service_role: full DML for future edge functions (bypasses RLS, not
--     grants, so it needs explicit grants). This is the ONLY role with
--     table-wide write access. NOTE on postgres: on Supabase, the dashboard
--     SQL Editor connects as the `postgres` role, which OWNS these tables.
--     Owners implicitly hold all privileges on their tables (revocations do
--     not affect them) and are exempt from RLS unless FORCE RLS is set —
--     so the section 9 bootstrap works regardless of this section.
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.agencies TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.listings TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.listing_images TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.favorites TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.inquiries TO service_role;

COMMIT;

-- ============================================================
-- 9. FIRST SUPER ADMIN — MANUAL BOOTSTRAP (NOT EXECUTED BY THIS MIGRATION)
-- ============================================================
-- Prerequisite: info@sdico-sa.com signs up once (trigger creates the profile
-- as role 'buyer'). Then, in the Supabase Dashboard -> SQL Editor:
--
-- Step 1 — verify exactly ONE row comes back:
--   SELECT u.id, u.email, p.role
--   FROM auth.users u JOIN public.profiles p ON p.user_id = u.id
--   WHERE u.email = 'info@sdico-sa.com';
--
-- Step 2 — promote:
--   UPDATE public.profiles
--   SET role = 'admin'
--   WHERE user_id = (SELECT id FROM auth.users WHERE email = 'info@sdico-sa.com');
--
-- Step 3 — confirm the new role:
--   SELECT user_id, role FROM public.profiles
--   WHERE user_id = (SELECT id FROM auth.users WHERE email = 'info@sdico-sa.com');
--
-- WHY THIS IS SECURE:
-- a) The promotion UPDATE fires the enforce_profile_role trigger, which
--    allows it ONLY because the dashboard SQL Editor connects as the
--    'postgres' role (session_user = 'postgres'). No request through the
--    Supabase Data API can ever satisfy that condition — API sessions run
--    as 'authenticator'/'anon'/'authenticated'/'service_role', and
--    session_user cannot be set by a client.
-- b) Column-level grants do not block this step: the SQL Editor session
--    runs as the table owner, which is by definition the trusted operator.
-- c) After the first admin exists, further role changes are double-gated:
--    the is_admin() check in the same trigger plus the admin-only moderation
--    functions. A future admin can manage roles from the application layer;
--    the postgres-session path simply remains the owner's direct lever.
-- d) Only someone with the owner's dashboard credentials can perform the
--    bootstrap — there is no RPC, no API route, and no public function that
--    changes roles.
