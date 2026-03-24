ALTER TABLE public.propostas_migracao
  ADD COLUMN IF NOT EXISTS checklist_validacao jsonb;
