-- TamilRockers / SK Movies Supabase Schema Setup
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/gdmsbtvoglciojbbxfay/sql)

-- 1. Create movies table
CREATE TABLE IF NOT EXISTS public.movies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL UNIQUE,
  description TEXT,
  image TEXT,
  landscape_image TEXT,
  telegramlink TEXT DEFAULT 'https://t.me/tamil_mob_movie',
  "telegramLink" TEXT DEFAULT 'https://t.me/tamil_mob_movie',
  categories TEXT[] DEFAULT '{}',
  rank INTEGER DEFAULT 0,
  year TEXT DEFAULT '2026',
  quality TEXT DEFAULT 'HD',
  rating TEXT DEFAULT '98%',
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- 2. Add both column variations if the table already existed with only one of them
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='movies' AND column_name='telegramlink') THEN
    ALTER TABLE public.movies ADD COLUMN telegramlink TEXT DEFAULT 'https://t.me/tamil_mob_movie';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='movies' AND column_name='telegramLink') THEN
    ALTER TABLE public.movies ADD COLUMN "telegramLink" TEXT DEFAULT 'https://t.me/tamil_mob_movie';
  END IF;
END $$;

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.movies ENABLE ROW LEVEL SECURITY;

-- 4. Policy to allow anyone (public & anonymous) to read movies
DROP POLICY IF EXISTS "Allow public read access" ON public.movies;
CREATE POLICY "Allow public read access" 
ON public.movies 
FOR SELECT 
USING (true);

-- 5. Policy to allow all operations (insert, update, delete)
DROP POLICY IF EXISTS "Allow full access to movies" ON public.movies;
CREATE POLICY "Allow full access to movies" 
ON public.movies 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- 6. Enable Supabase Realtime for live updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.movies;
