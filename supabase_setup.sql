-- TamilRockers / SK Movies Supabase Schema Setup
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/gdmsbtvoglciojbbxfay/sql)

-- 1. Create movies table
CREATE TABLE IF NOT EXISTS public.movies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL UNIQUE,
  description TEXT,
  image TEXT,
  landscape_image TEXT,
  telegramLink TEXT DEFAULT '#',
  categories TEXT[] DEFAULT '{}',
  rank INTEGER DEFAULT 0,
  year TEXT DEFAULT '2025',
  quality TEXT DEFAULT 'HD',
  rating TEXT DEFAULT '98%',
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.movies ENABLE ROW LEVEL SECURITY;

-- 3. Policy to allow anyone (public & anonymous) to read movies
DROP POLICY IF EXISTS "Allow public read access" ON public.movies;
CREATE POLICY "Allow public read access" 
ON public.movies 
FOR SELECT 
USING (true);

-- 4. Policy to allow all operations (insert, update, delete)
DROP POLICY IF EXISTS "Allow full access to movies" ON public.movies;
CREATE POLICY "Allow full access to movies" 
ON public.movies 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- 5. Enable Supabase Realtime for live updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.movies;
