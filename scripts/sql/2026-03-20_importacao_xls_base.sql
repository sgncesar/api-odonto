ALTER TABLE public.cliente_planos
  ADD COLUMN IF NOT EXISTS adesionista_usuario_id bigint,
  ADD COLUMN IF NOT EXISTS adesionista_nome character varying(150);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'cliente_planos_adesionista_usuario_id_fkey'
  ) THEN
    ALTER TABLE public.cliente_planos
      ADD CONSTRAINT cliente_planos_adesionista_usuario_id_fkey
      FOREIGN KEY (adesionista_usuario_id)
      REFERENCES public.usuarios(id)
      ON DELETE SET NULL;
  END IF;
END $$;
