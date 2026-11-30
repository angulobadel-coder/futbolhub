CREATE TABLE public.demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  school_name text NOT NULL CHECK (char_length(school_name) BETWEEN 2 AND 120),
  students integer NOT NULL CHECK (students BETWEEN 1 AND 100000),
  whatsapp text NOT NULL CHECK (whatsapp ~ '^\+?[0-9 ]{7,20}$'),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.demo_requests TO anon, authenticated;
GRANT SELECT ON public.demo_requests TO authenticated;
GRANT ALL ON public.demo_requests TO service_role;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit demo requests" ON public.demo_requests FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Superadmin reads demo requests" ON public.demo_requests FOR SELECT TO authenticated USING ((select public.is_superadmin()));