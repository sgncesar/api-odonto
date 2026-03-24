ALTER TABLE public.propostas_migracao
  ADD COLUMN IF NOT EXISTS usuario_responsavel_validacao_id BIGINT NULL REFERENCES public.usuarios(id),
  ADD COLUMN IF NOT EXISTS data_inicio_validacao TIMESTAMP NULL,
  ADD COLUMN IF NOT EXISTS data_conclusao_validacao TIMESTAMP NULL,
  ADD COLUMN IF NOT EXISTS motivo_pendencia TEXT NULL,
  ADD COLUMN IF NOT EXISTS observacao_validacao TEXT NULL;

CREATE INDEX IF NOT EXISTS idx_propostas_migracao_usuario_responsavel_validacao
  ON public.propostas_migracao (usuario_responsavel_validacao_id);
