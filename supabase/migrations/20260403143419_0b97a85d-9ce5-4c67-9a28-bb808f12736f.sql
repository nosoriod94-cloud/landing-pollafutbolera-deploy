CREATE TABLE public.leads_especial (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  price integer NOT NULL DEFAULT 20000,
  source text NOT NULL DEFAULT 'grupo_especial',
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.leads_especial ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert leads_especial"
ON public.leads_especial
FOR INSERT
TO anon
WITH CHECK (true);

CREATE POLICY "Authenticated users can select leads_especial"
ON public.leads_especial
FOR SELECT
TO authenticated
USING (true);