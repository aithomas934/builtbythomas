# Security Checklist - builtbythomas.nl

## Database Security (RLS)
- [ ] Row Level Security (RLS) enabled on ALL tables.
- [ ] `is_admin()` helper function implemented correctly (checks `profiles` table role).
- [ ] Public read access restricted to `status = 'published'` rows.
- [ ] Public insert access allowed for submissions only (Contact, Scan, Calculator).
- [ ] Public select/read access FORBIDDEN for submissions.
- [ ] Admin access (select/insert/update/delete) restricted via `is_admin()`.
- [ ] `profiles` table updates restricted to Admins only.

## Storage Security
- [ ] `website-images` bucket created.
- [ ] Public Read allowed for image viewing.
- [ ] Insert/Update/Delete restricted to Admin users only.
- [ ] File size limit (5MB) enforced in frontend.
- [ ] File type validation (Images only) enforced in frontend.

## Authentication
- [ ] Middleware/Guard implemented for all `/admin/*` routes.
- [ ] Admin role verified after successful login.
- [ ] Service role key NOT exposed in frontend environment variables.
- [ ] Anonymous key used only with RLS protection.

## Content Safety
- [ ] Input data sanitized before display.
- [ ] Form submissions protected via honeypot and (optional) rate limiting.
- [ ] Draft content strictly hidden from public views.

## Automotive Logic
- [ ] No e-commerce/checkout functionality present.
- [ ] Lead generation buttons only for vehicle inventory.
