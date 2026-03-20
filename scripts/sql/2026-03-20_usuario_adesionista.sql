ALTER TABLE public.usuarios
  ADD COLUMN IF NOT EXISTS adesionista boolean NOT NULL DEFAULT FALSE;
