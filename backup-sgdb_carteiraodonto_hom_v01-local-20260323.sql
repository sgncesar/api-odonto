--
-- PostgreSQL database dump
--

\restrict HlUQhRQUu3OximgzgUngSsdFYk0refAo1KjfFWcldP6MdfbH2gpbTau7fsxLmgj

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.vendedores DROP CONSTRAINT IF EXISTS vendedores_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.vendedor_premiacoes DROP CONSTRAINT IF EXISTS vendedor_premiacoes_vendedor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.vendedor_comissoes DROP CONSTRAINT IF EXISTS vendedor_comissoes_vendedor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.vendedor_comissoes DROP CONSTRAINT IF EXISTS vendedor_comissoes_proposta_migracao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.vendedor_comissoes DROP CONSTRAINT IF EXISTS vendedor_comissoes_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuarios DROP CONSTRAINT IF EXISTS usuarios_supervisor_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuarios_reset_senha DROP CONSTRAINT IF EXISTS usuarios_reset_senha_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuarios_perfis DROP CONSTRAINT IF EXISTS usuarios_perfis_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuarios_perfis DROP CONSTRAINT IF EXISTS usuarios_perfis_perfil_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuario_preferencias DROP CONSTRAINT IF EXISTS usuario_preferencias_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuario_permissoes DROP CONSTRAINT IF EXISTS usuario_permissoes_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuario_permissoes DROP CONSTRAINT IF EXISTS usuario_permissoes_permissao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.usuario_metas_operacionais DROP CONSTRAINT IF EXISTS usuario_metas_operacionais_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao DROP CONSTRAINT IF EXISTS simulacoes_migracao_regra_migracao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao DROP CONSTRAINT IF EXISTS simulacoes_migracao_plano_sugerido_id_fkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao DROP CONSTRAINT IF EXISTS simulacoes_migracao_plano_atual_id_fkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao_itens DROP CONSTRAINT IF EXISTS simulacoes_migracao_itens_simulacao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao DROP CONSTRAINT IF EXISTS simulacoes_migracao_criado_por_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao DROP CONSTRAINT IF EXISTS simulacoes_migracao_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao DROP CONSTRAINT IF EXISTS simulacoes_migracao_aprovado_por_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.s4e_sync_execucoes DROP CONSTRAINT IF EXISTS s4e_sync_execucoes_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.s4e_sync_execucoes DROP CONSTRAINT IF EXISTS s4e_sync_execucoes_proposta_migracao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.s4e_mensalidades_cache DROP CONSTRAINT IF EXISTS s4e_mensalidades_cache_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.s4e_dependentes_cache DROP CONSTRAINT IF EXISTS s4e_dependentes_cache_dependente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.s4e_dependentes_cache DROP CONSTRAINT IF EXISTS s4e_dependentes_cache_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.s4e_associados_cache DROP CONSTRAINT IF EXISTS s4e_associados_cache_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.regras_migracao DROP CONSTRAINT IF EXISTS regras_migracao_plano_origem_id_fkey;
ALTER TABLE IF EXISTS ONLY public.regras_migracao DROP CONSTRAINT IF EXISTS regras_migracao_plano_destino_id_fkey;
ALTER TABLE IF EXISTS ONLY public.refresh_tokens DROP CONSTRAINT IF EXISTS refresh_tokens_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao DROP CONSTRAINT IF EXISTS propostas_migracao_usuario_responsavel_validacao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao DROP CONSTRAINT IF EXISTS propostas_migracao_simulacao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao DROP CONSTRAINT IF EXISTS propostas_migracao_aprovado_por_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao_aprovacoes DROP CONSTRAINT IF EXISTS propostas_migracao_aprovacoes_usuario_responsavel_id_fkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao_aprovacoes DROP CONSTRAINT IF EXISTS propostas_migracao_aprovacoes_usuario_acao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao_aprovacoes DROP CONSTRAINT IF EXISTS propostas_migracao_aprovacoes_proposta_migracao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.perfil_permissoes DROP CONSTRAINT IF EXISTS perfil_permissoes_permissao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.perfil_permissoes DROP CONSTRAINT IF EXISTS perfil_permissoes_perfil_id_fkey;
ALTER TABLE IF EXISTS ONLY public.menus DROP CONSTRAINT IF EXISTS menus_parent_id_fkey;
ALTER TABLE IF EXISTS ONLY public.menu_permissoes DROP CONSTRAINT IF EXISTS menu_permissoes_permissao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.menu_permissoes DROP CONSTRAINT IF EXISTS menu_permissoes_menu_id_fkey;
ALTER TABLE IF EXISTS ONLY public.empresas_convenio DROP CONSTRAINT IF EXISTS empresas_convenio_reparticao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.dependentes DROP CONSTRAINT IF EXISTS dependentes_plano_id_fkey;
ALTER TABLE IF EXISTS ONLY public.dependentes DROP CONSTRAINT IF EXISTS dependentes_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_vendedor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_reparticao_id_fkey;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_forma_pagamento_id_fkey;
ALTER TABLE IF EXISTS ONLY public.clientes_enderecos DROP CONSTRAINT IF EXISTS clientes_enderecos_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_empresa_convenio_id_fkey;
ALTER TABLE IF EXISTS ONLY public.clientes_contatos DROP CONSTRAINT IF EXISTS clientes_contatos_tipo_contato_id_fkey;
ALTER TABLE IF EXISTS ONLY public.clientes_contatos DROP CONSTRAINT IF EXISTS clientes_contatos_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_vendedor_historico DROP CONSTRAINT IF EXISTS cliente_vendedor_historico_vendedor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_vendedor_historico DROP CONSTRAINT IF EXISTS cliente_vendedor_historico_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_tratamentos DROP CONSTRAINT IF EXISTS cliente_tratamentos_dependente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_tratamentos DROP CONSTRAINT IF EXISTS cliente_tratamentos_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_reajustes_aplicados DROP CONSTRAINT IF EXISTS cliente_reajustes_aplicados_indice_reajuste_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_reajustes_aplicados DROP CONSTRAINT IF EXISTS cliente_reajustes_aplicados_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_reajustes_aplicados DROP CONSTRAINT IF EXISTS cliente_reajustes_aplicados_aplicado_por_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_planos DROP CONSTRAINT IF EXISTS cliente_planos_plano_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_planos DROP CONSTRAINT IF EXISTS cliente_planos_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_planos DROP CONSTRAINT IF EXISTS cliente_planos_adesionista_usuario_id_fkey;
ALTER TABLE IF EXISTS ONLY public.cliente_pagamentos DROP CONSTRAINT IF EXISTS cliente_pagamentos_cliente_id_fkey;
ALTER TABLE IF EXISTS ONLY public.auditoria_eventos DROP CONSTRAINT IF EXISTS auditoria_eventos_usuario_id_fkey;
DROP INDEX IF EXISTS public.ux_planos_s4e_plano_id;
DROP INDEX IF EXISTS public.ux_cliente_planos_atual;
DROP INDEX IF EXISTS public.idx_vendedor_premiacoes_vendedor_id;
DROP INDEX IF EXISTS public.idx_vendedor_premiacoes_competencia;
DROP INDEX IF EXISTS public.idx_vendedor_comissoes_vendedor_id;
DROP INDEX IF EXISTS public.idx_vendedor_comissoes_competencia;
DROP INDEX IF EXISTS public.idx_usuarios_supervisor_usuario_id;
DROP INDEX IF EXISTS public.idx_usuario_permissoes_usuario;
DROP INDEX IF EXISTS public.idx_usuario_permissoes_permissao;
DROP INDEX IF EXISTS public.idx_usuario_metas_operacionais_competencia;
DROP INDEX IF EXISTS public.idx_simulacoes_status;
DROP INDEX IF EXISTS public.idx_simulacoes_cliente;
DROP INDEX IF EXISTS public.idx_s4e_mensalidades_competencia;
DROP INDEX IF EXISTS public.idx_s4e_mensalidades_cliente;
DROP INDEX IF EXISTS public.idx_refresh_tokens_usuario;
DROP INDEX IF EXISTS public.idx_propostas_migracao_usuario_responsavel_validacao;
DROP INDEX IF EXISTS public.idx_menu_permissoes_permissao;
DROP INDEX IF EXISTS public.idx_menu_permissoes_menu;
DROP INDEX IF EXISTS public.idx_dependentes_plano;
DROP INDEX IF EXISTS public.idx_dependentes_cliente;
DROP INDEX IF EXISTS public.idx_clientes_vendedor;
DROP INDEX IF EXISTS public.idx_clientes_situacao;
DROP INDEX IF EXISTS public.idx_clientes_reparticao;
DROP INDEX IF EXISTS public.idx_clientes_numero_carteira;
DROP INDEX IF EXISTS public.idx_clientes_nome;
DROP INDEX IF EXISTS public.idx_clientes_empresa;
DROP INDEX IF EXISTS public.idx_cliente_tratamentos_data;
DROP INDEX IF EXISTS public.idx_cliente_tratamentos_cliente;
DROP INDEX IF EXISTS public.idx_cliente_reajustes_competencia;
DROP INDEX IF EXISTS public.idx_cliente_reajustes_cliente;
DROP INDEX IF EXISTS public.idx_cliente_pagamentos_competencia;
DROP INDEX IF EXISTS public.idx_cliente_pagamentos_cliente;
DROP INDEX IF EXISTS public.idx_auditoria_usuario;
DROP INDEX IF EXISTS public.idx_auditoria_entidade;
ALTER TABLE IF EXISTS ONLY public.vendedores DROP CONSTRAINT IF EXISTS vendedores_pkey;
ALTER TABLE IF EXISTS ONLY public.vendedores DROP CONSTRAINT IF EXISTS vendedores_codigo_externo_key;
ALTER TABLE IF EXISTS ONLY public.vendedor_premiacoes DROP CONSTRAINT IF EXISTS vendedor_premiacoes_pkey;
ALTER TABLE IF EXISTS ONLY public.vendedor_comissoes DROP CONSTRAINT IF EXISTS vendedor_comissoes_pkey;
ALTER TABLE IF EXISTS ONLY public.indices_reajuste DROP CONSTRAINT IF EXISTS ux_indices_reajuste;
ALTER TABLE IF EXISTS ONLY public.usuarios_reset_senha DROP CONSTRAINT IF EXISTS usuarios_reset_senha_token_key;
ALTER TABLE IF EXISTS ONLY public.usuarios_reset_senha DROP CONSTRAINT IF EXISTS usuarios_reset_senha_pkey;
ALTER TABLE IF EXISTS ONLY public.usuarios DROP CONSTRAINT IF EXISTS usuarios_pkey;
ALTER TABLE IF EXISTS ONLY public.usuarios_perfis DROP CONSTRAINT IF EXISTS usuarios_perfis_pkey;
ALTER TABLE IF EXISTS ONLY public.usuarios DROP CONSTRAINT IF EXISTS usuarios_email_key;
ALTER TABLE IF EXISTS ONLY public.usuario_preferencias DROP CONSTRAINT IF EXISTS usuario_preferencias_pkey;
ALTER TABLE IF EXISTS ONLY public.usuario_permissoes DROP CONSTRAINT IF EXISTS usuario_permissoes_pkey;
ALTER TABLE IF EXISTS ONLY public.usuario_metas_operacionais DROP CONSTRAINT IF EXISTS usuario_metas_operacionais_pkey;
ALTER TABLE IF EXISTS ONLY public.usuario_metas_operacionais DROP CONSTRAINT IF EXISTS uq_usuario_metas_operacionais;
ALTER TABLE IF EXISTS ONLY public.tipos_contato DROP CONSTRAINT IF EXISTS tipos_contato_pkey;
ALTER TABLE IF EXISTS ONLY public.tipos_contato DROP CONSTRAINT IF EXISTS tipos_contato_codigo_key;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao DROP CONSTRAINT IF EXISTS simulacoes_migracao_pkey;
ALTER TABLE IF EXISTS ONLY public.simulacoes_migracao_itens DROP CONSTRAINT IF EXISTS simulacoes_migracao_itens_pkey;
ALTER TABLE IF EXISTS ONLY public.s4e_sync_execucoes DROP CONSTRAINT IF EXISTS s4e_sync_execucoes_pkey;
ALTER TABLE IF EXISTS ONLY public.s4e_mensalidades_cache DROP CONSTRAINT IF EXISTS s4e_mensalidades_cache_pkey;
ALTER TABLE IF EXISTS ONLY public.s4e_dependentes_cache DROP CONSTRAINT IF EXISTS s4e_dependentes_cache_s4e_dependente_id_key;
ALTER TABLE IF EXISTS ONLY public.s4e_dependentes_cache DROP CONSTRAINT IF EXISTS s4e_dependentes_cache_pkey;
ALTER TABLE IF EXISTS ONLY public.s4e_associados_cache DROP CONSTRAINT IF EXISTS s4e_associados_cache_s4e_associado_id_key;
ALTER TABLE IF EXISTS ONLY public.s4e_associados_cache DROP CONSTRAINT IF EXISTS s4e_associados_cache_pkey;
ALTER TABLE IF EXISTS ONLY public.reparticoes DROP CONSTRAINT IF EXISTS reparticoes_pkey;
ALTER TABLE IF EXISTS ONLY public.reparticoes DROP CONSTRAINT IF EXISTS reparticoes_codigo_externo_key;
ALTER TABLE IF EXISTS ONLY public.regras_migracao DROP CONSTRAINT IF EXISTS regras_migracao_pkey;
ALTER TABLE IF EXISTS ONLY public.regras_migracao DROP CONSTRAINT IF EXISTS regras_migracao_nome_key;
ALTER TABLE IF EXISTS ONLY public.refresh_tokens DROP CONSTRAINT IF EXISTS refresh_tokens_token_key;
ALTER TABLE IF EXISTS ONLY public.refresh_tokens DROP CONSTRAINT IF EXISTS refresh_tokens_pkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao DROP CONSTRAINT IF EXISTS propostas_migracao_simulacao_id_key;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao DROP CONSTRAINT IF EXISTS propostas_migracao_pkey;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao DROP CONSTRAINT IF EXISTS propostas_migracao_numero_proposta_key;
ALTER TABLE IF EXISTS ONLY public.propostas_migracao_aprovacoes DROP CONSTRAINT IF EXISTS propostas_migracao_aprovacoes_pkey;
ALTER TABLE IF EXISTS ONLY public.planos DROP CONSTRAINT IF EXISTS planos_pkey;
ALTER TABLE IF EXISTS ONLY public.planos DROP CONSTRAINT IF EXISTS planos_codigo_externo_key;
ALTER TABLE IF EXISTS ONLY public.permissoes DROP CONSTRAINT IF EXISTS permissoes_pkey;
ALTER TABLE IF EXISTS ONLY public.permissoes DROP CONSTRAINT IF EXISTS permissoes_codigo_key;
ALTER TABLE IF EXISTS ONLY public.perfis DROP CONSTRAINT IF EXISTS perfis_pkey;
ALTER TABLE IF EXISTS ONLY public.perfis DROP CONSTRAINT IF EXISTS perfis_nome_key;
ALTER TABLE IF EXISTS ONLY public.perfil_permissoes DROP CONSTRAINT IF EXISTS perfil_permissoes_pkey;
ALTER TABLE IF EXISTS ONLY public.menus DROP CONSTRAINT IF EXISTS menus_pkey;
ALTER TABLE IF EXISTS ONLY public.menu_permissoes DROP CONSTRAINT IF EXISTS menu_permissoes_pkey;
ALTER TABLE IF EXISTS ONLY public.indices_reajuste DROP CONSTRAINT IF EXISTS indices_reajuste_pkey;
ALTER TABLE IF EXISTS ONLY public.formas_pagamento DROP CONSTRAINT IF EXISTS formas_pagamento_pkey;
ALTER TABLE IF EXISTS ONLY public.formas_pagamento DROP CONSTRAINT IF EXISTS formas_pagamento_codigo_key;
ALTER TABLE IF EXISTS ONLY public.empresas_convenio DROP CONSTRAINT IF EXISTS empresas_convenio_pkey;
ALTER TABLE IF EXISTS ONLY public.empresas_convenio DROP CONSTRAINT IF EXISTS empresas_convenio_codigo_externo_key;
ALTER TABLE IF EXISTS ONLY public.dependentes DROP CONSTRAINT IF EXISTS dependentes_s4e_dependente_id_key;
ALTER TABLE IF EXISTS ONLY public.dependentes DROP CONSTRAINT IF EXISTS dependentes_pkey;
ALTER TABLE IF EXISTS ONLY public.dependentes DROP CONSTRAINT IF EXISTS dependentes_cpf_key;
ALTER TABLE IF EXISTS ONLY public.dependentes DROP CONSTRAINT IF EXISTS dependentes_codigo_externo_key;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_s4e_associado_id_key;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_pkey;
ALTER TABLE IF EXISTS ONLY public.clientes_enderecos DROP CONSTRAINT IF EXISTS clientes_enderecos_pkey;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_cpf_key;
ALTER TABLE IF EXISTS ONLY public.clientes_contatos DROP CONSTRAINT IF EXISTS clientes_contatos_pkey;
ALTER TABLE IF EXISTS ONLY public.clientes DROP CONSTRAINT IF EXISTS clientes_codigo_externo_key;
ALTER TABLE IF EXISTS ONLY public.cliente_vendedor_historico DROP CONSTRAINT IF EXISTS cliente_vendedor_historico_pkey;
ALTER TABLE IF EXISTS ONLY public.cliente_tratamentos DROP CONSTRAINT IF EXISTS cliente_tratamentos_pkey;
ALTER TABLE IF EXISTS ONLY public.cliente_reajustes_aplicados DROP CONSTRAINT IF EXISTS cliente_reajustes_aplicados_pkey;
ALTER TABLE IF EXISTS ONLY public.cliente_planos DROP CONSTRAINT IF EXISTS cliente_planos_pkey;
ALTER TABLE IF EXISTS ONLY public.cliente_pagamentos DROP CONSTRAINT IF EXISTS cliente_pagamentos_pkey;
ALTER TABLE IF EXISTS ONLY public.auditoria_eventos DROP CONSTRAINT IF EXISTS auditoria_eventos_pkey;
ALTER TABLE IF EXISTS public.vendedores ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.vendedor_premiacoes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.vendedor_comissoes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.usuarios_reset_senha ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.usuarios ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.usuario_metas_operacionais ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.tipos_contato ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.simulacoes_migracao_itens ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.simulacoes_migracao ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.s4e_sync_execucoes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.s4e_mensalidades_cache ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.s4e_dependentes_cache ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.s4e_associados_cache ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.reparticoes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.regras_migracao ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.refresh_tokens ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.propostas_migracao_aprovacoes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.propostas_migracao ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.planos ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.permissoes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.perfis ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.menus ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.indices_reajuste ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.formas_pagamento ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.empresas_convenio ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.dependentes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.clientes_enderecos ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.clientes_contatos ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.clientes ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.cliente_vendedor_historico ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.cliente_reajustes_aplicados ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.cliente_planos ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.auditoria_eventos ALTER COLUMN id DROP DEFAULT;
DROP SEQUENCE IF EXISTS public.vendedores_id_seq;
DROP TABLE IF EXISTS public.vendedores;
DROP SEQUENCE IF EXISTS public.vendedor_premiacoes_id_seq;
DROP TABLE IF EXISTS public.vendedor_premiacoes;
DROP SEQUENCE IF EXISTS public.vendedor_comissoes_id_seq;
DROP TABLE IF EXISTS public.vendedor_comissoes;
DROP SEQUENCE IF EXISTS public.usuarios_reset_senha_id_seq;
DROP TABLE IF EXISTS public.usuarios_reset_senha;
DROP TABLE IF EXISTS public.usuarios_perfis;
DROP SEQUENCE IF EXISTS public.usuarios_id_seq;
DROP TABLE IF EXISTS public.usuarios;
DROP TABLE IF EXISTS public.usuario_preferencias;
DROP TABLE IF EXISTS public.usuario_permissoes;
DROP SEQUENCE IF EXISTS public.usuario_metas_operacionais_id_seq;
DROP TABLE IF EXISTS public.usuario_metas_operacionais;
DROP SEQUENCE IF EXISTS public.tipos_contato_id_seq;
DROP TABLE IF EXISTS public.tipos_contato;
DROP SEQUENCE IF EXISTS public.simulacoes_migracao_itens_id_seq;
DROP TABLE IF EXISTS public.simulacoes_migracao_itens;
DROP SEQUENCE IF EXISTS public.simulacoes_migracao_id_seq;
DROP TABLE IF EXISTS public.simulacoes_migracao;
DROP SEQUENCE IF EXISTS public.s4e_sync_execucoes_id_seq;
DROP TABLE IF EXISTS public.s4e_sync_execucoes;
DROP SEQUENCE IF EXISTS public.s4e_mensalidades_cache_id_seq;
DROP TABLE IF EXISTS public.s4e_mensalidades_cache;
DROP SEQUENCE IF EXISTS public.s4e_dependentes_cache_id_seq;
DROP TABLE IF EXISTS public.s4e_dependentes_cache;
DROP SEQUENCE IF EXISTS public.s4e_associados_cache_id_seq;
DROP TABLE IF EXISTS public.s4e_associados_cache;
DROP SEQUENCE IF EXISTS public.reparticoes_id_seq;
DROP TABLE IF EXISTS public.reparticoes;
DROP SEQUENCE IF EXISTS public.regras_migracao_id_seq;
DROP TABLE IF EXISTS public.regras_migracao;
DROP SEQUENCE IF EXISTS public.refresh_tokens_id_seq;
DROP TABLE IF EXISTS public.refresh_tokens;
DROP SEQUENCE IF EXISTS public.propostas_migracao_id_seq;
DROP SEQUENCE IF EXISTS public.propostas_migracao_aprovacoes_id_seq;
DROP TABLE IF EXISTS public.propostas_migracao_aprovacoes;
DROP TABLE IF EXISTS public.propostas_migracao;
DROP SEQUENCE IF EXISTS public.planos_id_seq;
DROP TABLE IF EXISTS public.planos;
DROP SEQUENCE IF EXISTS public.permissoes_id_seq;
DROP TABLE IF EXISTS public.permissoes;
DROP SEQUENCE IF EXISTS public.perfis_id_seq;
DROP TABLE IF EXISTS public.perfis;
DROP TABLE IF EXISTS public.perfil_permissoes;
DROP SEQUENCE IF EXISTS public.menus_id_seq;
DROP TABLE IF EXISTS public.menus;
DROP TABLE IF EXISTS public.menu_permissoes;
DROP SEQUENCE IF EXISTS public.indices_reajuste_id_seq;
DROP TABLE IF EXISTS public.indices_reajuste;
DROP SEQUENCE IF EXISTS public.formas_pagamento_id_seq;
DROP TABLE IF EXISTS public.formas_pagamento;
DROP SEQUENCE IF EXISTS public.empresas_convenio_id_seq;
DROP TABLE IF EXISTS public.empresas_convenio;
DROP SEQUENCE IF EXISTS public.dependentes_id_seq;
DROP TABLE IF EXISTS public.dependentes;
DROP SEQUENCE IF EXISTS public.clientes_id_seq;
DROP SEQUENCE IF EXISTS public.clientes_enderecos_id_seq;
DROP TABLE IF EXISTS public.clientes_enderecos;
DROP SEQUENCE IF EXISTS public.clientes_contatos_id_seq;
DROP TABLE IF EXISTS public.clientes_contatos;
DROP TABLE IF EXISTS public.clientes;
DROP SEQUENCE IF EXISTS public.cliente_vendedor_historico_id_seq;
DROP TABLE IF EXISTS public.cliente_vendedor_historico;
DROP TABLE IF EXISTS public.cliente_tratamentos;
DROP SEQUENCE IF EXISTS public.cliente_reajustes_aplicados_id_seq;
DROP TABLE IF EXISTS public.cliente_reajustes_aplicados;
DROP SEQUENCE IF EXISTS public.cliente_planos_id_seq;
DROP TABLE IF EXISTS public.cliente_planos;
DROP TABLE IF EXISTS public.cliente_pagamentos;
DROP SEQUENCE IF EXISTS public.auditoria_eventos_id_seq;
DROP TABLE IF EXISTS public.auditoria_eventos;
DROP EXTENSION IF EXISTS pgcrypto;
--
-- Name: pgcrypto; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;


--
-- Name: EXTENSION pgcrypto; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION pgcrypto IS 'cryptographic functions';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: auditoria_eventos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.auditoria_eventos (
    id bigint NOT NULL,
    usuario_id bigint,
    entidade character varying(80) NOT NULL,
    entidade_id character varying(80) NOT NULL,
    acao character varying(80) NOT NULL,
    dados_antes jsonb,
    dados_depois jsonb,
    metadados jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.auditoria_eventos OWNER TO postgres;

--
-- Name: auditoria_eventos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.auditoria_eventos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.auditoria_eventos_id_seq OWNER TO postgres;

--
-- Name: auditoria_eventos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.auditoria_eventos_id_seq OWNED BY public.auditoria_eventos.id;


--
-- Name: cliente_pagamentos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente_pagamentos (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    competencia date,
    data_pagamento date,
    valor_cobrado numeric(12,2) DEFAULT 0 NOT NULL,
    valor_pago numeric(12,2) DEFAULT 0 NOT NULL,
    status character varying(30) DEFAULT 'PENDENTE'::character varying NOT NULL,
    origem character varying(40) DEFAULT 'INTERNO'::character varying NOT NULL,
    referencia_externa character varying(100),
    observacao character varying(255),
    payload jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ck_cliente_pagamentos_origem CHECK (((origem)::text = ANY ((ARRAY['INTERNO'::character varying, 'S4E'::character varying, 'IMPORTACAO'::character varying, 'MANUAL'::character varying])::text[]))),
    CONSTRAINT ck_cliente_pagamentos_status CHECK (((status)::text = ANY ((ARRAY['PENDENTE'::character varying, 'PAGO'::character varying, 'ATRASADO'::character varying, 'CANCELADO'::character varying, 'NEGOCIADO'::character varying])::text[])))
);


ALTER TABLE public.cliente_pagamentos OWNER TO postgres;

--
-- Name: cliente_pagamentos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.cliente_pagamentos ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.cliente_pagamentos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: cliente_planos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente_planos (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    plano_id bigint NOT NULL,
    origem character varying(20) DEFAULT 'INTERNO'::character varying NOT NULL,
    data_inicio date NOT NULL,
    data_fim date,
    valor_mensal numeric(12,2) DEFAULT 0 NOT NULL,
    status character varying(20) DEFAULT 'ATIVO'::character varying NOT NULL,
    atual boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    adesionista_usuario_id bigint,
    adesionista_nome character varying(150),
    CONSTRAINT cliente_planos_origem_check CHECK (((origem)::text = ANY (ARRAY[('INTERNO'::character varying)::text, ('S4E'::character varying)::text, ('MIGRACAO'::character varying)::text]))),
    CONSTRAINT cliente_planos_status_check CHECK (((status)::text = ANY (ARRAY[('ATIVO'::character varying)::text, ('MIGRADO'::character varying)::text, ('CANCELADO'::character varying)::text, ('SUSPENSO'::character varying)::text])))
);


ALTER TABLE public.cliente_planos OWNER TO postgres;

--
-- Name: cliente_planos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cliente_planos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cliente_planos_id_seq OWNER TO postgres;

--
-- Name: cliente_planos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cliente_planos_id_seq OWNED BY public.cliente_planos.id;


--
-- Name: cliente_reajustes_aplicados; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente_reajustes_aplicados (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    indice_reajuste_id bigint,
    competencia date NOT NULL,
    percentual_aplicado numeric(8,4) NOT NULL,
    valor_antes numeric(12,2) NOT NULL,
    valor_depois numeric(12,2) NOT NULL,
    fonte character varying(20) NOT NULL,
    observacao character varying(255),
    aplicado_por_usuario_id bigint,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT cliente_reajustes_aplicados_fonte_check CHECK (((fonte)::text = ANY (ARRAY[('S4E'::character varying)::text, ('MANUAL'::character varying)::text, ('CALCULADO'::character varying)::text])))
);


ALTER TABLE public.cliente_reajustes_aplicados OWNER TO postgres;

--
-- Name: cliente_reajustes_aplicados_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cliente_reajustes_aplicados_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cliente_reajustes_aplicados_id_seq OWNER TO postgres;

--
-- Name: cliente_reajustes_aplicados_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cliente_reajustes_aplicados_id_seq OWNED BY public.cliente_reajustes_aplicados.id;


--
-- Name: cliente_tratamentos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente_tratamentos (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    dependente_id bigint,
    data_atendimento date NOT NULL,
    descricao character varying(180) NOT NULL,
    categoria character varying(80),
    valor_tabela numeric(12,2) DEFAULT 0 NOT NULL,
    valor_coberto numeric(12,2) DEFAULT 0 NOT NULL,
    valor_coparticipacao numeric(12,2) DEFAULT 0 NOT NULL,
    origem character varying(40) DEFAULT 'INTERNO'::character varying NOT NULL,
    referencia_externa character varying(100),
    payload jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ck_cliente_tratamentos_origem CHECK (((origem)::text = ANY ((ARRAY['INTERNO'::character varying, 'S4E'::character varying, 'IMPORTACAO'::character varying, 'MANUAL'::character varying])::text[])))
);


ALTER TABLE public.cliente_tratamentos OWNER TO postgres;

--
-- Name: cliente_tratamentos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

ALTER TABLE public.cliente_tratamentos ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.cliente_tratamentos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: cliente_vendedor_historico; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente_vendedor_historico (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    vendedor_id bigint NOT NULL,
    inicio_em date NOT NULL,
    fim_em date,
    observacao character varying(255),
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.cliente_vendedor_historico OWNER TO postgres;

--
-- Name: cliente_vendedor_historico_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cliente_vendedor_historico_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cliente_vendedor_historico_id_seq OWNER TO postgres;

--
-- Name: cliente_vendedor_historico_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cliente_vendedor_historico_id_seq OWNED BY public.cliente_vendedor_historico.id;


--
-- Name: clientes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.clientes (
    id bigint NOT NULL,
    s4e_associado_id bigint,
    codigo_externo character varying(100),
    empresa_convenio_id bigint,
    reparticao_id bigint,
    vendedor_id bigint,
    forma_pagamento_id integer,
    nome character varying(150) NOT NULL,
    cpf character varying(14),
    rg character varying(30),
    matricula character varying(50),
    numero_carteira character varying(50),
    data_nascimento date,
    data_adesao date,
    email_principal character varying(160),
    telefone_principal character varying(30),
    mensalidade_atual numeric(12,2) DEFAULT 0 NOT NULL,
    situacao character varying(30) DEFAULT 'ATIVO'::character varying NOT NULL,
    observacoes text,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT clientes_situacao_check CHECK (((situacao)::text = ANY (ARRAY[('ATIVO'::character varying)::text, ('INADIMPLENTE'::character varying)::text, ('CANCELADO'::character varying)::text, ('SUSPENSO'::character varying)::text, ('PENDENTE'::character varying)::text])))
);


ALTER TABLE public.clientes OWNER TO postgres;

--
-- Name: clientes_contatos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.clientes_contatos (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    tipo_contato_id integer NOT NULL,
    valor character varying(180) NOT NULL,
    principal boolean DEFAULT false NOT NULL,
    observacao character varying(255),
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.clientes_contatos OWNER TO postgres;

--
-- Name: clientes_contatos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.clientes_contatos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.clientes_contatos_id_seq OWNER TO postgres;

--
-- Name: clientes_contatos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.clientes_contatos_id_seq OWNED BY public.clientes_contatos.id;


--
-- Name: clientes_enderecos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.clientes_enderecos (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    cep character varying(9),
    logradouro character varying(150) NOT NULL,
    numero character varying(20),
    complemento character varying(100),
    bairro character varying(100),
    municipio character varying(100),
    uf character(2),
    principal boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.clientes_enderecos OWNER TO postgres;

--
-- Name: clientes_enderecos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.clientes_enderecos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.clientes_enderecos_id_seq OWNER TO postgres;

--
-- Name: clientes_enderecos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.clientes_enderecos_id_seq OWNED BY public.clientes_enderecos.id;


--
-- Name: clientes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.clientes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.clientes_id_seq OWNER TO postgres;

--
-- Name: clientes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.clientes_id_seq OWNED BY public.clientes.id;


--
-- Name: dependentes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dependentes (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    s4e_dependente_id bigint,
    codigo_externo character varying(100),
    plano_id bigint,
    nome character varying(150) NOT NULL,
    cpf character varying(14),
    data_nascimento date,
    sexo character varying(20),
    grau_parentesco character varying(40),
    numero_carteira character varying(50),
    valor_plano numeric(12,2) DEFAULT 0 NOT NULL,
    situacao character varying(30) DEFAULT 'ATIVO'::character varying NOT NULL,
    observacao text,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT dependentes_sexo_check CHECK (((sexo)::text = ANY (ARRAY[('MASCULINO'::character varying)::text, ('FEMININO'::character varying)::text, ('OUTRO'::character varying)::text]))),
    CONSTRAINT dependentes_situacao_check CHECK (((situacao)::text = ANY (ARRAY[('ATIVO'::character varying)::text, ('INATIVO'::character varying)::text, ('CANCELADO'::character varying)::text, ('SUSPENSO'::character varying)::text])))
);


ALTER TABLE public.dependentes OWNER TO postgres;

--
-- Name: dependentes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.dependentes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.dependentes_id_seq OWNER TO postgres;

--
-- Name: dependentes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.dependentes_id_seq OWNED BY public.dependentes.id;


--
-- Name: empresas_convenio; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.empresas_convenio (
    id bigint NOT NULL,
    reparticao_id bigint,
    codigo_externo character varying(80),
    nome_fantasia character varying(150) NOT NULL,
    razao_social character varying(180),
    cnpj character varying(18),
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.empresas_convenio OWNER TO postgres;

--
-- Name: empresas_convenio_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.empresas_convenio_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.empresas_convenio_id_seq OWNER TO postgres;

--
-- Name: empresas_convenio_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.empresas_convenio_id_seq OWNED BY public.empresas_convenio.id;


--
-- Name: formas_pagamento; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.formas_pagamento (
    id integer NOT NULL,
    codigo character varying(40) NOT NULL,
    descricao character varying(120) NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.formas_pagamento OWNER TO postgres;

--
-- Name: formas_pagamento_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.formas_pagamento_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.formas_pagamento_id_seq OWNER TO postgres;

--
-- Name: formas_pagamento_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.formas_pagamento_id_seq OWNED BY public.formas_pagamento.id;


--
-- Name: indices_reajuste; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.indices_reajuste (
    id bigint NOT NULL,
    indice_nome character varying(50) NOT NULL,
    ano smallint NOT NULL,
    periodo_inicio date NOT NULL,
    periodo_fim date NOT NULL,
    percentual numeric(8,4) NOT NULL,
    origem character varying(120) NOT NULL,
    observacao character varying(255),
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ck_indices_reajuste_periodo CHECK ((periodo_fim >= periodo_inicio))
);


ALTER TABLE public.indices_reajuste OWNER TO postgres;

--
-- Name: indices_reajuste_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.indices_reajuste_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.indices_reajuste_id_seq OWNER TO postgres;

--
-- Name: indices_reajuste_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.indices_reajuste_id_seq OWNED BY public.indices_reajuste.id;


--
-- Name: menu_permissoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.menu_permissoes (
    menu_id integer NOT NULL,
    permissao_id integer NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.menu_permissoes OWNER TO postgres;

--
-- Name: menus; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.menus (
    id integer NOT NULL,
    parent_id integer,
    titulo character varying(120) NOT NULL,
    rota character varying(255),
    icon character varying(120),
    ordem integer DEFAULT 0 NOT NULL,
    tipo character varying(20) NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT menus_tipo_check CHECK (((tipo)::text = ANY (ARRAY[('GRUPO'::character varying)::text, ('ITEM'::character varying)::text])))
);


ALTER TABLE public.menus OWNER TO postgres;

--
-- Name: menus_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.menus_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.menus_id_seq OWNER TO postgres;

--
-- Name: menus_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.menus_id_seq OWNED BY public.menus.id;


--
-- Name: perfil_permissoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.perfil_permissoes (
    perfil_id integer NOT NULL,
    permissao_id integer NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.perfil_permissoes OWNER TO postgres;

--
-- Name: perfis; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.perfis (
    id integer NOT NULL,
    nome character varying(80) NOT NULL,
    descricao character varying(255),
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.perfis OWNER TO postgres;

--
-- Name: perfis_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.perfis_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.perfis_id_seq OWNER TO postgres;

--
-- Name: perfis_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.perfis_id_seq OWNED BY public.perfis.id;


--
-- Name: permissoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.permissoes (
    id integer NOT NULL,
    codigo character varying(120) NOT NULL,
    descricao character varying(255) NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.permissoes OWNER TO postgres;

--
-- Name: permissoes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.permissoes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.permissoes_id_seq OWNER TO postgres;

--
-- Name: permissoes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.permissoes_id_seq OWNED BY public.permissoes.id;


--
-- Name: planos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.planos (
    id bigint NOT NULL,
    codigo_externo character varying(80),
    nome character varying(150) NOT NULL,
    modalidade character varying(20) NOT NULL,
    registro_ans character varying(40),
    descricao text,
    valor_titular numeric(12,2) DEFAULT 0 NOT NULL,
    valor_dependente numeric(12,2) DEFAULT 0 NOT NULL,
    permite_cashback boolean DEFAULT false NOT NULL,
    permite_indicacao boolean DEFAULT false NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    s4e_plano_id bigint,
    s4e_empresa_id bigint,
    valor_agregado numeric(12,2) DEFAULT 0 NOT NULL,
    s4e_data_inicio date,
    s4e_data_fim_comercializacao date,
    s4e_data_suspensao date,
    CONSTRAINT planos_modalidade_check CHECK (((modalidade)::text = ANY (ARRAY[('LEGADO'::character varying)::text, ('NOVO'::character varying)::text])))
);


ALTER TABLE public.planos OWNER TO postgres;

--
-- Name: planos_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.planos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.planos_id_seq OWNER TO postgres;

--
-- Name: planos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.planos_id_seq OWNED BY public.planos.id;


--
-- Name: propostas_migracao; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.propostas_migracao (
    id bigint NOT NULL,
    simulacao_id bigint NOT NULL,
    numero_proposta character varying(60),
    status character varying(20) DEFAULT 'RASCUNHO'::character varying NOT NULL,
    documento_url character varying(255),
    payload_envio jsonb,
    payload_retorno jsonb,
    aprovado_por_usuario_id bigint,
    aprovado_em timestamp with time zone,
    data_envio timestamp with time zone,
    data_resposta timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    usuario_responsavel_validacao_id bigint,
    data_inicio_validacao timestamp without time zone,
    data_conclusao_validacao timestamp without time zone,
    motivo_pendencia text,
    observacao_validacao text,
    checklist_validacao jsonb,
    CONSTRAINT propostas_migracao_status_check CHECK (((status)::text = ANY (ARRAY[('RASCUNHO'::character varying)::text, ('EM_APROVACAO'::character varying)::text, ('PENDENTE_VALIDACAO'::character varying)::text, ('EM_VALIDACAO'::character varying)::text, ('AJUSTE_SOLICITADO'::character varying)::text, ('APROVADA'::character varying)::text, ('REPROVADA'::character varying)::text, ('ENVIADA'::character varying)::text, ('ACEITA'::character varying)::text, ('RECUSADA'::character varying)::text, ('CANCELADA'::character varying)::text])))
);


ALTER TABLE public.propostas_migracao OWNER TO postgres;

--
-- Name: propostas_migracao_aprovacoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.propostas_migracao_aprovacoes (
    id bigint NOT NULL,
    proposta_migracao_id bigint NOT NULL,
    nivel smallint DEFAULT 1 NOT NULL,
    status character varying(20) NOT NULL,
    usuario_responsavel_id bigint,
    usuario_acao_id bigint,
    observacao character varying(255),
    acao_em timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT propostas_migracao_aprovacoes_status_check CHECK (((status)::text = ANY (ARRAY[('PENDENTE'::character varying)::text, ('APROVADA'::character varying)::text, ('REPROVADA'::character varying)::text])))
);


ALTER TABLE public.propostas_migracao_aprovacoes OWNER TO postgres;

--
-- Name: propostas_migracao_aprovacoes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.propostas_migracao_aprovacoes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.propostas_migracao_aprovacoes_id_seq OWNER TO postgres;

--
-- Name: propostas_migracao_aprovacoes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.propostas_migracao_aprovacoes_id_seq OWNED BY public.propostas_migracao_aprovacoes.id;


--
-- Name: propostas_migracao_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.propostas_migracao_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.propostas_migracao_id_seq OWNER TO postgres;

--
-- Name: propostas_migracao_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.propostas_migracao_id_seq OWNED BY public.propostas_migracao.id;


--
-- Name: refresh_tokens; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.refresh_tokens (
    id bigint NOT NULL,
    usuario_id bigint NOT NULL,
    token character varying(255) NOT NULL,
    expires_at timestamp with time zone NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.refresh_tokens OWNER TO postgres;

--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.refresh_tokens_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.refresh_tokens_id_seq OWNER TO postgres;

--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.refresh_tokens_id_seq OWNED BY public.refresh_tokens.id;


--
-- Name: regras_migracao; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.regras_migracao (
    id bigint NOT NULL,
    nome character varying(150) NOT NULL,
    descricao text,
    plano_origem_id bigint,
    plano_destino_id bigint,
    indice_nome_padrao character varying(50) DEFAULT 'INPC'::character varying NOT NULL,
    aplica_cashback boolean DEFAULT false NOT NULL,
    aplica_indicacao boolean DEFAULT false NOT NULL,
    permite_dependente boolean DEFAULT true NOT NULL,
    formula_json jsonb,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.regras_migracao OWNER TO postgres;

--
-- Name: regras_migracao_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.regras_migracao_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.regras_migracao_id_seq OWNER TO postgres;

--
-- Name: regras_migracao_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.regras_migracao_id_seq OWNED BY public.regras_migracao.id;


--
-- Name: reparticoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.reparticoes (
    id bigint NOT NULL,
    codigo_externo character varying(80),
    nome character varying(150) NOT NULL,
    tipo character varying(30) DEFAULT 'PUBLICO'::character varying NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT reparticoes_tipo_check CHECK (((tipo)::text = ANY (ARRAY[('PUBLICO'::character varying)::text, ('PRIVADO'::character varying)::text, ('MISTO'::character varying)::text])))
);


ALTER TABLE public.reparticoes OWNER TO postgres;

--
-- Name: reparticoes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.reparticoes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reparticoes_id_seq OWNER TO postgres;

--
-- Name: reparticoes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.reparticoes_id_seq OWNED BY public.reparticoes.id;


--
-- Name: s4e_associados_cache; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.s4e_associados_cache (
    id bigint NOT NULL,
    cliente_id bigint,
    s4e_associado_id bigint NOT NULL,
    cpf character varying(14),
    nome character varying(150),
    hash_conteudo character(64),
    payload jsonb NOT NULL,
    sincronizado_em timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.s4e_associados_cache OWNER TO postgres;

--
-- Name: s4e_associados_cache_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.s4e_associados_cache_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.s4e_associados_cache_id_seq OWNER TO postgres;

--
-- Name: s4e_associados_cache_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.s4e_associados_cache_id_seq OWNED BY public.s4e_associados_cache.id;


--
-- Name: s4e_dependentes_cache; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.s4e_dependentes_cache (
    id bigint NOT NULL,
    dependente_id bigint,
    cliente_id bigint,
    s4e_dependente_id bigint NOT NULL,
    cpf character varying(14),
    nome character varying(150),
    payload jsonb NOT NULL,
    sincronizado_em timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.s4e_dependentes_cache OWNER TO postgres;

--
-- Name: s4e_dependentes_cache_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.s4e_dependentes_cache_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.s4e_dependentes_cache_id_seq OWNER TO postgres;

--
-- Name: s4e_dependentes_cache_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.s4e_dependentes_cache_id_seq OWNED BY public.s4e_dependentes_cache.id;


--
-- Name: s4e_mensalidades_cache; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.s4e_mensalidades_cache (
    id bigint NOT NULL,
    cliente_id bigint,
    s4e_associado_id bigint,
    competencia date,
    vencimento date,
    valor numeric(12,2) DEFAULT 0 NOT NULL,
    status character varying(30),
    linha_digitavel character varying(255),
    payload jsonb NOT NULL,
    sincronizado_em timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.s4e_mensalidades_cache OWNER TO postgres;

--
-- Name: s4e_mensalidades_cache_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.s4e_mensalidades_cache_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.s4e_mensalidades_cache_id_seq OWNER TO postgres;

--
-- Name: s4e_mensalidades_cache_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.s4e_mensalidades_cache_id_seq OWNED BY public.s4e_mensalidades_cache.id;


--
-- Name: s4e_sync_execucoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.s4e_sync_execucoes (
    id bigint NOT NULL,
    proposta_migracao_id bigint,
    tipo character varying(40) NOT NULL,
    chave_busca character varying(120),
    status character varying(20) DEFAULT 'PENDENTE'::character varying NOT NULL,
    request_payload jsonb,
    response_payload jsonb,
    http_status integer,
    erro text,
    usuario_id bigint,
    executado_em timestamp with time zone DEFAULT now() NOT NULL,
    finalizado_em timestamp with time zone,
    CONSTRAINT s4e_sync_execucoes_status_check CHECK (((status)::text = ANY (ARRAY[('PENDENTE'::character varying)::text, ('SUCESSO'::character varying)::text, ('ERRO'::character varying)::text]))),
    CONSTRAINT s4e_sync_execucoes_tipo_check CHECK (((tipo)::text = ANY (ARRAY[('BUSCA_ASSOCIADO'::character varying)::text, ('MENSALIDADES'::character varying)::text, ('HISTORICO'::character varying)::text, ('NOVO_USUARIO'::character varying)::text, ('NOVO_DEPENDENTE'::character varying)::text, ('OUTRO'::character varying)::text])))
);


ALTER TABLE public.s4e_sync_execucoes OWNER TO postgres;

--
-- Name: s4e_sync_execucoes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.s4e_sync_execucoes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.s4e_sync_execucoes_id_seq OWNER TO postgres;

--
-- Name: s4e_sync_execucoes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.s4e_sync_execucoes_id_seq OWNED BY public.s4e_sync_execucoes.id;


--
-- Name: simulacoes_migracao; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.simulacoes_migracao (
    id bigint NOT NULL,
    cliente_id bigint NOT NULL,
    regra_migracao_id bigint,
    plano_atual_id bigint,
    plano_sugerido_id bigint,
    indice_nome character varying(50) DEFAULT 'INPC'::character varying NOT NULL,
    valor_mensalidade_atual numeric(12,2) NOT NULL,
    valor_mensalidade_corrigida numeric(12,2) NOT NULL,
    valor_mensalidade_sugerida numeric(12,2) NOT NULL,
    diferenca_absoluta numeric(12,2) NOT NULL,
    diferenca_percentual numeric(8,4) NOT NULL,
    cashback_estimado numeric(12,2) DEFAULT 0 NOT NULL,
    indicacao_estimado numeric(12,2) DEFAULT 0 NOT NULL,
    status character varying(20) DEFAULT 'RASCUNHO'::character varying NOT NULL,
    payload_calculo jsonb,
    criado_por_usuario_id bigint,
    aprovado_por_usuario_id bigint,
    aprovado_em timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT simulacoes_migracao_status_check CHECK (((status)::text = ANY (ARRAY[('RASCUNHO'::character varying)::text, ('EM_APROVACAO'::character varying)::text, ('APROVADA'::character varying)::text, ('RECUSADA'::character varying)::text, ('EFETIVADA'::character varying)::text])))
);


ALTER TABLE public.simulacoes_migracao OWNER TO postgres;

--
-- Name: simulacoes_migracao_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.simulacoes_migracao_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.simulacoes_migracao_id_seq OWNER TO postgres;

--
-- Name: simulacoes_migracao_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.simulacoes_migracao_id_seq OWNED BY public.simulacoes_migracao.id;


--
-- Name: simulacoes_migracao_itens; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.simulacoes_migracao_itens (
    id bigint NOT NULL,
    simulacao_id bigint NOT NULL,
    tipo_item character varying(30) NOT NULL,
    referencia character varying(100),
    descricao character varying(255) NOT NULL,
    valor_base numeric(12,2) DEFAULT 0 NOT NULL,
    percentual numeric(8,4),
    valor_resultante numeric(12,2) DEFAULT 0 NOT NULL,
    ordem integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT simulacoes_migracao_itens_tipo_item_check CHECK (((tipo_item)::text = ANY (ARRAY[('INDICE'::character varying)::text, ('DEPENDENTE'::character varying)::text, ('BENEFICIO'::character varying)::text, ('AJUSTE_MANUAL'::character varying)::text])))
);


ALTER TABLE public.simulacoes_migracao_itens OWNER TO postgres;

--
-- Name: simulacoes_migracao_itens_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.simulacoes_migracao_itens_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.simulacoes_migracao_itens_id_seq OWNER TO postgres;

--
-- Name: simulacoes_migracao_itens_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.simulacoes_migracao_itens_id_seq OWNED BY public.simulacoes_migracao_itens.id;


--
-- Name: tipos_contato; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tipos_contato (
    id integer NOT NULL,
    codigo character varying(40) NOT NULL,
    descricao character varying(120) NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.tipos_contato OWNER TO postgres;

--
-- Name: tipos_contato_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tipos_contato_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tipos_contato_id_seq OWNER TO postgres;

--
-- Name: tipos_contato_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tipos_contato_id_seq OWNED BY public.tipos_contato.id;


--
-- Name: usuario_metas_operacionais; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuario_metas_operacionais (
    id bigint NOT NULL,
    usuario_id bigint NOT NULL,
    competencia date NOT NULL,
    meta_simulacoes integer DEFAULT 0 NOT NULL,
    meta_validacoes integer DEFAULT 0 NOT NULL,
    meta_aprovacoes integer DEFAULT 0 NOT NULL,
    meta_envios integer DEFAULT 0 NOT NULL,
    meta_receita numeric(12,2) DEFAULT 0 NOT NULL,
    observacao text,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.usuario_metas_operacionais OWNER TO postgres;

--
-- Name: usuario_metas_operacionais_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuario_metas_operacionais_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuario_metas_operacionais_id_seq OWNER TO postgres;

--
-- Name: usuario_metas_operacionais_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuario_metas_operacionais_id_seq OWNED BY public.usuario_metas_operacionais.id;


--
-- Name: usuario_permissoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuario_permissoes (
    usuario_id bigint NOT NULL,
    permissao_id integer NOT NULL,
    efeito character varying(10) NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT usuario_permissoes_efeito_check CHECK (((efeito)::text = ANY (ARRAY[('ALLOW'::character varying)::text, ('DENY'::character varying)::text])))
);


ALTER TABLE public.usuario_permissoes OWNER TO postgres;

--
-- Name: usuario_preferencias; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuario_preferencias (
    usuario_id bigint NOT NULL,
    detalhe_variant_preferencia character varying(20) DEFAULT 'PROFESSIONAL'::character varying NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    CONSTRAINT usuario_preferencias_variant_ck CHECK (((detalhe_variant_preferencia)::text = ANY (ARRAY[('PROFESSIONAL'::character varying)::text, ('OPERATIONAL'::character varying)::text])))
);


ALTER TABLE public.usuario_preferencias OWNER TO postgres;

--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios (
    id bigint NOT NULL,
    nome character varying(150) NOT NULL,
    email character varying(160) NOT NULL,
    senha_hash character varying(255) NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    ultimo_login_em timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    adesionista boolean DEFAULT false NOT NULL,
    operador boolean DEFAULT false NOT NULL,
    supervisor boolean DEFAULT false NOT NULL,
    supervisor_usuario_id bigint
);


ALTER TABLE public.usuarios OWNER TO postgres;

--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuarios_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_id_seq OWNER TO postgres;

--
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- Name: usuarios_perfis; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios_perfis (
    usuario_id bigint NOT NULL,
    perfil_id integer NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.usuarios_perfis OWNER TO postgres;

--
-- Name: usuarios_reset_senha; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios_reset_senha (
    id bigint NOT NULL,
    usuario_id bigint NOT NULL,
    token character varying(255) NOT NULL,
    expires_at timestamp with time zone NOT NULL,
    used_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.usuarios_reset_senha OWNER TO postgres;

--
-- Name: usuarios_reset_senha_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuarios_reset_senha_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_reset_senha_id_seq OWNER TO postgres;

--
-- Name: usuarios_reset_senha_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuarios_reset_senha_id_seq OWNED BY public.usuarios_reset_senha.id;


--
-- Name: vendedor_comissoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.vendedor_comissoes (
    id bigint NOT NULL,
    vendedor_id bigint NOT NULL,
    proposta_migracao_id bigint,
    cliente_id bigint,
    competencia date NOT NULL,
    descricao character varying(160) NOT NULL,
    base_calculo numeric(12,2) DEFAULT 0 NOT NULL,
    percentual numeric(8,4) DEFAULT 0 NOT NULL,
    valor numeric(12,2) DEFAULT 0 NOT NULL,
    status character varying(20) DEFAULT 'PENDENTE'::character varying NOT NULL,
    observacao text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT vendedor_comissoes_status_check CHECK (((status)::text = ANY (ARRAY[('PENDENTE'::character varying)::text, ('APROVADA'::character varying)::text, ('PAGA'::character varying)::text, ('CANCELADA'::character varying)::text])))
);


ALTER TABLE public.vendedor_comissoes OWNER TO postgres;

--
-- Name: vendedor_comissoes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.vendedor_comissoes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.vendedor_comissoes_id_seq OWNER TO postgres;

--
-- Name: vendedor_comissoes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.vendedor_comissoes_id_seq OWNED BY public.vendedor_comissoes.id;


--
-- Name: vendedor_premiacoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.vendedor_premiacoes (
    id bigint NOT NULL,
    vendedor_id bigint NOT NULL,
    competencia date NOT NULL,
    titulo character varying(160) NOT NULL,
    criterio character varying(160),
    valor numeric(12,2) DEFAULT 0 NOT NULL,
    status character varying(20) DEFAULT 'PREVISTA'::character varying NOT NULL,
    observacao text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT vendedor_premiacoes_status_check CHECK (((status)::text = ANY (ARRAY[('PREVISTA'::character varying)::text, ('APROVADA'::character varying)::text, ('PAGA'::character varying)::text, ('CANCELADA'::character varying)::text])))
);


ALTER TABLE public.vendedor_premiacoes OWNER TO postgres;

--
-- Name: vendedor_premiacoes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.vendedor_premiacoes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.vendedor_premiacoes_id_seq OWNER TO postgres;

--
-- Name: vendedor_premiacoes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.vendedor_premiacoes_id_seq OWNED BY public.vendedor_premiacoes.id;


--
-- Name: vendedores; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.vendedores (
    id bigint NOT NULL,
    usuario_id bigint,
    codigo_externo character varying(80),
    nome character varying(150) NOT NULL,
    email character varying(160),
    telefone character varying(30),
    tipo_vinculo character varying(20) DEFAULT 'EXTERNO'::character varying NOT NULL,
    ativo boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT vendedores_tipo_vinculo_check CHECK (((tipo_vinculo)::text = ANY (ARRAY[('INTERNO'::character varying)::text, ('EXTERNO'::character varying)::text, ('PARCEIRO'::character varying)::text])))
);


ALTER TABLE public.vendedores OWNER TO postgres;

--
-- Name: vendedores_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.vendedores_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.vendedores_id_seq OWNER TO postgres;

--
-- Name: vendedores_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.vendedores_id_seq OWNED BY public.vendedores.id;


--
-- Name: auditoria_eventos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auditoria_eventos ALTER COLUMN id SET DEFAULT nextval('public.auditoria_eventos_id_seq'::regclass);


--
-- Name: cliente_planos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_planos ALTER COLUMN id SET DEFAULT nextval('public.cliente_planos_id_seq'::regclass);


--
-- Name: cliente_reajustes_aplicados id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_reajustes_aplicados ALTER COLUMN id SET DEFAULT nextval('public.cliente_reajustes_aplicados_id_seq'::regclass);


--
-- Name: cliente_vendedor_historico id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_vendedor_historico ALTER COLUMN id SET DEFAULT nextval('public.cliente_vendedor_historico_id_seq'::regclass);


--
-- Name: clientes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes ALTER COLUMN id SET DEFAULT nextval('public.clientes_id_seq'::regclass);


--
-- Name: clientes_contatos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes_contatos ALTER COLUMN id SET DEFAULT nextval('public.clientes_contatos_id_seq'::regclass);


--
-- Name: clientes_enderecos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes_enderecos ALTER COLUMN id SET DEFAULT nextval('public.clientes_enderecos_id_seq'::regclass);


--
-- Name: dependentes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dependentes ALTER COLUMN id SET DEFAULT nextval('public.dependentes_id_seq'::regclass);


--
-- Name: empresas_convenio id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresas_convenio ALTER COLUMN id SET DEFAULT nextval('public.empresas_convenio_id_seq'::regclass);


--
-- Name: formas_pagamento id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.formas_pagamento ALTER COLUMN id SET DEFAULT nextval('public.formas_pagamento_id_seq'::regclass);


--
-- Name: indices_reajuste id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.indices_reajuste ALTER COLUMN id SET DEFAULT nextval('public.indices_reajuste_id_seq'::regclass);


--
-- Name: menus id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menus ALTER COLUMN id SET DEFAULT nextval('public.menus_id_seq'::regclass);


--
-- Name: perfis id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.perfis ALTER COLUMN id SET DEFAULT nextval('public.perfis_id_seq'::regclass);


--
-- Name: permissoes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permissoes ALTER COLUMN id SET DEFAULT nextval('public.permissoes_id_seq'::regclass);


--
-- Name: planos id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planos ALTER COLUMN id SET DEFAULT nextval('public.planos_id_seq'::regclass);


--
-- Name: propostas_migracao id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao ALTER COLUMN id SET DEFAULT nextval('public.propostas_migracao_id_seq'::regclass);


--
-- Name: propostas_migracao_aprovacoes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao_aprovacoes ALTER COLUMN id SET DEFAULT nextval('public.propostas_migracao_aprovacoes_id_seq'::regclass);


--
-- Name: refresh_tokens id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.refresh_tokens ALTER COLUMN id SET DEFAULT nextval('public.refresh_tokens_id_seq'::regclass);


--
-- Name: regras_migracao id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.regras_migracao ALTER COLUMN id SET DEFAULT nextval('public.regras_migracao_id_seq'::regclass);


--
-- Name: reparticoes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reparticoes ALTER COLUMN id SET DEFAULT nextval('public.reparticoes_id_seq'::regclass);


--
-- Name: s4e_associados_cache id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_associados_cache ALTER COLUMN id SET DEFAULT nextval('public.s4e_associados_cache_id_seq'::regclass);


--
-- Name: s4e_dependentes_cache id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_dependentes_cache ALTER COLUMN id SET DEFAULT nextval('public.s4e_dependentes_cache_id_seq'::regclass);


--
-- Name: s4e_mensalidades_cache id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_mensalidades_cache ALTER COLUMN id SET DEFAULT nextval('public.s4e_mensalidades_cache_id_seq'::regclass);


--
-- Name: s4e_sync_execucoes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_sync_execucoes ALTER COLUMN id SET DEFAULT nextval('public.s4e_sync_execucoes_id_seq'::regclass);


--
-- Name: simulacoes_migracao id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao ALTER COLUMN id SET DEFAULT nextval('public.simulacoes_migracao_id_seq'::regclass);


--
-- Name: simulacoes_migracao_itens id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao_itens ALTER COLUMN id SET DEFAULT nextval('public.simulacoes_migracao_itens_id_seq'::regclass);


--
-- Name: tipos_contato id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_contato ALTER COLUMN id SET DEFAULT nextval('public.tipos_contato_id_seq'::regclass);


--
-- Name: usuario_metas_operacionais id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_metas_operacionais ALTER COLUMN id SET DEFAULT nextval('public.usuario_metas_operacionais_id_seq'::regclass);


--
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- Name: usuarios_reset_senha id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios_reset_senha ALTER COLUMN id SET DEFAULT nextval('public.usuarios_reset_senha_id_seq'::regclass);


--
-- Name: vendedor_comissoes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_comissoes ALTER COLUMN id SET DEFAULT nextval('public.vendedor_comissoes_id_seq'::regclass);


--
-- Name: vendedor_premiacoes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_premiacoes ALTER COLUMN id SET DEFAULT nextval('public.vendedor_premiacoes_id_seq'::regclass);


--
-- Name: vendedores id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedores ALTER COLUMN id SET DEFAULT nextval('public.vendedores_id_seq'::regclass);


--
-- Data for Name: auditoria_eventos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.auditoria_eventos (id, usuario_id, entidade, entidade_id, acao, dados_antes, dados_depois, metadados, created_at) FROM stdin;
\.


--
-- Data for Name: cliente_pagamentos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cliente_pagamentos (id, cliente_id, competencia, data_pagamento, valor_cobrado, valor_pago, status, origem, referencia_externa, observacao, payload, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: cliente_planos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cliente_planos (id, cliente_id, plano_id, origem, data_inicio, data_fim, valor_mensal, status, atual, created_at, updated_at, adesionista_usuario_id, adesionista_nome) FROM stdin;
1	1	2	MIGRACAO	2008-05-29	\N	65.00	ATIVO	t	2026-03-23 15:44:00.535105-03	2026-03-23 15:44:00.535105-03	\N	\N
2	2	4	MIGRACAO	2011-02-02	\N	109.00	ATIVO	t	2026-03-23 15:44:00.77544-03	2026-03-23 15:44:00.77544-03	\N	CASSIA MARA ALVES GOMES PINA
3	3	2	MIGRACAO	2013-10-30	\N	89.00	ATIVO	t	2026-03-23 15:44:01.072661-03	2026-03-23 15:44:01.072661-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
4	4	4	MIGRACAO	2013-10-29	\N	325.00	ATIVO	t	2026-03-23 15:44:01.454971-03	2026-03-23 15:44:01.454971-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
5	5	4	MIGRACAO	2024-04-16	\N	2484.00	ATIVO	t	2026-03-23 15:44:01.637957-03	2026-03-23 15:44:01.637957-03	\N	\N
6	6	5	MIGRACAO	2015-03-02	\N	336.00	ATIVO	t	2026-03-23 15:44:02.138203-03	2026-03-23 15:44:02.138203-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
7	7	5	MIGRACAO	2015-06-09	\N	47.00	ATIVO	t	2026-03-23 15:44:02.411643-03	2026-03-23 15:44:02.411643-03	\N	JAMILE DE FARO TELES BOMFIM
8	8	4	MIGRACAO	2015-09-08	\N	47.00	ATIVO	t	2026-03-23 15:44:02.698615-03	2026-03-23 15:44:02.698615-03	\N	LILIA SANTANA MARTINEZ GARCIA - VENDEDOR
9	9	5	MIGRACAO	2016-03-29	\N	47.00	ATIVO	t	2026-03-23 15:44:02.815968-03	2026-03-23 15:44:02.815968-03	\N	\N
10	10	4	MIGRACAO	2016-10-20	\N	35.00	ATIVO	t	2026-03-23 15:44:02.988054-03	2026-03-23 15:44:02.988054-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
11	11	5	MIGRACAO	2017-09-26	\N	44.00	ATIVO	t	2026-03-23 15:44:03.104967-03	2026-03-23 15:44:03.104967-03	\N	\N
12	12	4	MIGRACAO	2018-07-31	\N	35.00	ATIVO	t	2026-03-23 15:44:03.295235-03	2026-03-23 15:44:03.295235-03	\N	ANDREA SANTANA DE SOUZA - VENDEDOR
13	13	2	MIGRACAO	2018-08-05	\N	979.00	ATIVO	t	2026-03-23 15:44:03.475135-03	2026-03-23 15:44:03.475135-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
14	14	4	MIGRACAO	2019-05-21	\N	35.00	ATIVO	t	2026-03-23 15:44:03.59793-03	2026-03-23 15:44:03.59793-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
15	15	2	MIGRACAO	2020-03-16	\N	979.00	ATIVO	t	2026-03-23 15:44:03.837034-03	2026-03-23 15:44:03.837034-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
16	16	4	MIGRACAO	2021-01-26	\N	36.00	ATIVO	t	2026-03-23 15:44:03.941913-03	2026-03-23 15:44:03.941913-03	\N	ANDREA SANTANA DE SOUZA - VENDEDOR
17	17	5	MIGRACAO	2021-04-29	\N	55.00	ATIVO	t	2026-03-23 15:44:04.218416-03	2026-03-23 15:44:04.218416-03	\N	NUBIA DE ARAUJO GONZAGA - VENDEDOR
18	18	4	MIGRACAO	2021-05-05	\N	35.00	ATIVO	t	2026-03-23 15:44:04.334987-03	2026-03-23 15:44:04.334987-03	\N	NUBIA DE ARAUJO GONZAGA - VENDEDOR
19	19	5	MIGRACAO	2021-05-23	\N	54.00	ATIVO	t	2026-03-23 15:44:04.558418-03	2026-03-23 15:44:04.558418-03	\N	NUBIA DE ARAUJO GONZAGA - VENDEDOR
20	20	2	MIGRACAO	2021-05-29	\N	105.00	ATIVO	t	2026-03-23 15:44:04.699533-03	2026-03-23 15:44:04.699533-03	\N	SANDRO MARCIO DE JESUS SILVA
21	21	4	MIGRACAO	2021-06-09	\N	49.00	ATIVO	t	2026-03-23 15:44:04.835445-03	2026-03-23 15:44:04.835445-03	\N	NUBIA DE ARAUJO GONZAGA - VENDEDOR
22	22	4	MIGRACAO	2021-06-21	\N	30.00	ATIVO	t	2026-03-23 15:44:04.936548-03	2026-03-23 15:44:04.936548-03	\N	MILA BRITO BARBOSA
23	23	4	MIGRACAO	2021-08-02	\N	35.00	ATIVO	t	2026-03-23 15:44:05.128683-03	2026-03-23 15:44:05.128683-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
24	24	5	MIGRACAO	2021-08-29	\N	519.00	ATIVO	t	2026-03-23 15:44:05.230154-03	2026-03-23 15:44:05.230154-03	\N	\N
25	25	2	MIGRACAO	2021-11-29	\N	80.00	ATIVO	t	2026-03-23 15:44:05.351937-03	2026-03-23 15:44:05.351937-03	\N	ANDREA SANTANA DE SOUZA - VENDEDOR
26	26	4	MIGRACAO	2022-02-20	\N	44.00	ATIVO	t	2026-03-23 15:44:05.46812-03	2026-03-23 15:44:05.46812-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
27	27	4	MIGRACAO	2022-03-13	\N	44.00	ATIVO	t	2026-03-23 15:44:05.601739-03	2026-03-23 15:44:05.601739-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
28	28	2	MIGRACAO	2022-03-29	\N	979.00	ATIVO	t	2026-03-23 15:44:05.755999-03	2026-03-23 15:44:05.755999-03	\N	ANDERSON LUIZ MORAIS CORREIA - VENDEDOR
\.


--
-- Data for Name: cliente_reajustes_aplicados; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cliente_reajustes_aplicados (id, cliente_id, indice_reajuste_id, competencia, percentual_aplicado, valor_antes, valor_depois, fonte, observacao, aplicado_por_usuario_id, created_at) FROM stdin;
\.


--
-- Data for Name: cliente_tratamentos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cliente_tratamentos (id, cliente_id, dependente_id, data_atendimento, descricao, categoria, valor_tabela, valor_coberto, valor_coparticipacao, origem, referencia_externa, payload, created_at, updated_at) FROM stdin;
1	8	\N	2025-02-01	CONSULTA ODONTOLÓGICA INICIAL	DIAGNOSTICO	8.41	8.41	0.00	IMPORTACAO	1798319S:135393:13539300:81000065:01/02/2025	{"gto": "1798319S", "dataGTO": "01/02/2025", "nomeUsuario": "VILMA SANTOS DE JESUS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "13539300", "codigoProcedimento": "81000065", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "135393"}	2026-03-23 15:46:52.565257-03	2026-03-23 15:46:52.565257-03
2	8	\N	2025-02-01	RASPAGEM SUPRA-GENGIVAL	PERIODONTIA	23.63	23.63	0.00	IMPORTACAO	1798319S:135393:13539300:85300047:01/02/2025	{"gto": "1798319S", "dataGTO": "01/02/2025", "nomeUsuario": "VILMA SANTOS DE JESUS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "13539300", "codigoProcedimento": "85300047", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "135393"}	2026-03-23 15:46:52.595721-03	2026-03-23 15:46:52.595721-03
3	8	\N	2025-02-01	PROFILAXIA: POLIMENTO CORONÁRIO	PREVENÇÃO	23.63	23.63	0.00	IMPORTACAO	1798319S:135393:13539300:84000198:01/02/2025	{"gto": "1798319S", "dataGTO": "01/02/2025", "nomeUsuario": "VILMA SANTOS DE JESUS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "13539300", "codigoProcedimento": "84000198", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "135393"}	2026-03-23 15:46:52.62522-03	2026-03-23 15:46:52.62522-03
4	23	\N	2025-09-01	RESTAURAÇÃO EM RESINA FOTOPOLIMERIZÁVEL  2 FACES	DENTÍSTICA (RESTAURAÇÕES)	30.00	30.00	0.00	IMPORTACAO	1826770S:150608:15060800:85100200:01/09/2025	{"gto": "1826770S", "dataGTO": "01/09/2025", "nomeUsuario": "INAIE MACEDO CARQUEIJA DA SILVA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "15060800", "codigoProcedimento": "85100200", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "150608"}	2026-03-23 15:47:06.220069-03	2026-03-23 15:47:06.220069-03
5	20	\N	2025-06-02	CONSULTA ODONTOLÓGICA INICIAL	DIAGNOSTICO	4.75	4.75	0.00	IMPORTACAO	1814854S:150232:15023200:81000065:02/06/2025	{"gto": "1814854S", "dataGTO": "02/06/2025", "nomeUsuario": "ANA LUIZA SILVA SANTOS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "15023200", "codigoProcedimento": "81000065", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "150232"}	2026-03-23 15:47:22.268688-03	2026-03-23 15:47:22.268688-03
6	20	\N	2025-06-02	MANUTENÇÃO DE APARELHO ORTODÔNTICO - APARELHO REMOVÍVEL	ORTODONTIA (APARELHO FIXO METÁLICO)	40.00	40.00	0.00	IMPORTACAO	1814846S:150232:15023200:86000373:02/06/2025	{"gto": "1814846S", "dataGTO": "02/06/2025", "nomeUsuario": "ANA LUIZA SILVA SANTOS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "15023200", "codigoProcedimento": "86000373", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "150232"}	2026-03-23 15:47:24.177505-03	2026-03-23 15:47:24.177505-03
7	16	\N	2025-09-02	RESTAURAÇÃO EM RESINA FOTOPOLIMERIZÁVEL  2 FACES	DENTÍSTICA (RESTAURAÇÕES)	26.77	26.77	0.00	IMPORTACAO	1826929S:149384:14938404:85100200:02/09/2025	{"gto": "1826929S", "dataGTO": "02/09/2025", "nomeUsuario": "SHEILA NELI DE OLIVEIRA COSTA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14938404", "codigoProcedimento": "85100200", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "149384"}	2026-03-23 15:47:30.369355-03	2026-03-23 15:47:30.369355-03
8	16	\N	2025-09-02	TRATAMENTO ENDODÔNTICO BIRRADICULAR	ENDODONTIA	107.02	107.02	0.00	IMPORTACAO	1826934S:149384:14938404:85200140:02/09/2025	{"gto": "1826934S", "dataGTO": "02/09/2025", "nomeUsuario": "SHEILA NELI DE OLIVEIRA COSTA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14938404", "codigoProcedimento": "85200140", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "149384"}	2026-03-23 15:47:30.411095-03	2026-03-23 15:47:30.411095-03
9	16	\N	2025-09-02	RADIOGRAFIA PERIAPICAL	RADIOLOGIA	6.42	6.42	0.00	IMPORTACAO	1826934S:149384:14938404:91000421:02/09/2025	{"gto": "1826934S", "dataGTO": "02/09/2025", "nomeUsuario": "SHEILA NELI DE OLIVEIRA COSTA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14938404", "codigoProcedimento": "91000421", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "149384"}	2026-03-23 15:47:30.429842-03	2026-03-23 15:47:30.429842-03
10	5	\N	2025-01-03	RESTAURAÇÃO EM RESINA FOTOPOLIMERIZÁVEL  2 FACES	DENTÍSTICA (RESTAURAÇÕES)	34.05	34.05	0.00	IMPORTACAO	1794435S:130492:13049203:85100200:03/01/2025	{"gto": "1794435S", "dataGTO": "03/01/2025", "nomeUsuario": "FREDSON DE SOUZA SANTOS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "13049203", "codigoProcedimento": "85100200", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "130492"}	2026-03-23 15:47:40.158004-03	2026-03-23 15:47:40.158004-03
11	3	\N	2025-04-03	REMOÇÃO DE APARELHO ORTODÔNTICO FIXO	ORTODONTIA (APARELHO FIXO METÁLICO)	62.00	62.00	0.00	IMPORTACAO	1807882S:128836:12883600:86000374:03/04/2025	{"gto": "1807882S", "dataGTO": "03/04/2025", "nomeUsuario": "MIRIAN OLIVEIRA SANTOS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "12883600", "codigoProcedimento": "86000374", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "128836"}	2026-03-23 15:47:44.836776-03	2026-03-23 15:47:44.836776-03
12	3	\N	2025-04-03	CONTENÇÃO FIXA - POR ARCADA	ORTODONTIA (APARELHO FIXO METÁLICO)	65.00	65.00	0.00	IMPORTACAO	1807882S:128836:12883600:86000209:03/04/2025	{"gto": "1807882S", "dataGTO": "03/04/2025", "nomeUsuario": "MIRIAN OLIVEIRA SANTOS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "12883600", "codigoProcedimento": "86000209", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "128836"}	2026-03-23 15:47:44.939723-03	2026-03-23 15:47:44.939723-03
13	3	\N	2025-04-03	PLACA DE HAWLEY	ORTODONTIA (APARELHO FIXO METÁLICO)	65.00	65.00	0.00	IMPORTACAO	1807882S:128836:12883600:86000462:03/04/2025	{"gto": "1807882S", "dataGTO": "03/04/2025", "nomeUsuario": "MIRIAN OLIVEIRA SANTOS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "12883600", "codigoProcedimento": "86000462", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "128836"}	2026-03-23 15:47:45.023355-03	2026-03-23 15:47:45.023355-03
14	26	\N	2025-04-03	CONSULTA ODONTOLÓGICA INICIAL	DIAGNOSTICO	11.93	11.93	0.00	IMPORTACAO	1807870S:151542:15154200:81000065:03/04/2025	{"gto": "1807870S", "dataGTO": "03/04/2025", "nomeUsuario": "ANA SILVIA SIQUEIRA BRITO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "15154200", "codigoProcedimento": "81000065", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "151542"}	2026-03-23 15:47:45.569051-03	2026-03-23 15:47:45.569051-03
15	26	\N	2025-04-03	RASPAGEM SUB-GENGIVAL,ALISAMENTO RADICULAR	PERIODONTIA	67.18	67.18	0.00	IMPORTACAO	1807870S:151542:15154200:85300039:03/04/2025	{"gto": "1807870S", "dataGTO": "03/04/2025", "nomeUsuario": "ANA SILVIA SIQUEIRA BRITO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "15154200", "codigoProcedimento": "85300039", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "151542"}	2026-03-23 15:47:45.591221-03	2026-03-23 15:47:45.591221-03
16	16	\N	2025-04-03	RADIOGRAFIA PANORÂMICA DE MANDÍBULA,MAXILA (ORTOPANTOMOGRAFIA)	RADIOLOGIA	35.01	35.01	0.00	IMPORTACAO	1807827S:149384:14938404:81000405:03/04/2025	{"gto": "1807827S", "dataGTO": "03/04/2025", "nomeUsuario": "SHEILA NELI DE OLIVEIRA COSTA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14938404", "codigoProcedimento": "81000405", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "149384"}	2026-03-23 15:47:47.175384-03	2026-03-23 15:47:47.175384-03
17	26	\N	2025-07-03	CONSULTA ODONTOLÓGICA INICIAL	DIAGNOSTICO	8.49	8.49	0.00	IMPORTACAO	1817436S:151542:15154200:81000065:03/07/2025	{"gto": "1817436S", "dataGTO": "03/07/2025", "nomeUsuario": "ANA SILVIA SIQUEIRA BRITO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "15154200", "codigoProcedimento": "81000065", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "151542"}	2026-03-23 15:47:53.972096-03	2026-03-23 15:47:53.972096-03
18	26	\N	2025-07-03	RADIOGRAFIA PERIAPICAL	RADIOLOGIA	6.36	6.36	0.00	IMPORTACAO	1817436S:151542:15154200:91000421:03/07/2025	{"gto": "1817436S", "dataGTO": "03/07/2025", "nomeUsuario": "ANA SILVIA SIQUEIRA BRITO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "15154200", "codigoProcedimento": "91000421", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "151542"}	2026-03-23 15:47:53.996633-03	2026-03-23 15:47:53.996633-03
19	3	\N	2024-12-03	MANUTENÇÃO DE APARELHO ORTODÔNTICO - APARELHO FIXO	ORTODONTIA (APARELHO FIXO METÁLICO)	62.00	62.00	0.00	IMPORTACAO	1791115S:128836:12883600:86000357:03/12/2024	{"gto": "1791115S", "dataGTO": "03/12/2024", "nomeUsuario": "MIRIAN OLIVEIRA SANTOS", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "12883600", "codigoProcedimento": "86000357", "situacaoProcedimentoS4E": "Procedimento realizado", "codigoResponsavelFinanceiro": "128836"}	2026-03-23 15:48:02.852254-03	2026-03-23 15:48:02.852254-03
20	16	\N	2025-04-04	RESTAURAÇÃO EM RESINA FOTOPOLIMERIZÁVEL  2 FACES	DENTÍSTICA (RESTAURAÇÕES)	28.00	28.00	0.00	IMPORTACAO	1808000S:149384:14938404:85100200:04/04/2025	{"gto": "1808000S", "dataGTO": "04/04/2025", "nomeUsuario": "SHEILA NELI DE OLIVEIRA COSTA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14938404", "codigoProcedimento": "85100200", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "149384"}	2026-03-23 15:48:09.71959-03	2026-03-23 15:48:09.71959-03
21	26	\N	2025-09-04	RESTAURAÇÃO EM RESINA FOTOPOLIMERIZÁVEL  1 FACE	DENTÍSTICA (RESTAURAÇÕES)	25.02	25.02	0.00	IMPORTACAO	1827307S:151542:15154200:85100196:04/09/2025	{"gto": "1827307S", "dataGTO": "04/09/2025", "nomeUsuario": "ANA SILVIA SIQUEIRA BRITO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP I  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "15154200", "codigoProcedimento": "85100196", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "151542"}	2026-03-23 15:48:23.211504-03	2026-03-23 15:48:23.211504-03
22	11	\N	2024-12-04	CONSULTA ODONTOLÓGICA INICIAL	DIAGNOSTICO	9.00	9.00	0.00	IMPORTACAO	1791348S:141675:14167500:81000065:04/12/2024	{"gto": "1791348S", "dataGTO": "04/12/2024", "nomeUsuario": "ADRIANO SILVA DE ALCANTARA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP II  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14167500", "codigoProcedimento": "81000065", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "141675"}	2026-03-23 15:48:31.173361-03	2026-03-23 15:48:31.173361-03
23	11	\N	2024-12-04	RASPAGEM SUPRA-GENGIVAL	PERIODONTIA	25.00	25.00	0.00	IMPORTACAO	1791348S:141675:14167500:85300047:04/12/2024	{"gto": "1791348S", "dataGTO": "04/12/2024", "nomeUsuario": "ADRIANO SILVA DE ALCANTARA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP II  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14167500", "codigoProcedimento": "85300047", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "141675"}	2026-03-23 15:48:31.191452-03	2026-03-23 15:48:31.191452-03
24	11	\N	2024-12-04	PROFILAXIA: POLIMENTO CORONÁRIO	PREVENÇÃO	25.00	25.00	0.00	IMPORTACAO	1791348S:141675:14167500:84000198:04/12/2024	{"gto": "1791348S", "dataGTO": "04/12/2024", "nomeUsuario": "ADRIANO SILVA DE ALCANTARA", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "VIP II  SEM CARÊNCIA", "codigoEmpresa": "52768", "codigoUsuario": "14167500", "codigoProcedimento": "84000198", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "141675"}	2026-03-23 15:48:31.211014-03	2026-03-23 15:48:31.211014-03
25	1	\N	2025-02-05	CONSULTA ODONTOLÓGICA INICIAL	DIAGNOSTICO	8.01	8.01	0.00	IMPORTACAO	1798786S:102677:10267700:81000065:05/02/2025	{"gto": "1798786S", "dataGTO": "05/02/2025", "nomeUsuario": "ZULMIRA FERNANDES DA SILVA COUTO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "10267700", "codigoProcedimento": "81000065", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "102677"}	2026-03-23 15:48:36.355656-03	2026-03-23 15:48:36.355656-03
26	1	\N	2025-02-05	RESTAURAÇÃO METÁLICA FUNDIDA (BLOCO)	PRÓTESE	315.00	315.00	0.00	IMPORTACAO	1798811S:102677:10267700:85400556:05/02/2025	{"gto": "1798811S", "dataGTO": "05/02/2025", "nomeUsuario": "ZULMIRA FERNANDES DA SILVA COUTO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "10267700", "codigoProcedimento": "85400556", "situacaoProcedimentoS4E": "Procedimento realizado", "codigoResponsavelFinanceiro": "102677"}	2026-03-23 15:48:36.375113-03	2026-03-23 15:48:36.375113-03
27	1	\N	2025-02-05	RADIOGRAFIA PERIAPICAL	RADIOLOGIA	6.00	6.00	0.00	IMPORTACAO	1798811S:102677:10267700:91000421:05/02/2025	{"gto": "1798811S", "dataGTO": "05/02/2025", "nomeUsuario": "ZULMIRA FERNANDES DA SILVA COUTO", "razaoSocial": "BOLETO ESTADO 30", "planoUsuario": "MAXI ORTO - SERVIDOR S/C", "codigoEmpresa": "52768", "codigoUsuario": "10267700", "codigoProcedimento": "91000421", "situacaoProcedimentoS4E": "PROCEDIMENTO REALIZADO", "codigoResponsavelFinanceiro": "102677"}	2026-03-23 15:48:36.397865-03	2026-03-23 15:48:36.397865-03
\.


--
-- Data for Name: cliente_vendedor_historico; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cliente_vendedor_historico (id, cliente_id, vendedor_id, inicio_em, fim_em, observacao, created_at) FROM stdin;
\.


--
-- Data for Name: clientes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.clientes (id, s4e_associado_id, codigo_externo, empresa_convenio_id, reparticao_id, vendedor_id, forma_pagamento_id, nome, cpf, rg, matricula, numero_carteira, data_nascimento, data_adesao, email_principal, telefone_principal, mensalidade_atual, situacao, observacoes, ativo, created_at, updated_at) FROM stdin;
1	\N	XLS:102677	1	\N	1	2	ZULMIRA FERNANDES DA SILVA COUTO	\N	\N	\N	102677	1998-05-01	2008-05-29	gil.sara.f@hotmail.com	(71)988032166	65.00	ATIVO	Mae: GILCARA FERNANDES DA SILVA	t	2026-03-23 15:44:00.214747-03	2026-03-23 15:44:00.214747-03
2	\N	XLS:122805	1	\N	2	2	ADRIANA LIMA DOS SANTOS	\N	\N	\N	122805	1975-08-29	2011-02-02	\N	(74)991144409	109.00	ATIVO	Mae: MARIA JOSE LIMA DOS SANTOS	t	2026-03-23 15:44:00.612422-03	2026-03-23 15:44:00.612422-03
3	\N	XLS:128836	1	\N	3	2	MIRIAN OLIVEIRA SANTOS	\N	\N	\N	128836	1970-04-01	2013-10-30	mosassb@gmail.com	(71)987010075	89.00	ATIVO	Mae: EVACY XAVIER DE OLIVEIRA	t	2026-03-23 15:44:00.966685-03	2026-03-23 15:44:00.966685-03
4	\N	XLS:129008	1	\N	3	2	GABRIELA SIQUEIRA GUEDES	\N	\N	\N	129008	1993-02-16	2013-10-29	mosassb@gmail.com	(71)81134174	325.00	ATIVO	Mae: ANA SILVIA SIQUEIRA BRITO	t	2026-03-23 15:44:01.310534-03	2026-03-23 15:44:01.310534-03
5	\N	XLS:130492	1	\N	4	2	MARIA APARECIDA DE SOUZA SANTOS	\N	\N	\N	130492	1953-01-26	2024-04-16	milenasoraia123@hotmail.com	(74)988054315	2484.00	ATIVO	Mae: JULIA SILVA	t	2026-03-23 15:44:01.556828-03	2026-03-23 15:44:01.556828-03
6	\N	XLS:133532	1	\N	5	2	ISABEL CRISTINA PINTO PEIXINHO	\N	\N	\N	133532	1966-07-09	2015-03-02	beltina_40@yahoo.com.br	(71)32551641	336.00	ATIVO	Mae: GILDASIA PINTO BRAGA	t	2026-03-23 15:44:02.003959-03	2026-03-23 15:44:02.003959-03
7	\N	XLS:134777	1	\N	6	2	MICHELIA PAPOILA MOREIRA E SILVA	\N	\N	\N	134777	1984-06-14	2015-06-09	mcheilapapoila@yhaoo.com.br	(71)82338159	47.00	ATIVO	Mae: MARIA AUXILIADORA MOREIRA CALHAU	t	2026-03-23 15:44:02.308109-03	2026-03-23 15:44:02.308109-03
8	\N	XLS:135393	1	\N	3	2	VILMA SANTOS DE JESUS	\N	\N	\N	135393	1982-12-30	2015-09-08	j.sapao@hotmail.com	(71)988511537	47.00	ATIVO	Mae: ENEDINA SANTOS RICARDO	t	2026-03-23 15:44:02.627795-03	2026-03-23 15:44:02.627795-03
9	\N	XLS:137320	1	\N	3	2	VANIA TEIXEIRA DE CARVALHO	\N	\N	\N	137320	1979-06-25	2016-03-29	tonnytazmania@hotmail.com	(74)981033752	47.00	ATIVO	Mae: MARIA MADALENA TEIXEIRA DA SILVA	t	2026-03-23 15:44:02.742023-03	2026-03-23 15:44:02.742023-03
10	\N	XLS:139323	1	\N	5	2	AILTON SOARES BORGES JUNIOR	\N	\N	\N	139323	1970-12-07	2016-10-20	ailtonegleide@gmail.com	(71)991112392	35.00	ATIVO	Mae: BENEDITA MARIA BARCELA BORGES	t	2026-03-23 15:44:02.879552-03	2026-03-23 15:44:02.879552-03
11	\N	XLS:141675	1	\N	5	2	ADRIANO SILVA DE ALCANTARA	\N	\N	\N	141675	2007-09-15	2017-09-26	elivaldooliveira84@gmail.com	(71)986445694	44.00	ATIVO	Mae: ANDREIA DA SILVA	t	2026-03-23 15:44:03.04583-03	2026-03-23 15:44:03.04583-03
12	\N	XLS:143953	1	\N	5	2	CLAUDIO ROSA CONCEICAO	\N	\N	\N	143953	1982-06-17	2018-07-31	claudiorosa18@gmail.com	(71)993465473	35.00	ATIVO	Mae: MARIA CRISTINA ROSA	t	2026-03-23 15:44:03.213475-03	2026-03-23 15:44:03.213475-03
13	\N	XLS:144043	1	\N	5	2	RAMALIEL SCHIAVON JUNIOR	\N	\N	\N	144043	1988-01-06	2018-08-05	cesar.ss@uol.com.br	(71)993073333	979.00	ATIVO	Mae: MARCIA REGINA ALVES SCHIAVON	t	2026-03-23 15:44:03.380736-03	2026-03-23 15:44:03.380736-03
14	\N	XLS:146222	1	\N	5	2	GABRIELA MENDES NETTO VIEIRA	\N	\N	\N	146222	2014-05-19	2019-05-21	andersonvieira_adm@hotmail.com	(71)991899500	35.00	ATIVO	Mae: GABRIELA MENDES NETTO PEREIRA	t	2026-03-23 15:44:03.530674-03	2026-03-23 15:44:03.530674-03
15	\N	XLS:147689	1	\N	5	2	LUIS DA PAIXAO CONCEICAO	\N	\N	\N	147689	1967-04-12	2020-03-16	birdcom13@yahoo.com.br	(71)988104612	979.00	ATIVO	Mae: MARIA ROBERTA DA PAIXAO CONCEICAO	t	2026-03-23 15:44:03.781852-03	2026-03-23 15:44:03.781852-03
16	\N	XLS:149384	1	\N	3	2	JACIARA BATISTA BOA MORTE DOS SANTOS	\N	\N	\N	149384	1970-05-02	2021-01-26	soniahelena2003@yahoo.com.br	(71)987145362	36.00	ATIVO	Mae: IVONE BATISTA DOS SANTOS	t	2026-03-23 15:44:03.881616-03	2026-03-23 15:44:03.881616-03
17	\N	XLS:149909	1	\N	3	2	CARLOS PEDRO GORDILHO DE JESUS	\N	\N	\N	149909	1985-06-28	2021-04-29	luciaanasts19@gmail.com	(71)991536597	55.00	ATIVO	Mae: NILCEIA GORDILHO SOUZA DE JESUS	t	2026-03-23 15:44:04.148674-03	2026-03-23 15:44:04.148674-03
18	\N	XLS:149934	1	\N	3	2	HUGO FELIPE REIS PASSOS	\N	\N	\N	149934	2012-11-29	2021-05-05	albert-passos@hotmail.com	(71)991365081	35.00	ATIVO	Mae: KARINE SANTANA REIS	t	2026-03-23 15:44:04.274918-03	2026-03-23 15:44:04.274918-03
19	\N	XLS:150107	1	\N	3	2	ENZO GABRIEL TAVARES DA SILVA SANTOS	\N	\N	\N	150107	2006-03-06	2021-05-23	naldo_jr@ymail.com	(74)988386223	54.00	ATIVO	Mae: TIANE TAVARES DA SILVA SANTOS	t	2026-03-23 15:44:04.453163-03	2026-03-23 15:44:04.453163-03
20	\N	XLS:150232	1	\N	5	2	ANA LUIZA SILVA SANTOS	\N	\N	\N	150232	2005-07-13	2021-05-29	ezequiel.selva@hotmail.com	(71)88368730	105.00	ATIVO	Mae: TERESINHA CRISTINA SILVA SANTOS	t	2026-03-23 15:44:04.611392-03	2026-03-23 15:44:04.611392-03
21	\N	XLS:150264	1	\N	3	2	ISMAIL TEIXEIRA ABDON JUNIOR	\N	\N	\N	150264	1979-04-13	2021-06-09	luciaanasts19@gmail.com	(71)991536597	49.00	ATIVO	Mae: ZULEIDE DA SILVA ABDON	t	2026-03-23 15:44:04.752269-03	2026-03-23 15:44:04.752269-03
22	\N	XLS:150361	1	\N	7	2	PEDRO ALEXANDRE LIMA SANTOS NASCIMENTO	\N	\N	\N	150361	2009-08-30	2021-06-21	\N	(74)991144409	30.00	ATIVO	Mae: ADRIANA LIMA DOS SANTOS	t	2026-03-23 15:44:04.888917-03	2026-03-23 15:44:04.888917-03
23	\N	XLS:150608	1	\N	3	2	INAIE MACEDO CARQUEIJA DA SILVA	\N	\N	\N	150608	2015-11-02	2021-08-02	ruthmacedo51@hotmail.com	(71)985032841	35.00	ATIVO	Mae: IARA MACEDO CARQUEIJA	t	2026-03-23 15:44:04.992878-03	2026-03-23 15:44:04.992878-03
24	\N	XLS:150919	1	\N	3	2	MARINEZ BARBOSA LIMA DE SOUZA	\N	\N	\N	150919	1950-10-16	2021-08-29	marinezlimasouza@hotmail.com	(71)993790952	519.00	ATIVO	Mae: MARIAH BARBOSA LIMA	t	2026-03-23 15:44:05.172003-03	2026-03-23 15:44:05.172003-03
25	\N	XLS:151261	1	\N	3	2	CAMILA CRUZ FREITAS	\N	\N	\N	151261	1984-03-25	2021-11-29	mylafarmacia4@gmail.com	(71)988719238	80.00	ATIVO	Mae: ELISABETE MARIA CRUZ FREITAS	t	2026-03-23 15:44:05.274211-03	2026-03-23 15:44:05.274211-03
26	\N	XLS:151542	1	\N	5	2	ANA SILVIA SIQUEIRA BRITO	\N	\N	\N	151542	1963-08-03	2022-02-20	mosassb@gmail.com	(71)987010075	44.00	ATIVO	Mae: DGEZIR FERNANDES SIQUEIRA BRITO	t	2026-03-23 15:44:05.417642-03	2026-03-23 15:44:05.417642-03
27	\N	XLS:151635	1	\N	5	2	LUISA DOS SANTOS CONCEICAO	\N	\N	\N	151635	2001-01-22	2022-03-13	birdcom13@yahoo.com.br	(71)33135476	44.00	ATIVO	Mae: LEILA CRISTIANE DOS SANTOS	t	2026-03-23 15:44:05.509322-03	2026-03-23 15:44:05.509322-03
28	\N	XLS:151827	1	\N	5	2	ISIS GABRIELA TEIXEIRA SILVA	\N	\N	\N	151827	1996-07-23	2022-03-29	marisetx@yahoo.com.br	(71)982938448	979.00	ATIVO	Mae: MARISE DA CONCEICAO TEIXEIRA SILVA	t	2026-03-23 15:44:05.658434-03	2026-03-23 15:44:05.658434-03
\.


--
-- Data for Name: clientes_contatos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.clientes_contatos (id, cliente_id, tipo_contato_id, valor, principal, observacao, created_at, updated_at) FROM stdin;
1	1	4	gil.sara.f@hotmail.com	t	\N	2026-03-23 15:44:00.241792-03	2026-03-23 15:44:00.241792-03
2	1	4	zulmirafernandes71@gmail.com	f	\N	2026-03-23 15:44:00.253732-03	2026-03-23 15:44:00.253732-03
3	1	2	(71)988032166	f	\N	2026-03-23 15:44:00.268801-03	2026-03-23 15:44:00.268801-03
4	1	1	(71)32610205	f	\N	2026-03-23 15:44:00.471819-03	2026-03-23 15:44:00.471819-03
5	1	2	(71)985109771	f	\N	2026-03-23 15:44:00.484302-03	2026-03-23 15:44:00.484302-03
6	1	2	(71)985422115	f	\N	2026-03-23 15:44:00.501614-03	2026-03-23 15:44:00.501614-03
7	1	2	(71)993288962	f	\N	2026-03-23 15:44:00.513859-03	2026-03-23 15:44:00.513859-03
8	2	2	(74)991144409	t	\N	2026-03-23 15:44:00.651443-03	2026-03-23 15:44:00.651443-03
9	2	2	(74)991000933	f	\N	2026-03-23 15:44:00.661422-03	2026-03-23 15:44:00.661422-03
10	2	2	(74)991932730	f	\N	2026-03-23 15:44:00.67023-03	2026-03-23 15:44:00.67023-03
11	2	1	(74)35461109	f	\N	2026-03-23 15:44:00.680063-03	2026-03-23 15:44:00.680063-03
12	2	1	(74)91156575	f	\N	2026-03-23 15:44:00.689441-03	2026-03-23 15:44:00.689441-03
13	3	4	mosassb@gmail.com	t	\N	2026-03-23 15:44:01.009872-03	2026-03-23 15:44:01.009872-03
14	3	2	(71)987010075	f	\N	2026-03-23 15:44:01.027481-03	2026-03-23 15:44:01.027481-03
15	4	4	mosassb@gmail.com	t	\N	2026-03-23 15:44:01.38883-03	2026-03-23 15:44:01.38883-03
16	4	1	(71)81134174	f	\N	2026-03-23 15:44:01.411576-03	2026-03-23 15:44:01.411576-03
17	4	2	(71)987010075	f	\N	2026-03-23 15:44:01.424443-03	2026-03-23 15:44:01.424443-03
18	5	4	milenasoraia123@hotmail.com	t	\N	2026-03-23 15:44:01.596757-03	2026-03-23 15:44:01.596757-03
19	5	2	(74)988054315	f	\N	2026-03-23 15:44:01.616245-03	2026-03-23 15:44:01.616245-03
20	6	4	beltina_40@yahoo.com.br	t	\N	2026-03-23 15:44:02.033136-03	2026-03-23 15:44:02.033136-03
21	6	4	beltinha_40@yahoo.com	f	\N	2026-03-23 15:44:02.043349-03	2026-03-23 15:44:02.043349-03
22	6	1	(71)32551641	f	\N	2026-03-23 15:44:02.063479-03	2026-03-23 15:44:02.063479-03
23	6	2	(71)999597898	f	\N	2026-03-23 15:44:02.072962-03	2026-03-23 15:44:02.072962-03
24	6	1	(71)91590821	f	\N	2026-03-23 15:44:02.083612-03	2026-03-23 15:44:02.083612-03
25	6	1	(71)33821718	f	\N	2026-03-23 15:44:02.107805-03	2026-03-23 15:44:02.107805-03
26	6	2	(71)991590821	f	\N	2026-03-23 15:44:02.118001-03	2026-03-23 15:44:02.118001-03
27	7	4	mcheilapapoila@yhaoo.com.br	t	\N	2026-03-23 15:44:02.336573-03	2026-03-23 15:44:02.336573-03
28	7	1	(71)82338159	f	\N	2026-03-23 15:44:02.350016-03	2026-03-23 15:44:02.350016-03
29	8	4	j.sapao@hotmail.com	t	\N	2026-03-23 15:44:02.663102-03	2026-03-23 15:44:02.663102-03
30	8	2	(71)988511537	f	\N	2026-03-23 15:44:02.675174-03	2026-03-23 15:44:02.675174-03
31	9	4	tonnytazmania@hotmail.com	t	\N	2026-03-23 15:44:02.768108-03	2026-03-23 15:44:02.768108-03
32	9	2	(74)981033752	f	\N	2026-03-23 15:44:02.775744-03	2026-03-23 15:44:02.775744-03
33	9	1	(74)35421225	f	\N	2026-03-23 15:44:02.793195-03	2026-03-23 15:44:02.793195-03
34	9	1	(74)91957857	f	\N	2026-03-23 15:44:02.807833-03	2026-03-23 15:44:02.807833-03
35	10	4	ailtonegleide@gmail.com	t	\N	2026-03-23 15:44:02.899132-03	2026-03-23 15:44:02.899132-03
36	10	4	gleideailton@gmail.com	f	\N	2026-03-23 15:44:02.906847-03	2026-03-23 15:44:02.906847-03
37	10	2	(71)991112392	f	\N	2026-03-23 15:44:02.914461-03	2026-03-23 15:44:02.914461-03
38	10	2	(71)032327490	f	\N	2026-03-23 15:44:02.926445-03	2026-03-23 15:44:02.926445-03
39	10	1	(71)32327490	f	\N	2026-03-23 15:44:02.934009-03	2026-03-23 15:44:02.934009-03
40	10	2	(71)983341554	f	\N	2026-03-23 15:44:02.941542-03	2026-03-23 15:44:02.941542-03
41	10	2	(71)991636609	f	\N	2026-03-23 15:44:02.949025-03	2026-03-23 15:44:02.949025-03
42	10	2	(71)992779090	f	\N	2026-03-23 15:44:02.957503-03	2026-03-23 15:44:02.957503-03
43	10	2	(71)999112392	f	\N	2026-03-23 15:44:02.971454-03	2026-03-23 15:44:02.971454-03
44	11	4	elivaldooliveira84@gmail.com	t	\N	2026-03-23 15:44:03.07934-03	2026-03-23 15:44:03.07934-03
45	11	2	(71)986445694	f	\N	2026-03-23 15:44:03.094331-03	2026-03-23 15:44:03.094331-03
46	12	4	claudiorosa18@gmail.com	t	\N	2026-03-23 15:44:03.255642-03	2026-03-23 15:44:03.255642-03
47	12	2	(71)993465473	f	\N	2026-03-23 15:44:03.268535-03	2026-03-23 15:44:03.268535-03
48	13	4	cesar.ss@uol.com.br	t	\N	2026-03-23 15:44:03.418286-03	2026-03-23 15:44:03.418286-03
49	13	4	sschiavonmarcia@gmail.com	f	\N	2026-03-23 15:44:03.429579-03	2026-03-23 15:44:03.429579-03
50	13	2	(71)993073333	f	\N	2026-03-23 15:44:03.43948-03	2026-03-23 15:44:03.43948-03
51	13	2	(71)987960164	f	\N	2026-03-23 15:44:03.448331-03	2026-03-23 15:44:03.448331-03
52	13	2	(71)991920790	f	\N	2026-03-23 15:44:03.458996-03	2026-03-23 15:44:03.458996-03
53	14	4	andersonvieira_adm@hotmail.com	t	\N	2026-03-23 15:44:03.560642-03	2026-03-23 15:44:03.560642-03
54	14	2	(71)991899500	f	\N	2026-03-23 15:44:03.57449-03	2026-03-23 15:44:03.57449-03
55	15	4	birdcom13@yahoo.com.br	t	\N	2026-03-23 15:44:03.809723-03	2026-03-23 15:44:03.809723-03
56	15	2	(71)988104612	f	\N	2026-03-23 15:44:03.818151-03	2026-03-23 15:44:03.818151-03
57	16	4	soniahelena2003@yahoo.com.br	t	\N	2026-03-23 15:44:03.907474-03	2026-03-23 15:44:03.907474-03
58	16	2	(71)987145362	f	\N	2026-03-23 15:44:03.915733-03	2026-03-23 15:44:03.915733-03
59	16	1	(71)33364993	f	\N	2026-03-23 15:44:03.926554-03	2026-03-23 15:44:03.926554-03
60	17	4	luciaanasts19@gmail.com	t	\N	2026-03-23 15:44:04.17691-03	2026-03-23 15:44:04.17691-03
61	17	2	(71)991536597	f	\N	2026-03-23 15:44:04.186374-03	2026-03-23 15:44:04.186374-03
62	17	2	(71)984755139	f	\N	2026-03-23 15:44:04.200358-03	2026-03-23 15:44:04.200358-03
63	18	4	albert-passos@hotmail.com	t	\N	2026-03-23 15:44:04.300128-03	2026-03-23 15:44:04.300128-03
64	18	2	(71)991365081	f	\N	2026-03-23 15:44:04.314614-03	2026-03-23 15:44:04.314614-03
65	19	4	naldo_jr@ymail.com	t	\N	2026-03-23 15:44:04.529803-03	2026-03-23 15:44:04.529803-03
66	19	2	(74)988386223	f	\N	2026-03-23 15:44:04.540733-03	2026-03-23 15:44:04.540733-03
67	20	4	ezequiel.selva@hotmail.com	t	\N	2026-03-23 15:44:04.646281-03	2026-03-23 15:44:04.646281-03
68	20	1	(71)88368730	f	\N	2026-03-23 15:44:04.656512-03	2026-03-23 15:44:04.656512-03
69	20	2	(71)986074817	f	\N	2026-03-23 15:44:04.666856-03	2026-03-23 15:44:04.666856-03
70	20	2	(71)988368730	f	\N	2026-03-23 15:44:04.680833-03	2026-03-23 15:44:04.680833-03
71	21	4	luciaanasts19@gmail.com	t	\N	2026-03-23 15:44:04.787124-03	2026-03-23 15:44:04.787124-03
72	21	2	(71)991536597	f	\N	2026-03-23 15:44:04.797286-03	2026-03-23 15:44:04.797286-03
73	21	2	(71)984755139	f	\N	2026-03-23 15:44:04.810094-03	2026-03-23 15:44:04.810094-03
74	22	2	(74)991144409	t	\N	2026-03-23 15:44:04.913766-03	2026-03-23 15:44:04.913766-03
75	23	4	ruthmacedo51@hotmail.com	t	\N	2026-03-23 15:44:05.094736-03	2026-03-23 15:44:05.094736-03
76	23	4	ruthmacedocarqueija51@hitmail.com	f	\N	2026-03-23 15:44:05.104172-03	2026-03-23 15:44:05.104172-03
77	23	2	(71)985032841	f	\N	2026-03-23 15:44:05.112288-03	2026-03-23 15:44:05.112288-03
78	24	4	marinezlimasouza@hotmail.com	t	\N	2026-03-23 15:44:05.194768-03	2026-03-23 15:44:05.194768-03
79	24	2	(71)993790952	f	\N	2026-03-23 15:44:05.202774-03	2026-03-23 15:44:05.202774-03
80	24	2	(71)981472478	f	\N	2026-03-23 15:44:05.212333-03	2026-03-23 15:44:05.212333-03
81	25	4	mylafarmacia4@gmail.com	t	\N	2026-03-23 15:44:05.303042-03	2026-03-23 15:44:05.303042-03
82	25	2	(71)988719238	f	\N	2026-03-23 15:44:05.316548-03	2026-03-23 15:44:05.316548-03
83	25	2	(71)996535301	f	\N	2026-03-23 15:44:05.327865-03	2026-03-23 15:44:05.327865-03
84	26	4	mosassb@gmail.com	t	\N	2026-03-23 15:44:05.442673-03	2026-03-23 15:44:05.442673-03
85	26	2	(71)987010075	f	\N	2026-03-23 15:44:05.451061-03	2026-03-23 15:44:05.451061-03
86	27	4	birdcom13@yahoo.com.br	t	\N	2026-03-23 15:44:05.531701-03	2026-03-23 15:44:05.531701-03
87	27	1	(71)33135476	f	\N	2026-03-23 15:44:05.539953-03	2026-03-23 15:44:05.539953-03
88	27	1	(71)88830957	f	\N	2026-03-23 15:44:05.552077-03	2026-03-23 15:44:05.552077-03
89	27	2	(71)982180883	f	\N	2026-03-23 15:44:05.564996-03	2026-03-23 15:44:05.564996-03
90	27	2	(71)988104612	f	\N	2026-03-23 15:44:05.574059-03	2026-03-23 15:44:05.574059-03
91	27	2	(71)993068248	f	\N	2026-03-23 15:44:05.584921-03	2026-03-23 15:44:05.584921-03
92	28	4	marisetx@yahoo.com.br	t	\N	2026-03-23 15:44:05.687198-03	2026-03-23 15:44:05.687198-03
93	28	2	(71)982938448	f	\N	2026-03-23 15:44:05.70349-03	2026-03-23 15:44:05.70349-03
94	28	1	(71)33160595	f	\N	2026-03-23 15:44:05.71915-03	2026-03-23 15:44:05.71915-03
95	28	2	(71)981566065	f	\N	2026-03-23 15:44:05.732202-03	2026-03-23 15:44:05.732202-03
96	28	2	(71)993091037	f	\N	2026-03-23 15:44:05.740386-03	2026-03-23 15:44:05.740386-03
\.


--
-- Data for Name: clientes_enderecos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.clientes_enderecos (id, cliente_id, cep, logradouro, numero, complemento, bairro, municipio, uf, principal, created_at, updated_at) FROM stdin;
1	1	40043200	LADEIRA MONTE BELEM DE BAIXO	19	\N	ENGENHO VELHO DE BROTAS	SALVADOR	BA	t	2026-03-23 15:44:00.227512-03	2026-03-23 15:44:00.227512-03
2	2	48970000	RUA AMAZONAS	133	MONTE ALRGRE 1	CENTRO	ITIUBA	BA	t	2026-03-23 15:44:00.625468-03	2026-03-23 15:44:00.625468-03
3	3	40421560	RUA DO FOGO	1	B	RIBEIRA	SALVADOR	BA	t	2026-03-23 15:44:00.988464-03	2026-03-23 15:44:00.988464-03
4	4	40421560	RUA DO FOGO	1	B	RIBEIRA	SALVADOR	BA	t	2026-03-23 15:44:01.329231-03	2026-03-23 15:44:01.329231-03
5	5	48903190	RUA ALTO CHEIROSO	160	AP 1 A	SANTO ANTONIO	JUAZEIRO	BA	t	2026-03-23 15:44:01.571524-03	2026-03-23 15:44:01.571524-03
6	6	40150120	AV EUCLYDES DA CUNHA	4403	EDIFICIL MANSAO WIMBLEDON PARTAMENTO 303	GRACA	SALVADOR	BA	t	2026-03-23 15:44:02.018527-03	2026-03-23 15:44:02.018527-03
7	7	45850000	RUA JARDIM BRASILIO	26	\N	CENTRO	CAMACARI	BA	t	2026-03-23 15:44:02.319972-03	2026-03-23 15:44:02.319972-03
8	8	40355015	AV GENERAL SAN MARTIN	223	CASA 02	FAZENDA GRANDE DO RETIRO	SALVADOR	BA	t	2026-03-23 15:44:02.640455-03	2026-03-23 15:44:02.640455-03
9	9	48970000	RUA ALBERTO TORRES	254	\N	CENTRO	SENHOR DO BONFIM	BA	t	2026-03-23 15:44:02.751779-03	2026-03-23 15:44:02.751779-03
10	10	40435000	RUA LOPES TROVAO	21	CASA 03	MASSARANDUBA	SALVADOR	BA	t	2026-03-23 15:44:02.888022-03	2026-03-23 15:44:02.888022-03
11	11	44460000	RUA TV SAO VICENTE	6	ALTO DAS POMBAS	CENTRO	ITAPARICA	BA	t	2026-03-23 15:44:03.065675-03	2026-03-23 15:44:03.065675-03
12	12	41218128	RUA DE MONZA	17	\N	NOVO HORIZONTE	SALVADOR	BA	t	2026-03-23 15:44:03.228562-03	2026-03-23 15:44:03.228562-03
13	13	40140000	RUA PRINCESA ISABEL CD BARRA SUMEFLAT	526	AP 805	BARRA	SALVADOR	BA	t	2026-03-23 15:44:03.396891-03	2026-03-23 15:44:03.396891-03
14	14	40100250	TRAVESSA DO PANTA	13	3 ANDAR	GARCIA	SALVADOR	BA	t	2026-03-23 15:44:03.544339-03	2026-03-23 15:44:03.544339-03
15	15	40320010	RUA PEDRO IVO	7	CASA	CAIXA DAGUA	SALVADOR	BA	t	2026-03-23 15:44:03.792663-03	2026-03-23 15:44:03.792663-03
16	16	40100160	RUA COMENDADOR JOSE ALVES FERREIRA	94	APARTAMENTO 402	GARCIA	SALVADOR	BA	t	2026-03-23 15:44:03.894416-03	2026-03-23 15:44:03.894416-03
17	17	40800460	RUA ALMIRANTE BARROSO	373	E	PARIPE	SALVADOR	BA	t	2026-03-23 15:44:04.159455-03	2026-03-23 15:44:04.159455-03
18	18	42710400	RUA MINISTRO ANTONIO CARLOS MAGALHAES 556 T08	403	SPAZIO SOBERANO	BURAQUINHO	LAURO DE FREITAS	BA	t	2026-03-23 15:44:04.285273-03	2026-03-23 15:44:04.285273-03
19	19	48970000	RUA CIDADE DA LUZ	59	\N	CENTRO	SENHOR DO BONFIM	BA	t	2026-03-23 15:44:04.50276-03	2026-03-23 15:44:04.50276-03
20	20	41745050	ESTRADA DA ILHA DO MOCAMBO RES MIRANTE DO TROBOGY	1258	BL 07 AP 04	TROBOGY	SALVADOR	BA	t	2026-03-23 15:44:04.623685-03	2026-03-23 15:44:04.623685-03
21	21	40800460	RUA ALMIRANTE BARROSO	373	E	PARIPE	SALVADOR	BA	t	2026-03-23 15:44:04.769498-03	2026-03-23 15:44:04.769498-03
22	22	48970000	RUA AMAZONAS	133	MONTE ALRGRE 1	CENTRO	ITIUBA	BA	t	2026-03-23 15:44:04.900392-03	2026-03-23 15:44:04.900392-03
23	23	41390740	RUA IPIRANGA 20E	20	\N	VILA CANARIA	SALVADOR	BA	t	2026-03-23 15:44:05.08022-03	2026-03-23 15:44:05.08022-03
24	24	41720025	RUA ALBERTO FIUZA AP 701	571	MORADA BOSQUE	IMBUI	SALVADOR	BA	t	2026-03-23 15:44:05.181827-03	2026-03-23 15:44:05.181827-03
25	25	42840000	RUA COLONIA BOA UNIAO PARQUE DAS AGUAS	202	RIO PARAGUACU	CENTRO	SALVADOR	BA	t	2026-03-23 15:44:05.285075-03	2026-03-23 15:44:05.285075-03
26	26	40421560	RUA DO FOGO	1	B	RIBEIRA	SALVADOR	BA	t	2026-03-23 15:44:05.427774-03	2026-03-23 15:44:05.427774-03
27	27	40320010	RUA PEDRO IVO	7	CASA 07	CAIXA DAGUA	SALVADOR	BA	t	2026-03-23 15:44:05.518315-03	2026-03-23 15:44:05.518315-03
28	28	41100120	RUA JARDIM PERSEVERANCA	5	\N	PERNAMBUES	SALVADOR	BA	t	2026-03-23 15:44:05.671464-03	2026-03-23 15:44:05.671464-03
\.


--
-- Data for Name: dependentes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.dependentes (id, cliente_id, s4e_dependente_id, codigo_externo, plano_id, nome, cpf, data_nascimento, sexo, grau_parentesco, numero_carteira, valor_plano, situacao, observacao, ativo, created_at, updated_at) FROM stdin;
1	2	\N	XLS:122805:ANNA_FLORA_LIMA_SANTOS_NASCIMENTO	4	ANNA FLORA LIMA SANTOS NASCIMENTO	\N	2001-05-14	FEMININO	FILHO	122805	13.00	ATIVO	Mae: ADRIANA LIMA DOS SANTOS	t	2026-03-23 15:44:00.883548-03	2026-03-23 15:44:00.883548-03
2	2	\N	XLS:122805:CINTHIA_BEATRIZ_LIMA_SANTOS	4	CINTHIA BEATRIZ LIMA SANTOS	\N	1996-09-22	FEMININO	AGREGADOS/OUTROS	122805	325.00	ATIVO	Mae: ENEILTA DA CONCEICAO LIMA	t	2026-03-23 15:44:00.903468-03	2026-03-23 15:44:00.903468-03
3	2	\N	XLS:122805:JOSE_CARLOS_DO_NASCIMENTO	4	JOSE CARLOS DO NASCIMENTO	\N	1956-05-26	MASCULINO	AGREGADOS/OUTROS	122805	13.00	ATIVO	Mae: FLORA ANA DO NASCIMENTO	t	2026-03-23 15:44:00.925573-03	2026-03-23 15:44:00.925573-03
4	3	\N	XLS:128836:RENATA_SILVA_SANTOS	4	RENATA SILVA SANTOS	\N	1984-07-14	FEMININO	AGREGADOS/OUTROS	128836	44.00	ATIVO	Mae: GILCELIA DOREA SILVA	t	2026-03-23 15:44:01.175255-03	2026-03-23 15:44:01.175255-03
5	5	\N	XLS:130492:ANTONIO_MARCONDES_DA_SILVA_SERAFIM	4	ANTONIO MARCONDES DA SILVA SERAFIM	\N	1982-06-12	MASCULINO	AGREGADOS/OUTROS	130492	44.00	ATIVO	Mae: MARILZA DA SILVA SERAFIM	t	2026-03-23 15:44:01.715281-03	2026-03-23 15:44:01.715281-03
6	5	\N	XLS:130492:FREDSON_DE_SOUZA_SANTOS	4	FREDSON DE SOUZA SANTOS	\N	1971-06-15	MASCULINO	AGREGADOS/OUTROS	130492	2484.00	ATIVO	Mae: MARIA APARECIDA DE SOUZA SANTOS	t	2026-03-23 15:44:01.784062-03	2026-03-23 15:44:01.784062-03
7	5	\N	XLS:130492:JOAO_GABRIEL_LINO_DE_OLIVEIRA	4	JOAO GABRIEL LINO DE OLIVEIRA	\N	2008-02-14	MASCULINO	AGREGADOS/OUTROS	130492	2484.00	ATIVO	Mae: MARIA DO SOCORRO DE OLIVEIRA CAVALCANTE	t	2026-03-23 15:44:01.814682-03	2026-03-23 15:44:01.814682-03
8	5	\N	XLS:130492:MARIA_EDUARDA_DE_SOUZA_SANTOS_SERAFIM	4	MARIA EDUARDA DE SOUZA SANTOS SERAFIM	\N	2007-02-04	FEMININO	AGREGADOS/OUTROS	130492	2484.00	ATIVO	Mae: MILENA SORAIA DE SOUZA SANTOS	t	2026-03-23 15:44:01.877752-03	2026-03-23 15:44:01.877752-03
9	5	\N	XLS:130492:MARIA_IZABEL_DA_PAZ	4	MARIA IZABEL DA PAZ	\N	1958-10-09	FEMININO	AGREGADOS/OUTROS	130492	2484.00	ATIVO	Mae: DIONIZIA DIAS DOS SANTOS	t	2026-03-23 15:44:01.912713-03	2026-03-23 15:44:01.912713-03
10	5	\N	XLS:130492:MILENA_SORAIA_DE_SOUZA_SANTOS_SERAFIM	4	MILENA SORAIA DE SOUZA SANTOS SERAFIM	\N	1977-11-21	FEMININO	AGREGADOS/OUTROS	130492	2484.00	ATIVO	Mae: MARIA APARECIDA DE SOUZA SANTOS	t	2026-03-23 15:44:01.945686-03	2026-03-23 15:44:01.945686-03
11	6	\N	XLS:133532:ANTONIO_JOSE_PINTO_PEIXINHO	5	ANTONIO JOSE PINTO PEIXINHO	\N	2002-08-02	MASCULINO	AGREGADOS/OUTROS	133532	336.00	ATIVO	Mae: ISABEL CRISTINA PINTO BRAGA	t	2026-03-23 15:44:02.183857-03	2026-03-23 15:44:02.183857-03
12	6	\N	XLS:133532:ANTONIO_MATEUS_BRAGA_LEITE	5	ANTONIO MATEUS BRAGA LEITE	\N	1996-11-02	MASCULINO	AGREGADOS/OUTROS	133532	336.00	ATIVO	Mae: ISABEL CRISTINA PINTO PEIXINHO	t	2026-03-23 15:44:02.207491-03	2026-03-23 15:44:02.207491-03
13	6	\N	XLS:133532:HILDEMILIA_DE_SA_SOLEDADE	4	HILDEMILIA DE SA SOLEDADE	\N	1964-10-30	FEMININO	AGREGADOS/OUTROS	133532	38.00	ATIVO	Mae: CARMELITA DE SA SANTOS	t	2026-03-23 15:44:02.223385-03	2026-03-23 15:44:02.223385-03
14	6	\N	XLS:133532:JOSE_GABRIEL_PINTO_PEIXINHO	2	JOSE GABRIEL PINTO PEIXINHO	\N	2007-11-06	MASCULINO	AGREGADOS/OUTROS	133532	110.00	ATIVO	Mae: ISABEL CRISTINA PINTO BRAGA	t	2026-03-23 15:44:02.243328-03	2026-03-23 15:44:02.243328-03
15	6	\N	XLS:133532:RAFAEL_LIMA_PITANGUEIRA_SILVA	5	RAFAEL LIMA PITANGUEIRA SILVA	\N	2008-12-03	MASCULINO	AGREGADOS/OUTROS	133532	336.00	ATIVO	Mae: RAFAELA SANTOS DE LIMA	t	2026-03-23 15:44:02.269816-03	2026-03-23 15:44:02.269816-03
16	7	\N	XLS:134777:BRUNO_LEONARDO_MOREIRA_E_SILVA	2	BRUNO LEONARDO MOREIRA E SILVA	\N	1988-04-06	MASCULINO	AGREGADOS/OUTROS	134777	105.00	ATIVO	Mae: MARIA AUXILIADORA MOREIRA CALHAU	t	2026-03-23 15:44:02.517358-03	2026-03-23 15:44:02.517358-03
17	10	\N	XLS:139323:GLEIDE_NATALINA_MAIA_BORGES	4	GLEIDE NATALINA MAIA BORGES	\N	1972-12-24	FEMININO	AGREGADOS/OUTROS	139323	248.00	ATIVO	Mae: MARIA ELZA SALES DA SILVA	t	2026-03-23 15:44:03.015857-03	2026-03-23 15:44:03.015857-03
18	11	\N	XLS:141675:ALEX_SILVA_DE_ALCANTARA	5	ALEX SILVA DE ALCANTARA	\N	2010-02-12	MASCULINO	AGREGADOS/OUTROS	141675	519.00	ATIVO	Mae: ANDREIA DA SILVA	t	2026-03-23 15:44:03.144151-03	2026-03-23 15:44:03.144151-03
19	11	\N	XLS:141675:EMANUEL_DA_SILVA_DE_OLIVEIRA_GUSMAO	4	EMANUEL DA SILVA DE OLIVEIRA GUSMAO	\N	2017-08-22	MASCULINO	AGREGADOS/OUTROS	141675	44.00	ATIVO	Mae: ELIVANE MARIA DA SILVA DE OLIVEIRA GUSMAO	t	2026-03-23 15:44:03.161333-03	2026-03-23 15:44:03.161333-03
20	16	\N	XLS:149384:JUREMAR_BARBOSA_PEREIRA	4	JUREMAR BARBOSA PEREIRA	\N	1971-07-21	FEMININO	AGREGADOS/OUTROS	149384	44.00	ATIVO	Mae: VALDETE BARBOSA	t	2026-03-23 15:44:04.006074-03	2026-03-23 15:44:04.006074-03
21	16	\N	XLS:149384:SHEILA_NELI_DE_OLIVEIRA_COSTA	4	SHEILA NELI DE OLIVEIRA COSTA	\N	1970-03-09	FEMININO	AGREGADOS/OUTROS	149384	44.00	ATIVO	Mae: MARIA DAS DORES OLIVEIRA COSTA	t	2026-03-23 15:44:04.08845-03	2026-03-23 15:44:04.08845-03
22	18	\N	XLS:149934:THEO_VINICIUS_LIMA_PASSOS	4	THEO VINICIUS LIMA PASSOS	\N	2022-12-15	MASCULINO	FILHO	149934	38.00	ATIVO	Mae: LILIANE MOREIRA LIMA PASSOS	t	2026-03-23 15:44:04.380613-03	2026-03-23 15:44:04.380613-03
23	25	\N	XLS:151261:CAMILA_CRUZ_FREITAS	2	CAMILA CRUZ FREITAS	\N	1984-03-25	FEMININO	AGREGADOS/OUTROS	151261	80.00	ATIVO	Mae: ELISABETE MARIA CRUZ FREITAS	t	2026-03-23 15:44:05.388317-03	2026-03-23 15:44:05.388317-03
\.


--
-- Data for Name: empresas_convenio; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.empresas_convenio (id, reparticao_id, codigo_externo, nome_fantasia, razao_social, cnpj, ativo, created_at, updated_at) FROM stdin;
1	\N	52768	BOLETO ESTADO 30	BOLETO ESTADO 30	\N	t	2026-03-23 15:44:00.192794-03	2026-03-23 15:44:05.634237-03
\.


--
-- Data for Name: formas_pagamento; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.formas_pagamento (id, codigo, descricao, ativo, created_at) FROM stdin;
1	CONSIGNADO	Consignado em folha	t	2026-03-16 21:57:11.403769-03
2	BOLETO	Boleto bancario	t	2026-03-16 21:57:11.403769-03
3	CARTAO	Cartao de credito	t	2026-03-16 21:57:11.403769-03
4	PIX	Pix	t	2026-03-16 21:57:11.403769-03
5	DEBITO	Debito em conta	t	2026-03-16 21:57:11.403769-03
\.


--
-- Data for Name: indices_reajuste; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.indices_reajuste (id, indice_nome, ano, periodo_inicio, periodo_fim, percentual, origem, observacao, created_at) FROM stdin;
1	INPC	2005	2005-01-01	2005-12-31	5.0500	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
2	INPC	2006	2006-01-01	2006-12-31	2.8100	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
3	INPC	2007	2007-01-01	2007-12-31	5.1600	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
4	INPC	2008	2008-01-01	2008-12-31	6.4800	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
5	INPC	2009	2009-01-01	2009-12-31	4.1100	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
6	INPC	2010	2010-01-01	2010-12-31	6.4700	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
7	INPC	2011	2011-01-01	2011-12-31	6.0800	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
8	INPC	2012	2012-01-01	2012-12-31	6.2000	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
9	INPC	2013	2013-01-01	2013-12-31	5.5600	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
10	INPC	2014	2014-01-01	2014-12-31	6.2300	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
11	INPC	2015	2015-01-01	2015-12-31	11.2800	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
12	INPC	2016	2016-01-01	2016-12-31	6.5800	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
13	INPC	2017	2017-01-01	2017-12-31	2.0700	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
14	INPC	2018	2018-01-01	2018-12-31	3.4300	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
15	INPC	2019	2019-01-01	2019-12-31	4.4800	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
16	INPC	2020	2020-01-01	2020-12-31	5.4500	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
17	INPC	2021	2021-01-01	2021-12-31	10.1600	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
18	INPC	2022	2022-01-01	2022-12-31	5.9300	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
19	INPC	2023	2023-01-01	2023-12-31	3.7100	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
20	INPC	2024	2024-01-01	2024-12-31	4.6000	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
21	INPC	2025	2025-01-01	2025-12-31	3.9000	Documento (59).docx	Acumulado anual	2026-03-16 21:57:11.403769-03
22	INPC	2026	2026-01-01	2026-02-28	0.9500	Documento (59).docx	Parcial jan-fev	2026-03-16 21:57:11.403769-03
\.


--
-- Data for Name: menu_permissoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.menu_permissoes (menu_id, permissao_id, created_at) FROM stdin;
6	1	2026-03-16 22:34:17.623614-03
7	2	2026-03-16 22:34:17.623614-03
8	12	2026-03-16 22:34:17.623614-03
9	15	2026-03-16 22:34:17.623614-03
10	7	2026-03-16 22:34:17.623614-03
11	9	2026-03-16 22:34:17.623614-03
12	19	2026-03-17 07:55:30.785561-03
13	21	2026-03-17 07:55:30.785561-03
14	5	2026-03-20 15:17:40.780541-03
15	5	2026-03-20 15:58:48.579318-03
16	2	2026-03-20 16:13:01.18004-03
17	2	2026-03-20 16:13:01.18004-03
18	2	2026-03-23 11:31:34.514516-03
19	2	2026-03-23 11:51:08.343736-03
20	5	2026-03-23 12:12:56.99738-03
\.


--
-- Data for Name: menus; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.menus (id, parent_id, titulo, rota, icon, ordem, tipo, ativo, created_at) FROM stdin;
5	\N	Seguranca	\N	solar:shield-user-broken	100	GRUPO	t	2026-03-16 21:57:11.403769-03
1	\N	Principal	\N	solar:home-2-broken	1	GRUPO	t	2026-03-16 21:57:11.403769-03
2	\N	Carteira	\N	solar:users-group-rounded-broken	10	GRUPO	t	2026-03-16 21:57:11.403769-03
3	\N	Migracao	\N	solar:refresh-broken	20	GRUPO	t	2026-03-16 21:57:11.403769-03
4	\N	Configuracoes	\N	solar:settings-broken	90	GRUPO	t	2026-03-16 21:57:11.403769-03
6	1	Dashboard	src/principal/dashboard/dashboard.html	solar:home-2-bold-duotone	1	ITEM	t	2026-03-16 22:34:17.623614-03
7	2	Clientes	src/carteira/clientes/clientes.html	solar:users-group-rounded-bold-duotone	1	ITEM	t	2026-03-16 22:34:17.623614-03
8	3	Simulacoes	src/migracao/simulacoes/simulacoes.html	solar:calculator-bold-duotone	1	ITEM	t	2026-03-16 22:34:17.623614-03
9	3	Propostas	src/migracao/propostas/propostas.html	solar:document-text-bold-duotone	2	ITEM	t	2026-03-16 22:34:17.623614-03
10	4	Planos	src/configuracoes/planos/planos.html	solar:shield-check-bold-duotone	1	ITEM	t	2026-03-16 22:34:17.623614-03
11	4	Indices de Reajuste	src/configuracoes/indices-reajuste/indices-reajuste.html	solar:chart-square-bold-duotone	2	ITEM	t	2026-03-16 22:34:17.623614-03
12	5	Usuarios	src/seguranca/usuarios/usuarios.html	solar:shield-user-bold-duotone	1	ITEM	t	2026-03-17 07:55:30.785561-03
13	5	Perfis	src/seguranca/perfis/perfis.html	solar:users-group-rounded-bold-duotone	2	ITEM	t	2026-03-17 07:55:30.785561-03
14	2	Importacao S4E	src/carteira/s4e/importacao.html	solar:cloud-upload-bold-duotone	2	ITEM	t	2026-03-20 15:17:40.780541-03
15	2	Importacao XLS	src/carteira/xls/importacao.html	solar:file-text-bold-duotone	3	ITEM	t	2026-03-20 15:58:48.579318-03
16	4	Vendedores	src/configuracoes/vendedores/vendedores.html	solar:users-group-rounded-bold-duotone	3	ITEM	t	2026-03-20 16:13:01.18004-03
17	4	Empresas	src/configuracoes/empresas/empresas.html	solar:buildings-bold-duotone	4	ITEM	t	2026-03-20 16:13:01.18004-03
18	1	Relatorios Operacionais	src/principal/relatorios/relatorios.html	solar:chart-square-bold-duotone	2	ITEM	t	2026-03-23 11:31:34.514516-03
19	1	Performance Operacional	src/principal/performance/performance.html	solar:chart-2-bold-duotone	30	ITEM	t	2026-03-23 11:51:08.343736-03
20	2	Importacao Procedimentos	src/carteira/procedimentos/importacao.html	solar:clipboard-text-bold-duotone	40	ITEM	t	2026-03-23 12:12:56.99738-03
\.


--
-- Data for Name: perfil_permissoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.perfil_permissoes (perfil_id, permissao_id, created_at) FROM stdin;
6	1	2026-03-23 17:20:42.026212-03
3	1	2026-03-23 17:20:42.026212-03
2	1	2026-03-23 17:20:42.026212-03
6	2	2026-03-23 17:20:42.026212-03
3	2	2026-03-23 17:20:42.026212-03
2	2	2026-03-23 17:20:42.026212-03
6	3	2026-03-23 17:20:42.026212-03
3	3	2026-03-23 17:20:42.026212-03
2	3	2026-03-23 17:20:42.026212-03
3	4	2026-03-23 17:20:42.026212-03
2	4	2026-03-23 17:20:42.026212-03
3	5	2026-03-23 17:20:42.026212-03
2	5	2026-03-23 17:20:42.026212-03
3	6	2026-03-23 17:20:42.026212-03
2	6	2026-03-23 17:20:42.026212-03
6	7	2026-03-23 17:20:42.026212-03
3	7	2026-03-23 17:20:42.026212-03
2	7	2026-03-23 17:20:42.026212-03
2	8	2026-03-23 17:20:42.026212-03
2	9	2026-03-23 17:20:42.026212-03
3	11	2026-03-23 17:20:42.026212-03
2	11	2026-03-23 17:20:42.026212-03
6	12	2026-03-23 17:20:42.026212-03
3	12	2026-03-23 17:20:42.026212-03
2	12	2026-03-23 17:20:42.026212-03
3	13	2026-03-23 17:20:42.026212-03
2	13	2026-03-23 17:20:42.026212-03
2	14	2026-03-23 17:20:42.026212-03
6	15	2026-03-23 17:20:42.026212-03
3	15	2026-03-23 17:20:42.026212-03
2	15	2026-03-23 17:20:42.026212-03
2	16	2026-03-23 17:20:42.026212-03
2	17	2026-03-23 17:20:42.026212-03
2	18	2026-03-23 17:20:42.026212-03
\.


--
-- Data for Name: perfis; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.perfis (id, nome, descricao, ativo, created_at) FROM stdin;
1	ADMIN	Acesso total ao sistema	t	2026-03-16 21:57:11.403769-03
2	GESTOR_CARTEIRA	Gestao completa da carteira odontologica	t	2026-03-16 21:57:11.403769-03
3	ATENDIMENTO	Atendimento operacional e atualizacao de clientes	t	2026-03-16 21:57:11.403769-03
4	CONSULTOR	Consulta e simulacao comercial	t	2026-03-16 21:57:11.403769-03
5	FINANCEIRO	Consulta financeira e reajustes	t	2026-03-16 21:57:11.403769-03
6	AUDITOR	Leitura de auditoria e rastreabilidade	t	2026-03-16 21:57:11.403769-03
7	USUARIO	Perfil basico de acesso	t	2026-03-16 21:57:11.403769-03
\.


--
-- Data for Name: permissoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.permissoes (id, codigo, descricao, created_at) FROM stdin;
1	DASHBOARD_VISUALIZAR	Visualizar dashboard	2026-03-16 21:57:11.403769-03
2	CARTEIRA_CLIENTE_LISTAR	Listar clientes da carteira	2026-03-16 21:57:11.403769-03
3	CARTEIRA_CLIENTE_VISUALIZAR	Visualizar ficha do cliente	2026-03-16 21:57:11.403769-03
4	CARTEIRA_CLIENTE_ATUALIZAR	Atualizar dados do cliente	2026-03-16 21:57:11.403769-03
5	CARTEIRA_CLIENTE_IMPORTAR_S4E	Importar ou sincronizar cliente pela S4E	2026-03-16 21:57:11.403769-03
6	DEPENDENTE_GERENCIAR	Gerenciar dependentes	2026-03-16 21:57:11.403769-03
7	PLANO_LISTAR	Listar planos	2026-03-16 21:57:11.403769-03
8	PLANO_GERENCIAR	Gerenciar planos	2026-03-16 21:57:11.403769-03
9	INDICE_REAJUSTE_LISTAR	Listar indices de reajuste	2026-03-16 21:57:11.403769-03
10	INDICE_REAJUSTE_GERENCIAR	Gerenciar indices de reajuste	2026-03-16 21:57:11.403769-03
11	SIMULACAO_MIGRACAO_CRIAR	Criar simulacao de migracao	2026-03-16 21:57:11.403769-03
12	SIMULACAO_MIGRACAO_VISUALIZAR	Visualizar simulacao de migracao	2026-03-16 21:57:11.403769-03
13	SIMULACAO_MIGRACAO_APROVAR	Aprovar simulacao de migracao	2026-03-16 21:57:11.403769-03
14	SIMULACAO_MIGRACAO_EXPORTAR	Exportar simulacao de migracao	2026-03-16 21:57:11.403769-03
15	PROPOSTA_MIGRACAO_GERAR	Gerar proposta de migracao	2026-03-16 21:57:11.403769-03
16	PROPOSTA_MIGRACAO_ENVIAR	Enviar proposta de migracao	2026-03-16 21:57:11.403769-03
17	RELATORIO_REAJUSTE_VISUALIZAR	Visualizar relatorio de reajustes	2026-03-16 21:57:11.403769-03
18	RELATORIO_MIGRACAO_VISUALIZAR	Visualizar relatorio de migracoes	2026-03-16 21:57:11.403769-03
19	USUARIO_LISTAR	Listar usuarios	2026-03-16 21:57:11.403769-03
20	USUARIO_ATUALIZAR	Atualizar usuarios	2026-03-16 21:57:11.403769-03
21	PERFIL_LISTAR	Listar perfis	2026-03-16 21:57:11.403769-03
22	PERMISSAO_LISTAR	Listar permissoes	2026-03-16 21:57:11.403769-03
23	PERFIL_ATUALIZAR	Criar, editar e excluir perfis	2026-03-17 07:55:30.785561-03
\.


--
-- Data for Name: planos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.planos (id, codigo_externo, nome, modalidade, registro_ans, descricao, valor_titular, valor_dependente, permite_cashback, permite_indicacao, ativo, created_at, updated_at, s4e_plano_id, s4e_empresa_id, valor_agregado, s4e_data_inicio, s4e_data_fim_comercializacao, s4e_data_suspensao) FROM stdin;
1	XLS:MAXI_ORTO_SAFIRA_S_C	MAXI ORTO - SAFIRA - S/C	LEGADO	\N	\N	197.00	197.00	f	f	t	2026-03-23 15:43:36.364202-03	2026-03-23 16:47:51.10165-03	2331	52768	197.00	2024-02-29	\N	\N
2	XLS:MAXI_ORTO_SERVIDOR_S_C	MAXI ORTO - SERVIDOR S/C	LEGADO	\N	\N	113.00	110.00	f	f	t	2026-03-23 15:43:36.392135-03	2026-03-23 16:47:51.146771-03	2300	52768	110.00	1990-01-01	\N	\N
3	XLS:SAUDE_BUCAL_SEMPRE	SAUDE BUCAL SEMPRE	LEGADO	\N	\N	0.00	0.00	f	f	t	2026-03-23 15:43:36.410467-03	2026-03-23 16:47:51.177377-03	2320	52768	0.00	1900-01-01	\N	\N
4	XLS:VIP_I_SEM_CARENCIA	VIP I  SEM CARÊNCIA	LEGADO	\N	\N	47.00	44.00	f	f	t	2026-03-23 15:43:36.432982-03	2026-03-23 16:47:51.199627-03	2157	52768	44.00	1990-01-01	\N	\N
5	XLS:VIP_II_SEM_CARENCIA	VIP II  SEM CARÊNCIA	LEGADO	\N	\N	57.00	54.00	f	f	t	2026-03-23 15:43:36.454961-03	2026-03-23 16:47:51.221628-03	2266	52768	54.00	1990-01-01	\N	\N
\.


--
-- Data for Name: propostas_migracao; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.propostas_migracao (id, simulacao_id, numero_proposta, status, documento_url, payload_envio, payload_retorno, aprovado_por_usuario_id, aprovado_em, data_envio, data_resposta, created_at, updated_at, usuario_responsavel_validacao_id, data_inicio_validacao, data_conclusao_validacao, motivo_pendencia, observacao_validacao, checklist_validacao) FROM stdin;
3	3	PMG-3-1774294752180	EM_VALIDACAO	\N	\N	\N	\N	\N	\N	\N	2026-03-23 16:57:45.34533-03	2026-03-23 18:11:53.023211-03	1	2026-03-23 17:24:55.373845	\N	\N	Proposta assumida pela fila de validacao.	{"valoresConferidos": {"conferido": false, "observacao": null, "atualizadoEm": null, "atualizadoPorNome": null, "atualizadoPorUsuarioId": 0}, "dadosS4EConferidos": {"conferido": false, "observacao": null, "atualizadoEm": null, "atualizadoPorNome": null, "atualizadoPorUsuarioId": 0}, "planoNovoConferido": {"conferido": true, "observacao": null, "atualizadoEm": "2026-03-23T20:53:19.961Z", "atualizadoPorNome": "Supervisor Validacao", "atualizadoPorUsuarioId": 2}, "planoAtualConferido": {"conferido": true, "observacao": null, "atualizadoEm": "2026-03-23T20:34:15.002Z", "atualizadoPorNome": "Supervisor Validacao", "atualizadoPorUsuarioId": 2}, "dependentesConferidos": {"conferido": true, "observacao": null, "atualizadoEm": "2026-03-23T20:34:15.002Z", "atualizadoPorNome": "Supervisor Validacao", "atualizadoPorUsuarioId": 2}, "conformidadeAnsConferida": {"conferido": false, "observacao": null, "atualizadoEm": null, "atualizadoPorNome": null, "atualizadoPorUsuarioId": 0}, "dadosCadastraisConferidos": {"conferido": false, "observacao": null, "atualizadoEm": null, "atualizadoPorNome": null, "atualizadoPorUsuarioId": 0}, "empresaVendedorPagamentoConferidos": {"conferido": false, "observacao": null, "atualizadoEm": null, "atualizadoPorNome": null, "atualizadoPorUsuarioId": 0}}
\.


--
-- Data for Name: propostas_migracao_aprovacoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.propostas_migracao_aprovacoes (id, proposta_migracao_id, nivel, status, usuario_responsavel_id, usuario_acao_id, observacao, acao_em, created_at) FROM stdin;
3	3	1	PENDENTE	1	\N	Proposta criada e aguardando fila de validacao.	\N	2026-03-23 16:57:45.351687-03
\.


--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.refresh_tokens (id, usuario_id, token, expires_at, created_at) FROM stdin;
2	1	9fab37583dabf0ae6b0135d1c1f36bf3d4e0d334b89e87e0f7812f4ebdc4915fb63dd4d98a0be906b271ed4d1de6292ac92ac11438c9a2d09e08f5adf5f47e3b	2026-03-24 07:33:28.92-03	2026-03-17 07:33:28.920612-03
3	1	b14ee74fc04896080d7ceefbb648aa6fb67a294d0b5d055792bdc05896122ba5219d15c2cf098b1f8deb2ed61730256016467338f78efed9d8db3d94eab05446	2026-03-24 07:47:38.072-03	2026-03-17 07:47:38.072659-03
5	1	c7ae809a81d583c29cd78e2a25fe9c8df7462e6865f72eb2ae9afd9a688efe25523190d66580be051d26e20cb4181bffdbf758914d19e5dfd70fc1d1f9333240	2026-03-27 15:00:03.989-03	2026-03-20 15:18:32.247186-03
6	1	ee9a196e304658361fc5516c20cce092f3e55ba7f6d100ae2f7d7d1ae685189452d22e885ba264502ee4bcec4bda43c08986ded78cbaa123333561322f12f4ad	2026-03-27 15:00:13.592-03	2026-03-20 15:18:41.847408-03
7	1	9ec703d03dad51f86459140d1524d69736d4e4a34f0111e9f11d68b24d9fa938a4380bef89c277e09c1d8b8bc1a7fd1147d41dd5265ca5481fc6ee74bf1da64a	2026-03-27 15:22:14.572-03	2026-03-20 15:40:43.279388-03
9	1	edb96077176ae2737f3fb8112009efd6533b6951389b84952632e91e44fa7f2011ab2331b13cf388c8ec6b8eee40dbc224abd9503489a757701898b7030a1741	2026-03-27 16:04:00.114-03	2026-03-20 16:22:28.232541-03
10	1	481c6fedc8a72e394fe63252b808a6f4a9a6604fd714a002bf179d346f0945d76dc6ab72b018e004967c7e65f09a30350125533a6017dac94bbd57f200e59ab3	2026-03-27 16:05:29.715-03	2026-03-20 16:23:57.827488-03
11	1	6f86fc28bcbdb1f8269998448748c5d9e9b3a125767fedeca40b3c9952b37e6e1e444d44cefb2961329b096df530df9ddaefd52bc98a525b1fb4d723ea7d269c	2026-03-27 16:07:21.993-03	2026-03-20 16:25:50.101188-03
12	1	e10194b48be5dc9da1838526c41bb4643640c83aa86ee98294a614314452a2d1cc03f4d2997ef2208cd877011463027858ce645a48fce0b4dff27af8ed5e7770	2026-03-27 16:07:43.454-03	2026-03-20 16:26:11.561746-03
13	1	eb2b26b19a41659f3bb8e353a29df816cec8085cf08f562c676cd29d7e38ca57cf5a430472303105db42eb870c1421383ede129820d46725a3f218468d773efe	2026-03-27 16:16:55.767-03	2026-03-20 16:35:23.888761-03
14	1	2d9282e93ee36bc7f0f07b0a8c15fbf6f2a916999fac9df26e8c9dde30e9467da0ef4a59fcd2370c1137f7b1a864e13d5e46f875998f7616e288f1920afd0278	2026-03-27 16:18:05.081-03	2026-03-20 16:36:33.205329-03
15	1	c707e1ab93561c4dc2a2c76d776ffe27f58864b5c77d6d7cc73b2920db283e23a37a213c524710d019fc0678da2e0efaaa4224e400a61656c40eaa6082a33510	2026-03-27 16:35:27.173-03	2026-03-20 16:53:55.300195-03
16	1	910f66777cb90b8e88ae22d20d11024665771959b6c4b3b0fe71f5dd1e17da98e4a6404125de8636e4c4fe293cc16a00670811f90179bb38aca0b17c8c4aa08f	2026-03-27 16:39:37.519-03	2026-03-20 16:58:05.648563-03
17	1	b9d04b7abb8545689b4d73fc2fc5dd598d1d182996abbf12da1fb2dad27c24463e83cdbffe0edbb1fca39de391ee658142911b55208974331193d4bcb9862101	2026-03-27 16:43:07.347-03	2026-03-20 17:01:35.466846-03
20	1	5d212d6565b6f3458f274339bb0e636e6b802f3cd412093ffb1149e63d500dd97e65d716de07b370905efeee4c3ad9b5a6c53d062590d9caac87ced8515f2e9f	2026-03-27 17:16:50.226-03	2026-03-20 17:35:18.228405-03
22	1	89fa2a1802606ab1e066edc0be0eb170f476b32c8b0747864b9cc578d2092cfe5abeffec5a5312b7a0ce01c81478d3aa1b9b60cd980874bc54a00c0cd8e654ea	2026-03-27 17:32:41.043-03	2026-03-20 17:51:09.027787-03
23	1	0af74483d1aaefd31d0ce4c2c878b27ccebd513793f4d253d962be17a2e48e2ec75cc9b15efc314459933aad2404468da383cec6da86bfbb1bbec84222931d87	2026-03-27 17:32:43.743-03	2026-03-20 17:51:11.727103-03
26	1	e2eb471ba20b0ff49011001770ee340eec9102ed4d4122b184339662e77004a3e6f918cb27106274b2b28a3ac01801934a8d4d96a44a14b01752903a63dea60f	2026-03-30 11:14:23.052-03	2026-03-23 11:32:56.790513-03
28	1	62aecb038c0be28ba0c89246825710c238218c19608b34cd96638580cf77cf77ade3efdad0f70916734dad35dfeb480eebc2ddc0ee47c21b487848e0fd985c4e	2026-03-30 11:29:40.047-03	2026-03-23 11:48:13.813295-03
39	1	cc20ff1eca22363643078df98a314d3ca66df6d41cb795c7145471fdd9f5226d09e3e09e97ef3d5af1e083187ec1793ee30f1aa18e3d4627c6ad044ef50a806b	2026-03-30 16:44:12.405-03	2026-03-23 17:02:45.568734-03
40	2	e7a8a6acbbb01f70b8821f9d1ffa417e279364a2003910112f54991e11a0307f59deb38cdc0ecccce348cdfbfa196b68df54c1dea3d693afcd20aa73461ff8b5	2026-03-30 16:59:07.224-03	2026-03-23 17:17:40.375449-03
41	2	ce73203561541f9ccec8fa324e19240e146e83513b866ea0ce942dc6388058c809bd97b93db19a5dca7fac63ab6cf01293a30b9d2cbe506ad7a24790913fdec8	2026-03-30 17:02:48.886-03	2026-03-23 17:21:22.029535-03
44	2	a4f476faaf8f9cefa1eb72e0ad6532b50a190a9ced53eeab78627e201d046912b5865d377456e6410eaa9ea4bd273779c90a7d713aa3ce9aa6ae0a9cfd7f1c88	2026-03-30 17:53:03.809-03	2026-03-23 18:11:36.875333-03
\.


--
-- Data for Name: regras_migracao; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.regras_migracao (id, nome, descricao, plano_origem_id, plano_destino_id, indice_nome_padrao, aplica_cashback, aplica_indicacao, permite_dependente, formula_json, ativo, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: reparticoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reparticoes (id, codigo_externo, nome, tipo, ativo, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: s4e_associados_cache; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.s4e_associados_cache (id, cliente_id, s4e_associado_id, cpf, nome, hash_conteudo, payload, sincronizado_em) FROM stdin;
\.


--
-- Data for Name: s4e_dependentes_cache; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.s4e_dependentes_cache (id, dependente_id, cliente_id, s4e_dependente_id, cpf, nome, payload, sincronizado_em) FROM stdin;
\.


--
-- Data for Name: s4e_mensalidades_cache; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.s4e_mensalidades_cache (id, cliente_id, s4e_associado_id, competencia, vencimento, valor, status, linha_digitavel, payload, sincronizado_em) FROM stdin;
\.


--
-- Data for Name: s4e_sync_execucoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.s4e_sync_execucoes (id, proposta_migracao_id, tipo, chave_busca, status, request_payload, response_payload, http_status, erro, usuario_id, executado_em, finalizado_em) FROM stdin;
\.


--
-- Data for Name: simulacoes_migracao; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.simulacoes_migracao (id, cliente_id, regra_migracao_id, plano_atual_id, plano_sugerido_id, indice_nome, valor_mensalidade_atual, valor_mensalidade_corrigida, valor_mensalidade_sugerida, diferenca_absoluta, diferenca_percentual, cashback_estimado, indicacao_estimado, status, payload_calculo, criado_por_usuario_id, aprovado_por_usuario_id, aprovado_em, created_at, updated_at) FROM stdin;
3	26	\N	4	5	INPC	44.00	44.42	57.00	13.00	29.5500	0.00	0.00	EM_APROVACAO	{"cliente": {"id": "26", "nome": "ANA SILVIA SIQUEIRA BRITO", "totalPago": 2200, "dataAdesao": "2022-02-20", "dataMarcoCalculo": "2025-09-04", "totalTratamentos": 118.98, "ultimoTratamentoEm": "2025-09-04", "relacaoPagamentoUso": 1849.05}, "planoAtual": {"id": "4", "nome": "VIP I  SEM CARÊNCIA", "origem": "MIGRACAO", "status": "ATIVO", "dataInicio": "2022-02-20", "modalidade": "LEGADO", "valorMensal": 44}, "planoSugerido": {"id": "5", "nome": "VIP II  SEM CARÊNCIA", "modalidade": "LEGADO", "valorMensal": 57}, "leituraFinanceira": {"leituraCarteira": "PAGO_ACIMA_DO_USO", "mensalidadeAtual": 44, "mensalidadeNovoPlano": null, "recomendacaoCarteira": "O historico mostra pagamento acima do uso acumulado. A abordagem pode enfatizar upgrade de beneficios, cashback e indicacao.", "diferencaNovoPlanoVsAtual": null, "mensalidadeIdealReajustada": 44.42, "diferencaNovoPlanoVsAtualPercentual": null}, "valorFamiliarAtual": 44, "quantidadeIndicesAplicados": 1}	1	1	2026-03-23 16:57:45.357215-03	2026-03-23 16:21:48.505294-03	2026-03-23 16:57:45.357215-03
\.


--
-- Data for Name: simulacoes_migracao_itens; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.simulacoes_migracao_itens (id, simulacao_id, tipo_item, referencia, descricao, valor_base, percentual, valor_resultante, ordem, created_at) FROM stdin;
5	3	INDICE	INPC-2026	INPC 2026	44.00	0.9500	44.42	1	2026-03-23 16:21:48.512471-03
6	3	BENEFICIO	PLANO_SUGERIDO	Plano sugerido: VIP II  SEM CARÊNCIA	44.42	\N	57.00	2	2026-03-23 16:21:48.517072-03
\.


--
-- Data for Name: tipos_contato; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tipos_contato (id, codigo, descricao, ativo, created_at) FROM stdin;
1	FIXO	Telefone fixo	t	2026-03-16 21:57:11.403769-03
2	CELULAR	Telefone celular	t	2026-03-16 21:57:11.403769-03
3	WHATSAPP	WhatsApp	t	2026-03-16 21:57:11.403769-03
4	EMAIL	E-mail	t	2026-03-16 21:57:11.403769-03
5	TRABALHO	Telefone de trabalho	t	2026-03-16 21:57:11.403769-03
\.


--
-- Data for Name: usuario_metas_operacionais; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuario_metas_operacionais (id, usuario_id, competencia, meta_simulacoes, meta_validacoes, meta_aprovacoes, meta_envios, meta_receita, observacao, ativo, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: usuario_permissoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuario_permissoes (usuario_id, permissao_id, efeito, created_at) FROM stdin;
\.


--
-- Data for Name: usuario_preferencias; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuario_preferencias (usuario_id, detalhe_variant_preferencia, created_at, updated_at) FROM stdin;
1	OPERATIONAL	2026-03-16 23:10:07.130639	2026-03-23 12:14:12.336517
\.


--
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuarios (id, nome, email, senha_hash, ativo, ultimo_login_em, created_at, updated_at, adesionista, operador, supervisor, supervisor_usuario_id) FROM stdin;
1	Administrador	admin@carteiraodonto.local	$2b$10$z8Ov6hKDpWG8oaVfKUgyrupR7/.DUGkReROk6AN6gojrXXkxMQNcm	t	2026-03-23 12:13:57.206905-03	2026-03-16 22:00:25.608363-03	2026-03-23 17:12:52.738925-03	f	t	t	\N
3	Auditor Propostas	auditor.propostas@carteiraodonto.local	$2b$10$0vlZyP15EY0GpJeGJBDAZOZWm23Z83Mv96GsUgx2FTYISFcNFTz8K	t	\N	2026-03-23 17:12:52.777745-03	2026-03-23 17:12:52.777745-03	f	t	f	2
4	Operador Carteira	operador.carteira@carteiraodonto.local	$2b$10$0vlZyP15EY0GpJeGJBDAZOZWm23Z83Mv96GsUgx2FTYISFcNFTz8K	t	\N	2026-03-23 17:12:52.777745-03	2026-03-23 17:12:52.777745-03	f	t	f	2
2	Supervisor Validacao	supervisor.validacao@carteiraodonto.local	$2b$10$0vlZyP15EY0GpJeGJBDAZOZWm23Z83Mv96GsUgx2FTYISFcNFTz8K	t	2026-03-23 17:24:31.21523-03	2026-03-23 17:12:52.777745-03	2026-03-23 17:24:31.21523-03	f	f	t	\N
\.


--
-- Data for Name: usuarios_perfis; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuarios_perfis (usuario_id, perfil_id, created_at) FROM stdin;
1	1	2026-03-16 22:00:25.608363-03
2	2	2026-03-23 17:23:38.883575-03
4	3	2026-03-23 17:23:38.894701-03
3	6	2026-03-23 17:23:38.899117-03
\.


--
-- Data for Name: usuarios_reset_senha; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuarios_reset_senha (id, usuario_id, token, expires_at, used_at, created_at) FROM stdin;
\.


--
-- Data for Name: vendedor_comissoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.vendedor_comissoes (id, vendedor_id, proposta_migracao_id, cliente_id, competencia, descricao, base_calculo, percentual, valor, status, observacao, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: vendedor_premiacoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.vendedor_premiacoes (id, vendedor_id, competencia, titulo, criterio, valor, status, observacao, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: vendedores; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.vendedores (id, usuario_id, codigo_externo, nome, email, telefone, tipo_vinculo, ativo, created_at, updated_at) FROM stdin;
1	\N	XLS:IPS_PROCESSAMENTO_DE_DADOS_E_PESQUISA_LTDA	IPS PROCESSAMENTO DE DADOS E PESQUISA LTDA	\N	\N	EXTERNO	t	2026-03-23 15:44:00.203587-03	2026-03-23 15:44:00.203587-03
2	\N	XLS:CASSIA_MARA_ALVES_GOMES_PINA_ME_FUTURUS	CASSIA MARA ALVES GOMES PINA ME - FUTURUS	\N	\N	EXTERNO	t	2026-03-23 15:44:00.59542-03	2026-03-23 15:44:00.59542-03
3	\N	XLS:CGL_SERVICOS_LTDA_ME_INTERNA	CGL SERVICOS LTDA ME - INTERNA	\N	\N	EXTERNO	t	2026-03-23 15:44:00.95413-03	2026-03-23 15:44:00.95413-03
4	\N	XLS:VENDAS_ADMINISTRATIVAS	VENDAS ADMINISTRATIVAS	\N	\N	EXTERNO	t	2026-03-23 15:44:01.521698-03	2026-03-23 15:44:01.521698-03
5	\N	XLS:CORRETORA_INTERNA_IDENTAL	CORRETORA INTERNA IDENTAL	\N	\N	EXTERNO	t	2026-03-23 15:44:01.97327-03	2026-03-23 15:44:01.97327-03
6	\N	XLS:JAMILE_DE_FARO_TELES_BOMFIM_81353723534	JAMILE DE FARO TELES BOMFIM 81353723534	\N	\N	EXTERNO	t	2026-03-23 15:44:02.289641-03	2026-03-23 15:44:02.289641-03
7	\N	XLS:CRISTIANE_ALVES_DOS_SANTOS	CRISTIANE ALVES DOS SANTOS	\N	\N	EXTERNO	t	2026-03-23 15:44:04.879593-03	2026-03-23 15:44:04.879593-03
\.


--
-- Name: auditoria_eventos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.auditoria_eventos_id_seq', 1, false);


--
-- Name: cliente_pagamentos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_pagamentos_id_seq', 1, false);


--
-- Name: cliente_planos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_planos_id_seq', 28, true);


--
-- Name: cliente_reajustes_aplicados_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_reajustes_aplicados_id_seq', 1, false);


--
-- Name: cliente_tratamentos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_tratamentos_id_seq', 27, true);


--
-- Name: cliente_vendedor_historico_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_vendedor_historico_id_seq', 1, false);


--
-- Name: clientes_contatos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.clientes_contatos_id_seq', 96, true);


--
-- Name: clientes_enderecos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.clientes_enderecos_id_seq', 28, true);


--
-- Name: clientes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.clientes_id_seq', 28, true);


--
-- Name: dependentes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.dependentes_id_seq', 23, true);


--
-- Name: empresas_convenio_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.empresas_convenio_id_seq', 28, true);


--
-- Name: formas_pagamento_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.formas_pagamento_id_seq', 5, true);


--
-- Name: indices_reajuste_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.indices_reajuste_id_seq', 22, true);


--
-- Name: menus_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.menus_id_seq', 20, true);


--
-- Name: perfis_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.perfis_id_seq', 7, true);


--
-- Name: permissoes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.permissoes_id_seq', 23, true);


--
-- Name: planos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.planos_id_seq', 59, true);


--
-- Name: propostas_migracao_aprovacoes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.propostas_migracao_aprovacoes_id_seq', 3, true);


--
-- Name: propostas_migracao_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.propostas_migracao_id_seq', 3, true);


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.refresh_tokens_id_seq', 44, true);


--
-- Name: regras_migracao_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.regras_migracao_id_seq', 1, false);


--
-- Name: reparticoes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.reparticoes_id_seq', 1, false);


--
-- Name: s4e_associados_cache_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.s4e_associados_cache_id_seq', 1, false);


--
-- Name: s4e_dependentes_cache_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.s4e_dependentes_cache_id_seq', 1, false);


--
-- Name: s4e_mensalidades_cache_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.s4e_mensalidades_cache_id_seq', 1, false);


--
-- Name: s4e_sync_execucoes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.s4e_sync_execucoes_id_seq', 1, false);


--
-- Name: simulacoes_migracao_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.simulacoes_migracao_id_seq', 3, true);


--
-- Name: simulacoes_migracao_itens_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.simulacoes_migracao_itens_id_seq', 6, true);


--
-- Name: tipos_contato_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tipos_contato_id_seq', 5, true);


--
-- Name: usuario_metas_operacionais_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuario_metas_operacionais_id_seq', 1, false);


--
-- Name: usuarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuarios_id_seq', 4, true);


--
-- Name: usuarios_reset_senha_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuarios_reset_senha_id_seq', 1, false);


--
-- Name: vendedor_comissoes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.vendedor_comissoes_id_seq', 1, false);


--
-- Name: vendedor_premiacoes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.vendedor_premiacoes_id_seq', 1, false);


--
-- Name: vendedores_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.vendedores_id_seq', 7, true);


--
-- Name: auditoria_eventos auditoria_eventos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auditoria_eventos
    ADD CONSTRAINT auditoria_eventos_pkey PRIMARY KEY (id);


--
-- Name: cliente_pagamentos cliente_pagamentos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_pagamentos
    ADD CONSTRAINT cliente_pagamentos_pkey PRIMARY KEY (id);


--
-- Name: cliente_planos cliente_planos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_planos
    ADD CONSTRAINT cliente_planos_pkey PRIMARY KEY (id);


--
-- Name: cliente_reajustes_aplicados cliente_reajustes_aplicados_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_reajustes_aplicados
    ADD CONSTRAINT cliente_reajustes_aplicados_pkey PRIMARY KEY (id);


--
-- Name: cliente_tratamentos cliente_tratamentos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_tratamentos
    ADD CONSTRAINT cliente_tratamentos_pkey PRIMARY KEY (id);


--
-- Name: cliente_vendedor_historico cliente_vendedor_historico_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_vendedor_historico
    ADD CONSTRAINT cliente_vendedor_historico_pkey PRIMARY KEY (id);


--
-- Name: clientes clientes_codigo_externo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_codigo_externo_key UNIQUE (codigo_externo);


--
-- Name: clientes_contatos clientes_contatos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes_contatos
    ADD CONSTRAINT clientes_contatos_pkey PRIMARY KEY (id);


--
-- Name: clientes clientes_cpf_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_cpf_key UNIQUE (cpf);


--
-- Name: clientes_enderecos clientes_enderecos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes_enderecos
    ADD CONSTRAINT clientes_enderecos_pkey PRIMARY KEY (id);


--
-- Name: clientes clientes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_pkey PRIMARY KEY (id);


--
-- Name: clientes clientes_s4e_associado_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_s4e_associado_id_key UNIQUE (s4e_associado_id);


--
-- Name: dependentes dependentes_codigo_externo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dependentes
    ADD CONSTRAINT dependentes_codigo_externo_key UNIQUE (codigo_externo);


--
-- Name: dependentes dependentes_cpf_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dependentes
    ADD CONSTRAINT dependentes_cpf_key UNIQUE (cpf);


--
-- Name: dependentes dependentes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dependentes
    ADD CONSTRAINT dependentes_pkey PRIMARY KEY (id);


--
-- Name: dependentes dependentes_s4e_dependente_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dependentes
    ADD CONSTRAINT dependentes_s4e_dependente_id_key UNIQUE (s4e_dependente_id);


--
-- Name: empresas_convenio empresas_convenio_codigo_externo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresas_convenio
    ADD CONSTRAINT empresas_convenio_codigo_externo_key UNIQUE (codigo_externo);


--
-- Name: empresas_convenio empresas_convenio_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresas_convenio
    ADD CONSTRAINT empresas_convenio_pkey PRIMARY KEY (id);


--
-- Name: formas_pagamento formas_pagamento_codigo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.formas_pagamento
    ADD CONSTRAINT formas_pagamento_codigo_key UNIQUE (codigo);


--
-- Name: formas_pagamento formas_pagamento_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.formas_pagamento
    ADD CONSTRAINT formas_pagamento_pkey PRIMARY KEY (id);


--
-- Name: indices_reajuste indices_reajuste_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.indices_reajuste
    ADD CONSTRAINT indices_reajuste_pkey PRIMARY KEY (id);


--
-- Name: menu_permissoes menu_permissoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menu_permissoes
    ADD CONSTRAINT menu_permissoes_pkey PRIMARY KEY (menu_id, permissao_id);


--
-- Name: menus menus_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menus
    ADD CONSTRAINT menus_pkey PRIMARY KEY (id);


--
-- Name: perfil_permissoes perfil_permissoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.perfil_permissoes
    ADD CONSTRAINT perfil_permissoes_pkey PRIMARY KEY (perfil_id, permissao_id);


--
-- Name: perfis perfis_nome_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.perfis
    ADD CONSTRAINT perfis_nome_key UNIQUE (nome);


--
-- Name: perfis perfis_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.perfis
    ADD CONSTRAINT perfis_pkey PRIMARY KEY (id);


--
-- Name: permissoes permissoes_codigo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permissoes
    ADD CONSTRAINT permissoes_codigo_key UNIQUE (codigo);


--
-- Name: permissoes permissoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permissoes
    ADD CONSTRAINT permissoes_pkey PRIMARY KEY (id);


--
-- Name: planos planos_codigo_externo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planos
    ADD CONSTRAINT planos_codigo_externo_key UNIQUE (codigo_externo);


--
-- Name: planos planos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.planos
    ADD CONSTRAINT planos_pkey PRIMARY KEY (id);


--
-- Name: propostas_migracao_aprovacoes propostas_migracao_aprovacoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao_aprovacoes
    ADD CONSTRAINT propostas_migracao_aprovacoes_pkey PRIMARY KEY (id);


--
-- Name: propostas_migracao propostas_migracao_numero_proposta_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao
    ADD CONSTRAINT propostas_migracao_numero_proposta_key UNIQUE (numero_proposta);


--
-- Name: propostas_migracao propostas_migracao_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao
    ADD CONSTRAINT propostas_migracao_pkey PRIMARY KEY (id);


--
-- Name: propostas_migracao propostas_migracao_simulacao_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao
    ADD CONSTRAINT propostas_migracao_simulacao_id_key UNIQUE (simulacao_id);


--
-- Name: refresh_tokens refresh_tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id);


--
-- Name: refresh_tokens refresh_tokens_token_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_token_key UNIQUE (token);


--
-- Name: regras_migracao regras_migracao_nome_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.regras_migracao
    ADD CONSTRAINT regras_migracao_nome_key UNIQUE (nome);


--
-- Name: regras_migracao regras_migracao_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.regras_migracao
    ADD CONSTRAINT regras_migracao_pkey PRIMARY KEY (id);


--
-- Name: reparticoes reparticoes_codigo_externo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reparticoes
    ADD CONSTRAINT reparticoes_codigo_externo_key UNIQUE (codigo_externo);


--
-- Name: reparticoes reparticoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reparticoes
    ADD CONSTRAINT reparticoes_pkey PRIMARY KEY (id);


--
-- Name: s4e_associados_cache s4e_associados_cache_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_associados_cache
    ADD CONSTRAINT s4e_associados_cache_pkey PRIMARY KEY (id);


--
-- Name: s4e_associados_cache s4e_associados_cache_s4e_associado_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_associados_cache
    ADD CONSTRAINT s4e_associados_cache_s4e_associado_id_key UNIQUE (s4e_associado_id);


--
-- Name: s4e_dependentes_cache s4e_dependentes_cache_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_dependentes_cache
    ADD CONSTRAINT s4e_dependentes_cache_pkey PRIMARY KEY (id);


--
-- Name: s4e_dependentes_cache s4e_dependentes_cache_s4e_dependente_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_dependentes_cache
    ADD CONSTRAINT s4e_dependentes_cache_s4e_dependente_id_key UNIQUE (s4e_dependente_id);


--
-- Name: s4e_mensalidades_cache s4e_mensalidades_cache_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_mensalidades_cache
    ADD CONSTRAINT s4e_mensalidades_cache_pkey PRIMARY KEY (id);


--
-- Name: s4e_sync_execucoes s4e_sync_execucoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_sync_execucoes
    ADD CONSTRAINT s4e_sync_execucoes_pkey PRIMARY KEY (id);


--
-- Name: simulacoes_migracao_itens simulacoes_migracao_itens_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao_itens
    ADD CONSTRAINT simulacoes_migracao_itens_pkey PRIMARY KEY (id);


--
-- Name: simulacoes_migracao simulacoes_migracao_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao
    ADD CONSTRAINT simulacoes_migracao_pkey PRIMARY KEY (id);


--
-- Name: tipos_contato tipos_contato_codigo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_contato
    ADD CONSTRAINT tipos_contato_codigo_key UNIQUE (codigo);


--
-- Name: tipos_contato tipos_contato_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tipos_contato
    ADD CONSTRAINT tipos_contato_pkey PRIMARY KEY (id);


--
-- Name: usuario_metas_operacionais uq_usuario_metas_operacionais; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_metas_operacionais
    ADD CONSTRAINT uq_usuario_metas_operacionais UNIQUE (usuario_id, competencia);


--
-- Name: usuario_metas_operacionais usuario_metas_operacionais_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_metas_operacionais
    ADD CONSTRAINT usuario_metas_operacionais_pkey PRIMARY KEY (id);


--
-- Name: usuario_permissoes usuario_permissoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_permissoes
    ADD CONSTRAINT usuario_permissoes_pkey PRIMARY KEY (usuario_id, permissao_id);


--
-- Name: usuario_preferencias usuario_preferencias_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_preferencias
    ADD CONSTRAINT usuario_preferencias_pkey PRIMARY KEY (usuario_id);


--
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- Name: usuarios_perfis usuarios_perfis_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios_perfis
    ADD CONSTRAINT usuarios_perfis_pkey PRIMARY KEY (usuario_id, perfil_id);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: usuarios_reset_senha usuarios_reset_senha_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios_reset_senha
    ADD CONSTRAINT usuarios_reset_senha_pkey PRIMARY KEY (id);


--
-- Name: usuarios_reset_senha usuarios_reset_senha_token_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios_reset_senha
    ADD CONSTRAINT usuarios_reset_senha_token_key UNIQUE (token);


--
-- Name: indices_reajuste ux_indices_reajuste; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.indices_reajuste
    ADD CONSTRAINT ux_indices_reajuste UNIQUE (indice_nome, periodo_inicio, periodo_fim);


--
-- Name: vendedor_comissoes vendedor_comissoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_comissoes
    ADD CONSTRAINT vendedor_comissoes_pkey PRIMARY KEY (id);


--
-- Name: vendedor_premiacoes vendedor_premiacoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_premiacoes
    ADD CONSTRAINT vendedor_premiacoes_pkey PRIMARY KEY (id);


--
-- Name: vendedores vendedores_codigo_externo_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedores
    ADD CONSTRAINT vendedores_codigo_externo_key UNIQUE (codigo_externo);


--
-- Name: vendedores vendedores_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedores
    ADD CONSTRAINT vendedores_pkey PRIMARY KEY (id);


--
-- Name: idx_auditoria_entidade; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_auditoria_entidade ON public.auditoria_eventos USING btree (entidade, entidade_id);


--
-- Name: idx_auditoria_usuario; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_auditoria_usuario ON public.auditoria_eventos USING btree (usuario_id);


--
-- Name: idx_cliente_pagamentos_cliente; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_cliente_pagamentos_cliente ON public.cliente_pagamentos USING btree (cliente_id);


--
-- Name: idx_cliente_pagamentos_competencia; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_cliente_pagamentos_competencia ON public.cliente_pagamentos USING btree (competencia);


--
-- Name: idx_cliente_reajustes_cliente; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_cliente_reajustes_cliente ON public.cliente_reajustes_aplicados USING btree (cliente_id);


--
-- Name: idx_cliente_reajustes_competencia; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_cliente_reajustes_competencia ON public.cliente_reajustes_aplicados USING btree (competencia);


--
-- Name: idx_cliente_tratamentos_cliente; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_cliente_tratamentos_cliente ON public.cliente_tratamentos USING btree (cliente_id);


--
-- Name: idx_cliente_tratamentos_data; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_cliente_tratamentos_data ON public.cliente_tratamentos USING btree (data_atendimento);


--
-- Name: idx_clientes_empresa; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_clientes_empresa ON public.clientes USING btree (empresa_convenio_id);


--
-- Name: idx_clientes_nome; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_clientes_nome ON public.clientes USING btree (nome);


--
-- Name: idx_clientes_numero_carteira; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_clientes_numero_carteira ON public.clientes USING btree (numero_carteira);


--
-- Name: idx_clientes_reparticao; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_clientes_reparticao ON public.clientes USING btree (reparticao_id);


--
-- Name: idx_clientes_situacao; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_clientes_situacao ON public.clientes USING btree (situacao);


--
-- Name: idx_clientes_vendedor; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_clientes_vendedor ON public.clientes USING btree (vendedor_id);


--
-- Name: idx_dependentes_cliente; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dependentes_cliente ON public.dependentes USING btree (cliente_id);


--
-- Name: idx_dependentes_plano; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dependentes_plano ON public.dependentes USING btree (plano_id);


--
-- Name: idx_menu_permissoes_menu; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_menu_permissoes_menu ON public.menu_permissoes USING btree (menu_id);


--
-- Name: idx_menu_permissoes_permissao; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_menu_permissoes_permissao ON public.menu_permissoes USING btree (permissao_id);


--
-- Name: idx_propostas_migracao_usuario_responsavel_validacao; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_propostas_migracao_usuario_responsavel_validacao ON public.propostas_migracao USING btree (usuario_responsavel_validacao_id);


--
-- Name: idx_refresh_tokens_usuario; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_refresh_tokens_usuario ON public.refresh_tokens USING btree (usuario_id);


--
-- Name: idx_s4e_mensalidades_cliente; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_s4e_mensalidades_cliente ON public.s4e_mensalidades_cache USING btree (cliente_id);


--
-- Name: idx_s4e_mensalidades_competencia; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_s4e_mensalidades_competencia ON public.s4e_mensalidades_cache USING btree (competencia);


--
-- Name: idx_simulacoes_cliente; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_simulacoes_cliente ON public.simulacoes_migracao USING btree (cliente_id);


--
-- Name: idx_simulacoes_status; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_simulacoes_status ON public.simulacoes_migracao USING btree (status);


--
-- Name: idx_usuario_metas_operacionais_competencia; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_usuario_metas_operacionais_competencia ON public.usuario_metas_operacionais USING btree (competencia);


--
-- Name: idx_usuario_permissoes_permissao; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_usuario_permissoes_permissao ON public.usuario_permissoes USING btree (permissao_id);


--
-- Name: idx_usuario_permissoes_usuario; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_usuario_permissoes_usuario ON public.usuario_permissoes USING btree (usuario_id);


--
-- Name: idx_usuarios_supervisor_usuario_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_usuarios_supervisor_usuario_id ON public.usuarios USING btree (supervisor_usuario_id);


--
-- Name: idx_vendedor_comissoes_competencia; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_vendedor_comissoes_competencia ON public.vendedor_comissoes USING btree (competencia);


--
-- Name: idx_vendedor_comissoes_vendedor_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_vendedor_comissoes_vendedor_id ON public.vendedor_comissoes USING btree (vendedor_id);


--
-- Name: idx_vendedor_premiacoes_competencia; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_vendedor_premiacoes_competencia ON public.vendedor_premiacoes USING btree (competencia);


--
-- Name: idx_vendedor_premiacoes_vendedor_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_vendedor_premiacoes_vendedor_id ON public.vendedor_premiacoes USING btree (vendedor_id);


--
-- Name: ux_cliente_planos_atual; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX ux_cliente_planos_atual ON public.cliente_planos USING btree (cliente_id) WHERE (atual = true);


--
-- Name: ux_planos_s4e_plano_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX ux_planos_s4e_plano_id ON public.planos USING btree (s4e_plano_id) WHERE (s4e_plano_id IS NOT NULL);


--
-- Name: auditoria_eventos auditoria_eventos_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auditoria_eventos
    ADD CONSTRAINT auditoria_eventos_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: cliente_pagamentos cliente_pagamentos_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_pagamentos
    ADD CONSTRAINT cliente_pagamentos_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: cliente_planos cliente_planos_adesionista_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_planos
    ADD CONSTRAINT cliente_planos_adesionista_usuario_id_fkey FOREIGN KEY (adesionista_usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: cliente_planos cliente_planos_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_planos
    ADD CONSTRAINT cliente_planos_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: cliente_planos cliente_planos_plano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_planos
    ADD CONSTRAINT cliente_planos_plano_id_fkey FOREIGN KEY (plano_id) REFERENCES public.planos(id) ON DELETE RESTRICT;


--
-- Name: cliente_reajustes_aplicados cliente_reajustes_aplicados_aplicado_por_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_reajustes_aplicados
    ADD CONSTRAINT cliente_reajustes_aplicados_aplicado_por_usuario_id_fkey FOREIGN KEY (aplicado_por_usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: cliente_reajustes_aplicados cliente_reajustes_aplicados_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_reajustes_aplicados
    ADD CONSTRAINT cliente_reajustes_aplicados_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: cliente_reajustes_aplicados cliente_reajustes_aplicados_indice_reajuste_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_reajustes_aplicados
    ADD CONSTRAINT cliente_reajustes_aplicados_indice_reajuste_id_fkey FOREIGN KEY (indice_reajuste_id) REFERENCES public.indices_reajuste(id) ON DELETE SET NULL;


--
-- Name: cliente_tratamentos cliente_tratamentos_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_tratamentos
    ADD CONSTRAINT cliente_tratamentos_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: cliente_tratamentos cliente_tratamentos_dependente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_tratamentos
    ADD CONSTRAINT cliente_tratamentos_dependente_id_fkey FOREIGN KEY (dependente_id) REFERENCES public.dependentes(id) ON DELETE SET NULL;


--
-- Name: cliente_vendedor_historico cliente_vendedor_historico_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_vendedor_historico
    ADD CONSTRAINT cliente_vendedor_historico_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: cliente_vendedor_historico cliente_vendedor_historico_vendedor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente_vendedor_historico
    ADD CONSTRAINT cliente_vendedor_historico_vendedor_id_fkey FOREIGN KEY (vendedor_id) REFERENCES public.vendedores(id) ON DELETE RESTRICT;


--
-- Name: clientes_contatos clientes_contatos_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes_contatos
    ADD CONSTRAINT clientes_contatos_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: clientes_contatos clientes_contatos_tipo_contato_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes_contatos
    ADD CONSTRAINT clientes_contatos_tipo_contato_id_fkey FOREIGN KEY (tipo_contato_id) REFERENCES public.tipos_contato(id) ON DELETE RESTRICT;


--
-- Name: clientes clientes_empresa_convenio_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_empresa_convenio_id_fkey FOREIGN KEY (empresa_convenio_id) REFERENCES public.empresas_convenio(id) ON DELETE SET NULL;


--
-- Name: clientes_enderecos clientes_enderecos_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes_enderecos
    ADD CONSTRAINT clientes_enderecos_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: clientes clientes_forma_pagamento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_forma_pagamento_id_fkey FOREIGN KEY (forma_pagamento_id) REFERENCES public.formas_pagamento(id) ON DELETE SET NULL;


--
-- Name: clientes clientes_reparticao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_reparticao_id_fkey FOREIGN KEY (reparticao_id) REFERENCES public.reparticoes(id) ON DELETE SET NULL;


--
-- Name: clientes clientes_vendedor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clientes
    ADD CONSTRAINT clientes_vendedor_id_fkey FOREIGN KEY (vendedor_id) REFERENCES public.vendedores(id) ON DELETE SET NULL;


--
-- Name: dependentes dependentes_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dependentes
    ADD CONSTRAINT dependentes_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: dependentes dependentes_plano_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dependentes
    ADD CONSTRAINT dependentes_plano_id_fkey FOREIGN KEY (plano_id) REFERENCES public.planos(id) ON DELETE SET NULL;


--
-- Name: empresas_convenio empresas_convenio_reparticao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empresas_convenio
    ADD CONSTRAINT empresas_convenio_reparticao_id_fkey FOREIGN KEY (reparticao_id) REFERENCES public.reparticoes(id) ON DELETE SET NULL;


--
-- Name: menu_permissoes menu_permissoes_menu_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menu_permissoes
    ADD CONSTRAINT menu_permissoes_menu_id_fkey FOREIGN KEY (menu_id) REFERENCES public.menus(id) ON DELETE CASCADE;


--
-- Name: menu_permissoes menu_permissoes_permissao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menu_permissoes
    ADD CONSTRAINT menu_permissoes_permissao_id_fkey FOREIGN KEY (permissao_id) REFERENCES public.permissoes(id) ON DELETE CASCADE;


--
-- Name: menus menus_parent_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.menus
    ADD CONSTRAINT menus_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.menus(id) ON DELETE CASCADE;


--
-- Name: perfil_permissoes perfil_permissoes_perfil_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.perfil_permissoes
    ADD CONSTRAINT perfil_permissoes_perfil_id_fkey FOREIGN KEY (perfil_id) REFERENCES public.perfis(id) ON DELETE CASCADE;


--
-- Name: perfil_permissoes perfil_permissoes_permissao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.perfil_permissoes
    ADD CONSTRAINT perfil_permissoes_permissao_id_fkey FOREIGN KEY (permissao_id) REFERENCES public.permissoes(id) ON DELETE CASCADE;


--
-- Name: propostas_migracao_aprovacoes propostas_migracao_aprovacoes_proposta_migracao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao_aprovacoes
    ADD CONSTRAINT propostas_migracao_aprovacoes_proposta_migracao_id_fkey FOREIGN KEY (proposta_migracao_id) REFERENCES public.propostas_migracao(id) ON DELETE CASCADE;


--
-- Name: propostas_migracao_aprovacoes propostas_migracao_aprovacoes_usuario_acao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao_aprovacoes
    ADD CONSTRAINT propostas_migracao_aprovacoes_usuario_acao_id_fkey FOREIGN KEY (usuario_acao_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: propostas_migracao_aprovacoes propostas_migracao_aprovacoes_usuario_responsavel_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao_aprovacoes
    ADD CONSTRAINT propostas_migracao_aprovacoes_usuario_responsavel_id_fkey FOREIGN KEY (usuario_responsavel_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: propostas_migracao propostas_migracao_aprovado_por_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao
    ADD CONSTRAINT propostas_migracao_aprovado_por_usuario_id_fkey FOREIGN KEY (aprovado_por_usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: propostas_migracao propostas_migracao_simulacao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao
    ADD CONSTRAINT propostas_migracao_simulacao_id_fkey FOREIGN KEY (simulacao_id) REFERENCES public.simulacoes_migracao(id) ON DELETE CASCADE;


--
-- Name: propostas_migracao propostas_migracao_usuario_responsavel_validacao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.propostas_migracao
    ADD CONSTRAINT propostas_migracao_usuario_responsavel_validacao_id_fkey FOREIGN KEY (usuario_responsavel_validacao_id) REFERENCES public.usuarios(id);


--
-- Name: refresh_tokens refresh_tokens_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: regras_migracao regras_migracao_plano_destino_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.regras_migracao
    ADD CONSTRAINT regras_migracao_plano_destino_id_fkey FOREIGN KEY (plano_destino_id) REFERENCES public.planos(id) ON DELETE SET NULL;


--
-- Name: regras_migracao regras_migracao_plano_origem_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.regras_migracao
    ADD CONSTRAINT regras_migracao_plano_origem_id_fkey FOREIGN KEY (plano_origem_id) REFERENCES public.planos(id) ON DELETE SET NULL;


--
-- Name: s4e_associados_cache s4e_associados_cache_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_associados_cache
    ADD CONSTRAINT s4e_associados_cache_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE SET NULL;


--
-- Name: s4e_dependentes_cache s4e_dependentes_cache_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_dependentes_cache
    ADD CONSTRAINT s4e_dependentes_cache_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE SET NULL;


--
-- Name: s4e_dependentes_cache s4e_dependentes_cache_dependente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_dependentes_cache
    ADD CONSTRAINT s4e_dependentes_cache_dependente_id_fkey FOREIGN KEY (dependente_id) REFERENCES public.dependentes(id) ON DELETE SET NULL;


--
-- Name: s4e_mensalidades_cache s4e_mensalidades_cache_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_mensalidades_cache
    ADD CONSTRAINT s4e_mensalidades_cache_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: s4e_sync_execucoes s4e_sync_execucoes_proposta_migracao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_sync_execucoes
    ADD CONSTRAINT s4e_sync_execucoes_proposta_migracao_id_fkey FOREIGN KEY (proposta_migracao_id) REFERENCES public.propostas_migracao(id) ON DELETE SET NULL;


--
-- Name: s4e_sync_execucoes s4e_sync_execucoes_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.s4e_sync_execucoes
    ADD CONSTRAINT s4e_sync_execucoes_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: simulacoes_migracao simulacoes_migracao_aprovado_por_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao
    ADD CONSTRAINT simulacoes_migracao_aprovado_por_usuario_id_fkey FOREIGN KEY (aprovado_por_usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: simulacoes_migracao simulacoes_migracao_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao
    ADD CONSTRAINT simulacoes_migracao_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE CASCADE;


--
-- Name: simulacoes_migracao simulacoes_migracao_criado_por_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao
    ADD CONSTRAINT simulacoes_migracao_criado_por_usuario_id_fkey FOREIGN KEY (criado_por_usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: simulacoes_migracao_itens simulacoes_migracao_itens_simulacao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao_itens
    ADD CONSTRAINT simulacoes_migracao_itens_simulacao_id_fkey FOREIGN KEY (simulacao_id) REFERENCES public.simulacoes_migracao(id) ON DELETE CASCADE;


--
-- Name: simulacoes_migracao simulacoes_migracao_plano_atual_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao
    ADD CONSTRAINT simulacoes_migracao_plano_atual_id_fkey FOREIGN KEY (plano_atual_id) REFERENCES public.planos(id) ON DELETE SET NULL;


--
-- Name: simulacoes_migracao simulacoes_migracao_plano_sugerido_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao
    ADD CONSTRAINT simulacoes_migracao_plano_sugerido_id_fkey FOREIGN KEY (plano_sugerido_id) REFERENCES public.planos(id) ON DELETE SET NULL;


--
-- Name: simulacoes_migracao simulacoes_migracao_regra_migracao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.simulacoes_migracao
    ADD CONSTRAINT simulacoes_migracao_regra_migracao_id_fkey FOREIGN KEY (regra_migracao_id) REFERENCES public.regras_migracao(id) ON DELETE SET NULL;


--
-- Name: usuario_metas_operacionais usuario_metas_operacionais_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_metas_operacionais
    ADD CONSTRAINT usuario_metas_operacionais_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: usuario_permissoes usuario_permissoes_permissao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_permissoes
    ADD CONSTRAINT usuario_permissoes_permissao_id_fkey FOREIGN KEY (permissao_id) REFERENCES public.permissoes(id) ON DELETE CASCADE;


--
-- Name: usuario_permissoes usuario_permissoes_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_permissoes
    ADD CONSTRAINT usuario_permissoes_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: usuario_preferencias usuario_preferencias_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuario_preferencias
    ADD CONSTRAINT usuario_preferencias_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: usuarios_perfis usuarios_perfis_perfil_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios_perfis
    ADD CONSTRAINT usuarios_perfis_perfil_id_fkey FOREIGN KEY (perfil_id) REFERENCES public.perfis(id) ON DELETE CASCADE;


--
-- Name: usuarios_perfis usuarios_perfis_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios_perfis
    ADD CONSTRAINT usuarios_perfis_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: usuarios_reset_senha usuarios_reset_senha_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios_reset_senha
    ADD CONSTRAINT usuarios_reset_senha_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: usuarios usuarios_supervisor_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_supervisor_usuario_id_fkey FOREIGN KEY (supervisor_usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- Name: vendedor_comissoes vendedor_comissoes_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_comissoes
    ADD CONSTRAINT vendedor_comissoes_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.clientes(id) ON DELETE SET NULL;


--
-- Name: vendedor_comissoes vendedor_comissoes_proposta_migracao_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_comissoes
    ADD CONSTRAINT vendedor_comissoes_proposta_migracao_id_fkey FOREIGN KEY (proposta_migracao_id) REFERENCES public.propostas_migracao(id) ON DELETE SET NULL;


--
-- Name: vendedor_comissoes vendedor_comissoes_vendedor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_comissoes
    ADD CONSTRAINT vendedor_comissoes_vendedor_id_fkey FOREIGN KEY (vendedor_id) REFERENCES public.vendedores(id) ON DELETE CASCADE;


--
-- Name: vendedor_premiacoes vendedor_premiacoes_vendedor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedor_premiacoes
    ADD CONSTRAINT vendedor_premiacoes_vendedor_id_fkey FOREIGN KEY (vendedor_id) REFERENCES public.vendedores(id) ON DELETE CASCADE;


--
-- Name: vendedores vendedores_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.vendedores
    ADD CONSTRAINT vendedores_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- PostgreSQL database dump complete
--

\unrestrict HlUQhRQUu3OximgzgUngSsdFYk0refAo1KjfFWcldP6MdfbH2gpbTau7fsxLmgj

