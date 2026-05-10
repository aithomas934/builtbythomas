-- BUILTBYTHOMAS.NL BACKEND SCHEMA

-- 1. EXTENSIONS
create extension if not exists "uuid-ossp";

-- 2. TRIGGER FUNCTION FOR UPDATED_AT
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- 3. TABLES

-- A. PROFILES (Admin role tracking)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'user' check (role in ('admin', 'user')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- B. PROJECTS (Portfolio)
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  label text,
  business_type text,
  short_description text,
  long_description text,
  tags text[] default '{}',
  project_type text check (project_type in (
    'Business website', 'Interactive website', 'Booking system', 
    'Webapp', 'CMS/admin portal', 'Automotive website', 
    'Automotive inventory system', 'Garage appointment system', 'Website redesign'
  )),
  featured_image_url text,
  live_demo_url text,
  case_study_url text,
  problem text,
  solution text,
  result text,
  tech_stack text[] default '{}',
  client_type text,
  project_year integer,
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- C. PROJECT IMAGES
create table project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  image_url text not null,
  alt_text text,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- D. SERVICES
create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  short_description text,
  full_description text,
  icon_name text,
  features text[] default '{}',
  cta_label text,
  cta_url text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- E. INDUSTRIES
create table industries (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  short_description text,
  full_description text,
  features text[] default '{}',
  icon_name text,
  image_url text,
  pain_points text[] default '{}',
  recommended_features text[] default '{}',
  cta_text text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- F. TESTIMONIALS
create table testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  role text,
  quote text not null,
  rating integer check (rating >= 1 and rating <= 5),
  image_url text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- G. FAQS
create table faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- H. DEMO CARDS
create table demo_cards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  short_description text,
  demo_type text check (demo_type in (
    'Optician booking portal', 'Restaurant reservation flow', 
    'Salon appointment dashboard', 'Automotive inventory system', 
    'Garage maintenance request flow', 'CMS admin screen', 'Lead management dashboard'
  )),
  tags text[] default '{}',
  image_url text,
  demo_url text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- I. MEDIA LIBRARY (Metadata)
create table media_library (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  original_file_name text,
  file_url text not null,
  file_path text not null,
  file_type text,
  file_size integer,
  alt_text text,
  uploaded_by uuid references auth.users(id),
  created_at timestamptz default now()
);

-- J. CONTACT SUBMISSIONS
create table contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  website_url text,
  business_type text,
  project_type text,
  selected_features text[] default '{}',
  budget_indication text,
  timeline text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'archived')),
  created_at timestamptz default now()
);

-- K. WEBSITE SCAN REQUESTS
create table website_scan_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  website_url text,
  notes text,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz default now()
);

-- L. CALCULATOR SUBMISSIONS
create table calculator_submissions (
  id uuid primary key default gen_random_uuid(),
  project_type text,
  number_of_pages text,
  selected_functionality text[] default '{}',
  timeline text,
  budget_indication text,
  estimated_project_size text,
  suggested_package text,
  name text,
  email text,
  company text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'archived')),
  created_at timestamptz default now()
);

-- M. AUTOMOTIVE VEHICLES
create table automotive_vehicles (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  model text not null,
  version text,
  slug text unique not null,
  year integer,
  mileage integer,
  price_nl text,
  export_price text,
  vehicle_status text default 'available' check (vehicle_status in ('available', 'reserved', 'sold')),
  fuel_type text,
  transmission text,
  drivetrain text,
  power_hp integer,
  torque_nm integer,
  zero_to_hundred text,
  color text,
  short_description text,
  description text,
  option_list text[] default '{}',
  maintenance_history text,
  featured_image_url text,
  engine_sound_url text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- N. AUTOMOTIVE VEHICLE IMAGES
create table automotive_vehicle_images (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references automotive_vehicles(id) on delete cascade,
  image_url text not null,
  alt_text text,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- O. PRICING PLANS
create table pricing_plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price text not null,
  description text,
  features text[] default '{}',
  cta_label text,
  cta_url text default '/contact',
  is_popular boolean default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- P. BLOG POSTS
create table blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image_url text,
  category text,
  reading_time text,
  status text not null default 'published' check (status in ('draft', 'published')),
  published_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Q. BOOKING REQUESTS
create table booking_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text not null,
  phone text,
  preferred_date date,
  preferred_time text,
  project_type text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled', 'closed')),
  created_at timestamptz default now()
);

-- R. NEWSLETTER SUBSCRIBERS
create table newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  company text,
  website_url text,
  source text,
  status text not null default 'new' check (status in ('new', 'exported', 'contacted')),
  created_at timestamptz default now()
);

-- 4. APPLY TRIGGERS
create trigger set_projects_updated_at before update on projects for each row execute procedure handle_updated_at();
create trigger set_services_updated_at before update on services for each row execute procedure handle_updated_at();
create trigger set_industries_updated_at before update on industries for each row execute procedure handle_updated_at();
create trigger set_testimonials_updated_at before update on testimonials for each row execute procedure handle_updated_at();
create trigger set_faqs_updated_at before update on faqs for each row execute procedure handle_updated_at();
create trigger set_demo_cards_updated_at before update on demo_cards for each row execute procedure handle_updated_at();
create trigger set_automotive_vehicles_updated_at before update on automotive_vehicles for each row execute procedure handle_updated_at();
create trigger set_profiles_updated_at before update on profiles for each row execute procedure handle_updated_at();
create trigger set_pricing_plans_updated_at before update on pricing_plans for each row execute procedure handle_updated_at();
create trigger set_blog_posts_updated_at before update on blog_posts for each row execute procedure handle_updated_at();

-- 5. ROW LEVEL SECURITY (RLS)

-- Helper function for admin check
create or replace function is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from profiles
    where id = auth.uid()
    and role = 'admin'
  );
end;
$$ language plpgsql security definer;

-- Enable RLS
alter table profiles enable row level security;
alter table projects enable row level security;
alter table project_images enable row level security;
alter table services enable row level security;
alter table industries enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;
alter table demo_cards enable row level security;
alter table media_library enable row level security;
alter table contact_submissions enable row level security;
alter table website_scan_requests enable row level security;
alter table calculator_submissions enable row level security;
alter table automotive_vehicles enable row level security;
alter table automotive_vehicle_images enable row level security;
alter table pricing_plans enable row level security;
alter table blog_posts enable row level security;
alter table booking_requests enable row level security;
alter table newsletter_subscribers enable row level security;

-- PROFILES Policies
create policy "Public profiles are viewable by owner." on profiles for select using (auth.uid() = id);
create policy "Admins can view all profiles." on profiles for select using (is_admin());
create policy "Admins can update profiles." on profiles for update using (is_admin());

-- PROJECTS Policies
create policy "Published projects are viewable by everyone." on projects for select using (status = 'published');
create policy "Admins can manage projects." on projects for all using (is_admin());

-- PROJECT IMAGES Policies
create policy "Project images viewable if project is published." on project_images for select 
using (exists (select 1 from projects where id = project_images.project_id and status = 'published'));
create policy "Admins can manage project images." on project_images for all using (is_admin());

-- SERVICES Policies
create policy "Published services are viewable by everyone." on services for select using (status = 'published');
create policy "Admins can manage services." on services for all using (is_admin());

-- INDUSTRIES Policies
create policy "Published industries are viewable by everyone." on industries for select using (status = 'published');
create policy "Admins can manage industries." on industries for all using (is_admin());

-- TESTIMONIALS Policies
create policy "Published testimonials are viewable by everyone." on testimonials for select using (status = 'published');
create policy "Admins can manage testimonials." on testimonials for all using (is_admin());

-- FAQS Policies
create policy "Published faqs are viewable by everyone." on faqs for select using (status = 'published');
create policy "Admins can manage faqs." on faqs for all using (is_admin());

-- DEMO CARDS Policies
create policy "Published demo cards are viewable by everyone." on demo_cards for select using (status = 'published');
create policy "Admins can manage demo cards." on demo_cards for all using (is_admin());

-- MEDIA LIBRARY Policies
create policy "Media viewable by admins only." on media_library for select using (is_admin());
create policy "Admins can manage media." on media_library for all using (is_admin());

-- SUBMISSIONS Policies (Contact/Scan/Calculator)
create policy "Anyone can insert submissions." on contact_submissions for insert with check (true);
create policy "Admins can view submissions." on contact_submissions for select using (is_admin());
create policy "Admins can update submissions." on contact_submissions for update using (is_admin());
create policy "Admins can delete submissions." on contact_submissions for delete using (is_admin());

create policy "Anyone can insert scan requests." on website_scan_requests for insert with check (true);
create policy "Admins can view scan requests." on website_scan_requests for select using (is_admin());
create policy "Admins can update scan requests." on website_scan_requests for update using (is_admin());
create policy "Admins can delete scan requests." on website_scan_requests for delete using (is_admin());

create policy "Anyone can insert calculator submissions." on calculator_submissions for insert with check (true);
create policy "Admins can view calculator submissions." on calculator_submissions for select using (is_admin());
create policy "Admins can update calculator submissions." on calculator_submissions for update using (is_admin());
create policy "Admins can delete calculator submissions." on calculator_submissions for delete using (is_admin());

-- AUTOMOTIVE Policies
create policy "Published vehicles are viewable by everyone." on automotive_vehicles for select using (status = 'published');
create policy "Admins can manage vehicles." on automotive_vehicles for all using (is_admin());

create policy "Vehicle images viewable if vehicle is published." on automotive_vehicle_images for select 
using (exists (select 1 from automotive_vehicles where id = automotive_vehicle_images.vehicle_id and status = 'published'));
create policy "Admins can manage vehicle images." on automotive_vehicle_images for all using (is_admin());

-- PRICING PLANS Policies
create policy "Published pricing plans are viewable by everyone." on pricing_plans for select using (status = 'published');
create policy "Admins can manage pricing plans." on pricing_plans for all using (is_admin());

-- BLOG POSTS Policies
create policy "Published blog posts are viewable by everyone." on blog_posts for select using (status = 'published');
create policy "Admins can manage blog posts." on blog_posts for all using (is_admin());

-- BOOKING REQUESTS Policies
create policy "Anyone can insert booking requests." on booking_requests for insert with check (true);
create policy "Admins can view booking requests." on booking_requests for select using (is_admin());
create policy "Admins can update booking requests." on booking_requests for update using (is_admin());
create policy "Admins can delete booking requests." on booking_requests for delete using (is_admin());

-- NEWSLETTER SUBSCRIBERS Policies
create policy "Anyone can subscribe." on newsletter_subscribers for insert with check (true);
create policy "Admins can manage subscribers." on newsletter_subscribers for select using (is_admin());
create policy "Admins can update subscribers." on newsletter_subscribers for update using (is_admin());
create policy "Admins can delete subscribers." on newsletter_subscribers for delete using (is_admin());

-- 6. STORAGE POLICIES (Run this after creating the bucket 'website-images' in Supabase Dashboard)
-- Insert policy (Allows admins to upload)
create policy "Admins can upload images"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'website-images' AND
  (select role from public.profiles where id = auth.uid()) = 'admin'
);

-- Select policy (Allows public to view)
create policy "Anyone can view images"
on storage.objects for select
to public
using (bucket_id = 'website-images');

-- Delete policy (Allows admins to delete)
create policy "Admins can delete images"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'website-images' AND
  (select role from public.profiles where id = auth.uid()) = 'admin'
);
