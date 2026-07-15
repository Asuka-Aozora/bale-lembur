-- Create leads table
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    tipe TEXT NOT NULL,
    rencana TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Create policy allowing anyone to INSERT leads (anon and authenticated)
CREATE POLICY "Allow anonymous inserts"
ON public.leads
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Ensure NO ONE can SELECT or UPDATE leads anonymously
CREATE POLICY "Restrict select and update"
ON public.leads
FOR SELECT
TO service_role
USING (true);
