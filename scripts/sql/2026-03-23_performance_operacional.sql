ALTER TABLE public.usuarios
  ADD COLUMN IF NOT EXISTS operador boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS supervisor boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS supervisor_usuario_id bigint NULL REFERENCES public.usuarios(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_usuarios_supervisor_usuario_id ON public.usuarios(supervisor_usuario_id);

ALTER TABLE public.propostas_migracao
  DROP CONSTRAINT IF EXISTS propostas_migracao_status_check;

ALTER TABLE public.propostas_migracao
  ADD CONSTRAINT propostas_migracao_status_check CHECK (
    status::text = ANY (
      ARRAY[
        'RASCUNHO'::character varying::text,
        'EM_APROVACAO'::character varying::text,
        'PENDENTE_VALIDACAO'::character varying::text,
        'EM_VALIDACAO'::character varying::text,
        'AJUSTE_SOLICITADO'::character varying::text,
        'APROVADA'::character varying::text,
        'REPROVADA'::character varying::text,
        'ENVIADA'::character varying::text,
        'ACEITA'::character varying::text,
        'RECUSADA'::character varying::text,
        'CANCELADA'::character varying::text
      ]
    )
  );

CREATE TABLE IF NOT EXISTS public.usuario_metas_operacionais (
  id bigserial PRIMARY KEY,
  usuario_id bigint NOT NULL REFERENCES public.usuarios(id) ON DELETE CASCADE,
  competencia date NOT NULL,
  meta_simulacoes integer NOT NULL DEFAULT 0,
  meta_validacoes integer NOT NULL DEFAULT 0,
  meta_aprovacoes integer NOT NULL DEFAULT 0,
  meta_envios integer NOT NULL DEFAULT 0,
  meta_receita numeric(12,2) NOT NULL DEFAULT 0,
  observacao text NULL,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_usuario_metas_operacionais UNIQUE (usuario_id, competencia)
);

CREATE INDEX IF NOT EXISTS idx_usuario_metas_operacionais_competencia ON public.usuario_metas_operacionais(competencia);

CREATE TABLE IF NOT EXISTS public.vendedor_comissoes (
  id bigserial PRIMARY KEY,
  vendedor_id bigint NOT NULL REFERENCES public.vendedores(id) ON DELETE CASCADE,
  proposta_migracao_id bigint NULL REFERENCES public.propostas_migracao(id) ON DELETE SET NULL,
  cliente_id bigint NULL REFERENCES public.clientes(id) ON DELETE SET NULL,
  competencia date NOT NULL,
  descricao varchar(160) NOT NULL,
  base_calculo numeric(12,2) NOT NULL DEFAULT 0,
  percentual numeric(8,4) NOT NULL DEFAULT 0,
  valor numeric(12,2) NOT NULL DEFAULT 0,
  status varchar(20) NOT NULL DEFAULT 'PENDENTE',
  observacao text NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT vendedor_comissoes_status_check CHECK (
    status::text = ANY (ARRAY['PENDENTE'::character varying::text, 'APROVADA'::character varying::text, 'PAGA'::character varying::text, 'CANCELADA'::character varying::text])
  )
);

CREATE INDEX IF NOT EXISTS idx_vendedor_comissoes_competencia ON public.vendedor_comissoes(competencia);
CREATE INDEX IF NOT EXISTS idx_vendedor_comissoes_vendedor_id ON public.vendedor_comissoes(vendedor_id);

CREATE TABLE IF NOT EXISTS public.vendedor_premiacoes (
  id bigserial PRIMARY KEY,
  vendedor_id bigint NOT NULL REFERENCES public.vendedores(id) ON DELETE CASCADE,
  competencia date NOT NULL,
  titulo varchar(160) NOT NULL,
  criterio varchar(160) NULL,
  valor numeric(12,2) NOT NULL DEFAULT 0,
  status varchar(20) NOT NULL DEFAULT 'PREVISTA',
  observacao text NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT vendedor_premiacoes_status_check CHECK (
    status::text = ANY (ARRAY['PREVISTA'::character varying::text, 'APROVADA'::character varying::text, 'PAGA'::character varying::text, 'CANCELADA'::character varying::text])
  )
);

CREATE INDEX IF NOT EXISTS idx_vendedor_premiacoes_competencia ON public.vendedor_premiacoes(competencia);
CREATE INDEX IF NOT EXISTS idx_vendedor_premiacoes_vendedor_id ON public.vendedor_premiacoes(vendedor_id);
