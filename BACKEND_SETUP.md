# Supabase Backend Setup - builtbythomas.nl

This project uses Supabase for Authentication, Database (PostgreSQL), and Storage.

## 1. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Under **Project Settings > API**, find your `Project URL` and `anon public` key.
3. Add these to your `.env` file (see `.env.example`).

## 2. Initialize Database
1. Go to the **SQL Editor** in your Supabase dashboard.
2. Click **New query** and paste the contents of `supabase/schema.sql`.
3. Run the query. This will:
   - Create all necessary tables.
   - Set up `updated_at` triggers.
   - Enable Row Level Security (RLS) on all tables.
   - Create an `is_admin()` helper function.
   - Define secure RLS policies for public and admin access.

## 3. Create Admin User
1. Go to **Authentication > Users** in Supabase.
2. Click **Add user > Create new user**.
3. Enter an email (e.g., `info@builtbythomas.nl`) and password.
4. **CRITICAL**: After the user is created, copy their `User ID` (UUID).
5. Go to the **SQL Editor** and run:
   ```sql
   insert into profiles (id, email, role)
   values ('YOUR_USER_ID_HERE', 'info@builtbythomas.nl', 'admin');
   ```
   *Replace `YOUR_USER_ID_HERE` with the actual UUID.*

## 4. Set Up Storage
1. Go to **Storage** in Supabase.
2. Create a new bucket named `website-images`.
3. Make the bucket **Public** (so public users can view the images).
4. **Permissions (Policies)**:
   - The SQL schema (`supabase/schema.sql`) now includes the necessary RLS policies for storage. After creating the bucket, simply run the SQL from that file to apply the permissions.

## 5. Environment Variables
Ensure your environment variables are set in AI Studio (Settings > Secrets):
- `VITE_SUPABASE_URL`: Your Supabase Project URL.
- `VITE_SUPABASE_ANON_KEY`: Your Supabase Anon Public Key.

## Security Warning
- **Never** expose your `service_role` secret key in the frontend.
- RLS Policies are the only thing preventing unauthorized access to your leads and dashboard. Always ensure RLS is `ON` for all tables.
