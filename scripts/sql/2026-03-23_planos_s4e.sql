ALTER TABLE public.planos
  ADD COLUMN IF NOT EXISTS s4e_plano_id bigint,
  ADD COLUMN IF NOT EXISTS s4e_empresa_id bigint,
  ADD COLUMN IF NOT EXISTS valor_agregado numeric(12,2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS s4e_data_inicio date,
  ADD COLUMN IF NOT EXISTS s4e_data_fim_comercializacao date,
  ADD COLUMN IF NOT EXISTS s4e_data_suspensao date;

CREATE UNIQUE INDEX IF NOT EXISTS ux_planos_s4e_plano_id
  ON public.planos (s4e_plano_id)
  WHERE s4e_plano_id IS NOT NULL;
