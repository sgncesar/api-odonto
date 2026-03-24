import { Pool } from "pg";
import ClienteCarteiraRepository, {
  ClienteContatoRecord,
  ClienteEnderecoPrincipalRecord,
  ClienteHistoricoCarteiraRecord,
  ClientePagamentoInput,
  ClientePagamentoRecord,
  ClientePlanoAtualRecord,
  ClienteResumoCarteiraRecord,
  ClienteTratamentoInput,
  ClienteTratamentoRecord
} from "../../../domain/repository/cliente.carteira.repository";

export default class ClienteCarteiraDbRepository implements ClienteCarteiraRepository {
  constructor(private readonly pool: Pool) {}

  async getPlanoAtual(clienteId: number): Promise<ClientePlanoAtualRecord | null> {
    const { rows } = await this.pool.query(
      `
      SELECT
        cp.cliente_id,
        cp.plano_id,
        p.nome AS nome_plano,
        cp.origem,
        cp.status,
        cp.data_inicio,
        cp.data_fim,
        cp.valor_mensal,
        cp.adesionista_usuario_id,
        cp.adesionista_nome
      FROM public.cliente_planos cp
      INNER JOIN public.planos p ON p.id = cp.plano_id
      WHERE cp.cliente_id = $1
        AND cp.atual = TRUE
      ORDER BY cp.data_inicio DESC NULLS LAST, cp.id DESC
      LIMIT 1
      `,
      [clienteId]
    );

    return rows[0] ?? null;
  }

  async getResumo(clienteId: number): Promise<ClienteResumoCarteiraRecord> {
    const { rows } = await this.pool.query(
      `
      WITH base AS (
        SELECT
          c.id AS cliente_id,
          DATE_TRUNC(
            'month',
            COALESCE(cp.data_inicio, c.data_adesao, c.created_at::date, CURRENT_DATE)
          )::date AS inicio_cobranca,
          (
            COALESCE(cp.valor_mensal, c.mensalidade_atual, 0)
            + COALESCE(dep.total_dependentes, 0)
          )::numeric(12,2) AS valor_mensal_familiar
        FROM public.clientes c
        LEFT JOIN LATERAL (
          SELECT
            data_inicio,
            valor_mensal
          FROM public.cliente_planos
          WHERE cliente_id = c.id
            AND atual = TRUE
          ORDER BY data_inicio DESC NULLS LAST, id DESC
          LIMIT 1
        ) cp ON TRUE
        LEFT JOIN LATERAL (
          SELECT
            SUM(valor_plano)::numeric(12,2) AS total_dependentes
          FROM public.dependentes
          WHERE cliente_id = c.id
            AND ativo = TRUE
            AND situacao <> 'CANCELADO'
        ) dep ON TRUE
        WHERE c.id = $1
      ),
      pagamentos_calculados AS (
        SELECT
          base.cliente_id,
          CASE
            WHEN base.valor_mensal_familiar > 0
             AND base.inicio_cobranca <= DATE_TRUNC('month', CURRENT_DATE)::date
            THEN (
              (
                DATE_PART(
                  'year',
                  AGE(DATE_TRUNC('month', CURRENT_DATE)::date, base.inicio_cobranca)
                )::int * 12
              )
              + DATE_PART(
                'month',
                AGE(DATE_TRUNC('month', CURRENT_DATE)::date, base.inicio_cobranca)
              )::int
              + 1
            )
            ELSE 0
          END AS quantidade_pagamentos,
          CASE
            WHEN base.valor_mensal_familiar > 0
             AND base.inicio_cobranca <= DATE_TRUNC('month', CURRENT_DATE)::date
            THEN ROUND(
              (
                (
                  DATE_PART(
                    'year',
                    AGE(DATE_TRUNC('month', CURRENT_DATE)::date, base.inicio_cobranca)
                  )::int * 12
                )
                + DATE_PART(
                  'month',
                  AGE(DATE_TRUNC('month', CURRENT_DATE)::date, base.inicio_cobranca)
                )::int
                + 1
              ) * base.valor_mensal_familiar,
              2
            )::numeric(12,2)
            ELSE 0::numeric(12,2)
          END AS total_pago,
          CASE
            WHEN base.valor_mensal_familiar > 0
             AND base.inicio_cobranca <= DATE_TRUNC('month', CURRENT_DATE)::date
            THEN CURRENT_DATE
            ELSE NULL
          END AS ultimo_pagamento_em
        FROM base
      ),
      tratamentos AS (
        SELECT
          cliente_id,
          SUM(valor_tabela)::numeric(12,2) AS total_tratamentos,
          COUNT(*)::int AS quantidade_tratamentos,
          MAX(data_atendimento) AS ultimo_tratamento_em
        FROM public.cliente_tratamentos
        WHERE cliente_id = $1
        GROUP BY cliente_id
      )
      SELECT
        COALESCE(pg.total_pago, 0) AS total_pago,
        COALESCE(tr.total_tratamentos, 0) AS total_tratamentos,
        COALESCE(pg.quantidade_pagamentos, 0) AS quantidade_pagamentos,
        COALESCE(tr.quantidade_tratamentos, 0) AS quantidade_tratamentos,
        pg.ultimo_pagamento_em,
        tr.ultimo_tratamento_em
      FROM base
      LEFT JOIN pagamentos_calculados pg ON pg.cliente_id = base.cliente_id
      LEFT JOIN tratamentos tr ON tr.cliente_id = base.cliente_id
      `,
      [clienteId]
    );

    return rows[0] ?? {
      total_pago: 0,
      total_tratamentos: 0,
      quantidade_pagamentos: 0,
      quantidade_tratamentos: 0,
      ultimo_pagamento_em: null,
      ultimo_tratamento_em: null
    };
  }

  async listarHistorico(clienteId: number): Promise<ClienteHistoricoCarteiraRecord[]> {
    const { rows } = await this.pool.query(
      `
      WITH base AS (
        SELECT
          c.id AS cliente_id,
          DATE_TRUNC(
            'month',
            COALESCE(cp.data_inicio, c.data_adesao, c.created_at::date, CURRENT_DATE)
          )::date AS inicio_cobranca,
          (
            COALESCE(cp.valor_mensal, c.mensalidade_atual, 0)
            + COALESCE(dep.total_dependentes, 0)
          )::numeric(12,2) AS valor_mensal_familiar
        FROM public.clientes c
        LEFT JOIN LATERAL (
          SELECT
            data_inicio,
            valor_mensal
          FROM public.cliente_planos
          WHERE cliente_id = c.id
            AND atual = TRUE
          ORDER BY data_inicio DESC NULLS LAST, id DESC
          LIMIT 1
        ) cp ON TRUE
        LEFT JOIN LATERAL (
          SELECT
            SUM(valor_plano)::numeric(12,2) AS total_dependentes
          FROM public.dependentes
          WHERE cliente_id = c.id
            AND ativo = TRUE
            AND situacao <> 'CANCELADO'
        ) dep ON TRUE
        WHERE c.id = $1
      ),
      pagamentos AS (
        SELECT
          EXTRACT(YEAR FROM serie.competencia)::int AS ano,
          SUM(serie.valor_mensal_familiar)::numeric(12,2) AS total_pago
        FROM (
          SELECT
            GENERATE_SERIES(
              base.inicio_cobranca,
              DATE_TRUNC('month', CURRENT_DATE)::date,
              INTERVAL '1 month'
            )::date AS competencia,
            base.valor_mensal_familiar
          FROM base
          WHERE base.valor_mensal_familiar > 0
            AND base.inicio_cobranca <= DATE_TRUNC('month', CURRENT_DATE)::date
        ) serie
        GROUP BY EXTRACT(YEAR FROM serie.competencia)
      ),
      tratamentos AS (
        SELECT
          EXTRACT(YEAR FROM data_atendimento)::int AS ano,
          SUM(valor_tabela)::numeric(12,2) AS total_tratamentos
        FROM public.cliente_tratamentos
        WHERE cliente_id = $1
        GROUP BY EXTRACT(YEAR FROM data_atendimento)
      ),
      anos AS (
        SELECT ano FROM pagamentos
        UNION
        SELECT ano FROM tratamentos
      )
      SELECT
        anos.ano::text AS referencia,
        COALESCE(pagamentos.total_pago, 0) AS total_pago,
        COALESCE(tratamentos.total_tratamentos, 0) AS total_tratamentos
      FROM anos
      LEFT JOIN pagamentos ON pagamentos.ano = anos.ano
      LEFT JOIN tratamentos ON tratamentos.ano = anos.ano
      ORDER BY anos.ano
      `,
      [clienteId]
    );

    return rows;
  }

  async listarPagamentos(clienteId: number, limit = 12): Promise<ClientePagamentoRecord[]> {
    const { rows } = await this.pool.query(
      `
      SELECT
        id,
        competencia,
        data_pagamento,
        valor_cobrado,
        valor_pago,
        status,
        origem,
        referencia_externa,
        observacao
      FROM public.cliente_pagamentos
      WHERE cliente_id = $1
      ORDER BY COALESCE(data_pagamento, competencia) DESC NULLS LAST, id DESC
      LIMIT $2
      `,
      [clienteId, limit]
    );

    return rows;
  }

  async listarTratamentos(clienteId: number, limit = 12): Promise<ClienteTratamentoRecord[]> {
    const { rows } = await this.pool.query(
      `
      SELECT
        ct.id,
        ct.dependente_id,
        d.nome AS dependente_nome,
        ct.data_atendimento,
        ct.descricao,
        ct.categoria,
        ct.valor_tabela,
        ct.valor_coberto,
        ct.valor_coparticipacao,
        ct.origem
      FROM public.cliente_tratamentos ct
      LEFT JOIN public.dependentes d ON d.id = ct.dependente_id
      WHERE ct.cliente_id = $1
      ORDER BY ct.data_atendimento DESC, ct.id DESC
      LIMIT $2
      `,
      [clienteId, limit]
    );

    return rows;
  }

  async getEnderecoPrincipal(clienteId: number): Promise<ClienteEnderecoPrincipalRecord | null> {
    const { rows } = await this.pool.query(
      `
      SELECT
        cep,
        logradouro,
        numero,
        complemento,
        bairro,
        municipio,
        uf
      FROM public.clientes_enderecos
      WHERE cliente_id = $1
      ORDER BY principal DESC, id DESC
      LIMIT 1
      `,
      [clienteId]
    );

    return rows[0] ?? null;
  }

  async listarContatos(clienteId: number): Promise<ClienteContatoRecord[]> {
    const { rows } = await this.pool.query(
      `
      SELECT
        cc.tipo_contato_id,
        tc.codigo AS tipo_codigo,
        cc.valor,
        cc.principal
      FROM public.clientes_contatos cc
      INNER JOIN public.tipos_contato tc ON tc.id = cc.tipo_contato_id
      WHERE cc.cliente_id = $1
      ORDER BY cc.principal DESC, cc.id DESC
      `,
      [clienteId]
    );

    return rows;
  }

  async insertPagamento(input: ClientePagamentoInput): Promise<ClientePagamentoRecord> {
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.cliente_pagamentos (
        cliente_id,
        competencia,
        data_pagamento,
        valor_cobrado,
        valor_pago,
        status,
        origem,
        referencia_externa,
        observacao
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING
        id,
        competencia,
        data_pagamento,
        valor_cobrado,
        valor_pago,
        status,
        origem,
        referencia_externa,
        observacao
      `,
      [
        input.cliente_id,
        input.competencia,
        input.data_pagamento,
        input.valor_cobrado,
        input.valor_pago,
        input.status,
        input.origem,
        input.referencia_externa,
        input.observacao
      ]
    );

    return rows[0];
  }

  async insertTratamento(input: ClienteTratamentoInput): Promise<ClienteTratamentoRecord> {
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.cliente_tratamentos (
        cliente_id,
        dependente_id,
        data_atendimento,
        descricao,
        categoria,
        valor_tabela,
        valor_coberto,
        valor_coparticipacao,
        origem,
        referencia_externa,
        payload
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING
        id,
        dependente_id,
        NULL::varchar AS dependente_nome,
        data_atendimento,
        descricao,
        categoria,
        valor_tabela,
        valor_coberto,
        valor_coparticipacao,
        origem
      `,
      [
        input.cliente_id,
        input.dependente_id,
        input.data_atendimento,
        input.descricao,
        input.categoria,
        input.valor_tabela,
        input.valor_coberto,
        input.valor_coparticipacao,
        input.origem,
        input.referencia_externa ?? null,
        input.payload ?? null
      ]
    );

    return rows[0];
  }

  async hasTratamentoByReferenciaExterna(clienteId: number, referenciaExterna: string): Promise<boolean> {
    const { rows } = await this.pool.query(
      `
      SELECT 1
      FROM public.cliente_tratamentos
      WHERE cliente_id = $1
        AND referencia_externa = $2
      LIMIT 1
      `,
      [clienteId, referenciaExterna]
    );

    return !!rows[0];
  }
}
