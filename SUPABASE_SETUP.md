# Supabase Setup Instructions

To make the dynamic product management work, you need to set up a free Supabase project.

## 1. Create a Project
1. Go to [Supabase.com](https://supabase.com) and Sign In/Sign Up.
2. Click **New Project**.
3. Enter a Name (e.g., "Premium Tech Store") and Database Password.
4. Choose a Region and Create Project.

## 2. Get API Keys
1. Once the project is ready, go to **Project Settings** (gear icon) -> **API**.
2. Copy the **Project URL** and **anon public** key.
3. Create a `.env` file in the root of your project folder (if it doesn't exist) and add them:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## 3. Create the Database Table
1. Go to the **SQL Editor** (icon on the left sidebar).
2. Click **New Query**.
3. Paste the following SQL code and click **Run**:

```sql
-- Create Products Table
create table products (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  price numeric not null,
  image text,
  category text,
  badge text,
  specs jsonb default '[]'::jsonb
);

-- Enable Row Level Security (RLS)
alter table products enable row level security;

-- Create Policy: Allow Public Read Access
create policy "Allow Public Read"
  on products
  for select
  using (true);

-- Create Policy: Allow Authenticated Insert/Update/Delete (for Admin)
create policy "Allow Admin Manage"
  on products
  for all
  to authenticated
  using (true)
  with check (true);

-- Create Storage Bucket for Images
insert into storage.buckets (id, name, public) 
values ('products', 'products', true);

-- Policy to allow public to view images
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'products' );

-- Policy to allow authenticated upload
create policy "Admin Upload"
  on storage.objects for insert
  to authenticated
  with check ( bucket_id = 'products' );
```

## 4. Admin Access
1. Go to **Authentication** -> **Users**.
2. Add a new user (Invite user) with your email address. This will be your Admin login.
