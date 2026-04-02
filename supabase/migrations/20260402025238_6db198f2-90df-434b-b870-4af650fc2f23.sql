
-- Table for lead registrations (interested buyers)
CREATE TABLE public.registros (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  ciudad TEXT,
  grupo_size TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.registros ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (landing page form)
CREATE POLICY "Anyone can submit a registration"
  ON public.registros
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated admins should read registrations (via has_role later)
-- For now, no SELECT policy = no public reads
