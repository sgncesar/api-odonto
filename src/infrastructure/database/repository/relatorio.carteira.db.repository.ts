import { Pool } from "pg";
import {
  RelatorioAgrupadoItemDTO,
  RelatorioCarteiraClienteDTO,
  RelatorioCarteiraContatoDTO,
  RelatorioCarteiraFiltroDTO,
  RelatorioCarteiraResumoDTO,
  RelatorioCarteiraResumoOperacionalDTO
} from "../../../application/dtos/relatorio.carteira.dto";

function mapAgrupado(rows: Array<Record<string, unknown>>): RelatorioAgrupadoItemDTO[] {
  return rows.map((row) => ({
    chave: String(row.chave ?? ""),
    label: String(row.label ?? ""),
    total: Number(row.total ?? 0),
    valorMensalidade: Number(row.valor_mensalidade ?? 0)
  }));
}

export default class RelatorioCarteiraDbRepository {
  constructor(private readonly pool: Pool) {}

  private buildFilters(filters: RelatorioCarteiraFiltroDTO, alias = "c") {
    const clauses: string[] = [];
    const values: Array<string | number | boolean | string[]> = [];

    if (filters.q) {
      values.push(`%${filters.q.trim()}%`);
      const param = `$${values.length}`;
      clauses.push(`(
        ${alias}.nome ILIKE ${param}
        OR COALESCE(${alias}.cpf, '') ILIKE ${param}
        OR COALESCE(${alias}.numero_carteira, '') ILIKE ${param}
      )`);
    }

    if (filters.vendedorId) {
      values.push(filters.vendedorId);
      clauses.push(`${alias}.vendedor_id = $${values.length}`);
    }

    if (filters.empresaConvenioId) {
      values.push(filters.empresaConvenioId);
      clauses.push(`${alias}.empresa_convenio_id = $${values.length}`);
    }

    if (filters.reparticaoId) {
      values.push(filters.reparticaoId);
      clauses.push(`${alias}.reparticao_id = $${values.length}`);
    }

    if (filters.formaPagamentoId) {
      values.push(filters.formaPagamentoId);
      clauses.push(`${alias}.forma_pagamento_id = $${values.length}`);
    }

    if (filters.situacao) {
      values.push(filters.situacao.trim().toUpperCase());
      clauses.push(`UPPER(COALESCE(${alias}.situacao, '')) = $${values.length}`);
    }

    if (filters.ativo !== undefined) {
      values.push(filters.ativo);
      clauses.push(`${alias}.ativo = $${values.length}`);
    }

    if (filters.semVendedor === true) {
      clauses.push(`${alias}.vendedor_id IS NULL`);
    }

    return {
      where: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "",
      values
    };
  }

  async resumo(): Promise<RelatorioCarteiraResumoDTO> {
    const [totais, porStatus, porFormaPagamento, porVendedor, porEmpresa] = await Promise.all([
      this.pool.query(`
        SELECT
          COUNT(*)::int AS total_clientes,
          COUNT(*) FILTER (WHERE ativo = TRUE)::int AS total_ativos,
          COUNT(*) FILTER (WHERE vendedor_id IS NULL)::int AS total_sem_vendedor,
          COALESCE(SUM(mensalidade_atual), 0)::numeric(12,2) AS total_mensalidade
        FROM public.clientes
      `),
      this.pool.query(`
        SELECT
          c.situacao AS chave,
          c.situacao AS label,
          COUNT(*)::int AS total,
          COALESCE(SUM(c.mensalidade_atual), 0)::numeric(12,2) AS valor_mensalidade
        FROM public.clientes c
        GROUP BY c.situacao
        ORDER BY total DESC, c.situacao
      `),
      this.pool.query(`
        SELECT
          COALESCE(fp.codigo, 'SEM_FORMA') AS chave,
          COALESCE(fp.descricao, 'Sem forma de pagamento') AS label,
          COUNT(*)::int AS total,
          COALESCE(SUM(c.mensalidade_atual), 0)::numeric(12,2) AS valor_mensalidade
        FROM public.clientes c
        LEFT JOIN public.formas_pagamento fp ON fp.id = c.forma_pagamento_id
        GROUP BY COALESCE(fp.codigo, 'SEM_FORMA'), COALESCE(fp.descricao, 'Sem forma de pagamento')
        ORDER BY total DESC, label
      `),
      this.pool.query(`
        SELECT
          COALESCE(v.codigo_externo, CONCAT('VENDEDOR_', COALESCE(v.id::text, 'SEM'))) AS chave,
          COALESCE(v.nome, 'Sem vendedor') AS label,
          COUNT(*)::int AS total,
          COALESCE(SUM(c.mensalidade_atual), 0)::numeric(12,2) AS valor_mensalidade
        FROM public.clientes c
        LEFT JOIN public.vendedores v ON v.id = c.vendedor_id
        GROUP BY COALESCE(v.codigo_externo, CONCAT('VENDEDOR_', COALESCE(v.id::text, 'SEM'))), COALESCE(v.nome, 'Sem vendedor')
        ORDER BY total DESC, label
      `),
      this.pool.query(`
        SELECT
          COALESCE(ec.codigo_externo, CONCAT('EMPRESA_', COALESCE(ec.id::text, 'SEM'))) AS chave,
          COALESCE(ec.nome_fantasia, 'Sem empresa') AS label,
          COUNT(*)::int AS total,
          COALESCE(SUM(c.mensalidade_atual), 0)::numeric(12,2) AS valor_mensalidade
        FROM public.clientes c
        LEFT JOIN public.empresas_convenio ec ON ec.id = c.empresa_convenio_id
        GROUP BY COALESCE(ec.codigo_externo, CONCAT('EMPRESA_', COALESCE(ec.id::text, 'SEM'))), COALESCE(ec.nome_fantasia, 'Sem empresa')
        ORDER BY total DESC, label
      `)
    ]);

    const item = totais.rows[0] ?? {};

    return {
      totalClientes: Number(item.total_clientes ?? 0),
      totalAtivos: Number(item.total_ativos ?? 0),
      totalSemVendedor: Number(item.total_sem_vendedor ?? 0),
      totalMensalidade: Number(item.total_mensalidade ?? 0),
      porStatus: mapAgrupado(porStatus.rows),
      porFormaPagamento: mapAgrupado(porFormaPagamento.rows),
      porVendedor: mapAgrupado(porVendedor.rows),
      porEmpresa: mapAgrupado(porEmpresa.rows)
    };
  }

  async listarClientes(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraClienteDTO[]> {
    const { where, values } = this.buildFilters(filters);
    const result = await this.pool.query(
      `
        SELECT
          c.id,
          c.nome,
          c.cpf,
          c.numero_carteira,
          COALESCE(c.situacao, 'ATIVO') AS situacao,
          c.ativo,
          COALESCE(c.mensalidade_atual, 0)::numeric(12,2) AS mensalidade_atual,
          c.data_adesao,
          ec.nome_fantasia AS empresa_convenio_nome,
          r.nome AS reparticao_nome,
          v.nome AS vendedor_nome,
          fp.descricao AS forma_pagamento_descricao,
          COALESCE(pg.total_pago, 0)::numeric(12,2) AS total_pago,
          COALESCE(tr.total_usufruido, 0)::numeric(12,2) AS total_usufruido,
          (COALESCE(pg.total_pago, 0) - COALESCE(tr.total_usufruido, 0))::numeric(12,2) AS saldo_carteira,
          pg.ultimo_pagamento_em,
          tr.ultimo_tratamento_em
        FROM public.clientes c
        LEFT JOIN public.empresas_convenio ec ON ec.id = c.empresa_convenio_id
        LEFT JOIN public.reparticoes r ON r.id = c.reparticao_id
        LEFT JOIN public.vendedores v ON v.id = c.vendedor_id
        LEFT JOIN public.formas_pagamento fp ON fp.id = c.forma_pagamento_id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_pago), 0) AS total_pago, MAX(data_pagamento) AS ultimo_pagamento_em
          FROM public.cliente_pagamentos
          GROUP BY cliente_id
        ) pg ON pg.cliente_id = c.id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_tabela), 0) AS total_usufruido, MAX(data_atendimento) AS ultimo_tratamento_em
          FROM public.cliente_tratamentos
          GROUP BY cliente_id
        ) tr ON tr.cliente_id = c.id
        ${where}
        ORDER BY c.nome ASC
      `,
      values
    );

    return result.rows.map((row) => ({
      id: Number(row.id),
      nome: String(row.nome ?? ""),
      cpf: row.cpf ? String(row.cpf) : null,
      numeroCarteira: row.numero_carteira ? String(row.numero_carteira) : null,
      situacao: String(row.situacao ?? "ATIVO"),
      ativo: Boolean(row.ativo),
      mensalidadeAtual: Number(row.mensalidade_atual ?? 0),
      dataAdesao: row.data_adesao ? new Date(String(row.data_adesao)).toISOString() : null,
      empresaConvenioNome: row.empresa_convenio_nome ? String(row.empresa_convenio_nome) : null,
      reparticaoNome: row.reparticao_nome ? String(row.reparticao_nome) : null,
      vendedorNome: row.vendedor_nome ? String(row.vendedor_nome) : null,
      formaPagamentoDescricao: row.forma_pagamento_descricao ? String(row.forma_pagamento_descricao) : null,
      totalPago: Number(row.total_pago ?? 0),
      totalUsufruido: Number(row.total_usufruido ?? 0),
      saldoCarteira: Number(row.saldo_carteira ?? 0),
      ultimoPagamentoEm: row.ultimo_pagamento_em ? new Date(String(row.ultimo_pagamento_em)).toISOString() : null,
      ultimoTratamentoEm: row.ultimo_tratamento_em ? new Date(String(row.ultimo_tratamento_em)).toISOString() : null
    }));
  }

  async listarContatos(filters: RelatorioCarteiraFiltroDTO, tipos: string[]): Promise<RelatorioCarteiraContatoDTO[]> {
    const { where, values } = this.buildFilters(filters);
    values.push(tipos);
    const tiposParam = `$${values.length}`;

    const result = await this.pool.query(
      `
        SELECT
          c.id AS cliente_id,
          c.nome,
          c.cpf,
          c.numero_carteira,
          ec.nome_fantasia AS empresa_convenio_nome,
          v.nome AS vendedor_nome,
          tc.codigo AS tipo_contato,
          cc.valor,
          COALESCE(cc.principal, FALSE) AS principal
        FROM public.clientes c
        INNER JOIN public.clientes_contatos cc ON cc.cliente_id = c.id
        INNER JOIN public.tipos_contato tc ON tc.id = cc.tipo_contato_id
        LEFT JOIN public.empresas_convenio ec ON ec.id = c.empresa_convenio_id
        LEFT JOIN public.vendedores v ON v.id = c.vendedor_id
        ${where}
        ${where ? `AND` : `WHERE`} tc.codigo = ANY(${tiposParam})
        ORDER BY c.nome ASC, cc.principal DESC, tc.codigo ASC, cc.valor ASC
      `,
      values
    );

    return result.rows.map((row) => ({
      clienteId: Number(row.cliente_id),
      nome: String(row.nome ?? ""),
      cpf: row.cpf ? String(row.cpf) : null,
      numeroCarteira: row.numero_carteira ? String(row.numero_carteira) : null,
      empresaConvenioNome: row.empresa_convenio_nome ? String(row.empresa_convenio_nome) : null,
      vendedorNome: row.vendedor_nome ? String(row.vendedor_nome) : null,
      tipoContato: String(row.tipo_contato ?? ""),
      valor: String(row.valor ?? ""),
      principal: Boolean(row.principal)
    }));
  }

  async listarResumoPorVendedor(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraResumoOperacionalDTO[]> {
    const { where, values } = this.buildFilters(filters);
    const result = await this.pool.query(
      `
        SELECT
          v.id,
          COALESCE(v.nome, 'Sem vendedor') AS nome,
          COUNT(c.id)::int AS total_clientes,
          COUNT(c.id) FILTER (WHERE c.ativo = TRUE)::int AS total_ativos,
          COUNT(c.id) FILTER (WHERE c.vendedor_id IS NULL)::int AS total_sem_vendedor,
          COALESCE(SUM(c.mensalidade_atual), 0)::numeric(12,2) AS total_mensalidade,
          COALESCE(SUM(pg.total_pago), 0)::numeric(12,2) AS total_pago,
          COALESCE(SUM(tr.total_usufruido), 0)::numeric(12,2) AS total_usufruido,
          COUNT(DISTINCT CASE WHEN pm.status = 'ENVIADA' THEN pm.id END)::int AS total_operacoes_concluidas
        FROM public.clientes c
        LEFT JOIN public.vendedores v ON v.id = c.vendedor_id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_pago), 0) AS total_pago
          FROM public.cliente_pagamentos
          GROUP BY cliente_id
        ) pg ON pg.cliente_id = c.id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_tabela), 0) AS total_usufruido
          FROM public.cliente_tratamentos
          GROUP BY cliente_id
        ) tr ON tr.cliente_id = c.id
        LEFT JOIN public.simulacoes_migracao sm ON sm.cliente_id = c.id
        LEFT JOIN public.propostas_migracao pm ON pm.simulacao_id = sm.id
        ${where}
        GROUP BY v.id, COALESCE(v.nome, 'Sem vendedor')
        ORDER BY total_clientes DESC, nome ASC
      `,
      values
    );

    return result.rows.map((row) => ({
      id: row.id ? Number(row.id) : null,
      nome: String(row.nome ?? ""),
      totalClientes: Number(row.total_clientes ?? 0),
      totalAtivos: Number(row.total_ativos ?? 0),
      totalSemVendedor: Number(row.total_sem_vendedor ?? 0),
      totalMensalidade: Number(row.total_mensalidade ?? 0),
      totalPago: Number(row.total_pago ?? 0),
      totalUsufruido: Number(row.total_usufruido ?? 0),
      totalOperacoesConcluidas: Number(row.total_operacoes_concluidas ?? 0)
    }));
  }

  async listarResumoPorEmpresa(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraResumoOperacionalDTO[]> {
    const { where, values } = this.buildFilters(filters);
    const result = await this.pool.query(
      `
        SELECT
          ec.id,
          COALESCE(ec.nome_fantasia, 'Sem empresa') AS nome,
          COUNT(c.id)::int AS total_clientes,
          COUNT(c.id) FILTER (WHERE c.ativo = TRUE)::int AS total_ativos,
          COUNT(c.id) FILTER (WHERE c.vendedor_id IS NULL)::int AS total_sem_vendedor,
          COALESCE(SUM(c.mensalidade_atual), 0)::numeric(12,2) AS total_mensalidade,
          COALESCE(SUM(pg.total_pago), 0)::numeric(12,2) AS total_pago,
          COALESCE(SUM(tr.total_usufruido), 0)::numeric(12,2) AS total_usufruido,
          COUNT(DISTINCT CASE WHEN pm.status = 'ENVIADA' THEN pm.id END)::int AS total_operacoes_concluidas
        FROM public.clientes c
        LEFT JOIN public.empresas_convenio ec ON ec.id = c.empresa_convenio_id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_pago), 0) AS total_pago
          FROM public.cliente_pagamentos
          GROUP BY cliente_id
        ) pg ON pg.cliente_id = c.id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_tabela), 0) AS total_usufruido
          FROM public.cliente_tratamentos
          GROUP BY cliente_id
        ) tr ON tr.cliente_id = c.id
        LEFT JOIN public.simulacoes_migracao sm ON sm.cliente_id = c.id
        LEFT JOIN public.propostas_migracao pm ON pm.simulacao_id = sm.id
        ${where}
        GROUP BY ec.id, COALESCE(ec.nome_fantasia, 'Sem empresa')
        ORDER BY total_clientes DESC, nome ASC
      `,
      values
    );

    return result.rows.map((row) => ({
      id: row.id ? Number(row.id) : null,
      nome: String(row.nome ?? ""),
      totalClientes: Number(row.total_clientes ?? 0),
      totalAtivos: Number(row.total_ativos ?? 0),
      totalSemVendedor: Number(row.total_sem_vendedor ?? 0),
      totalMensalidade: Number(row.total_mensalidade ?? 0),
      totalPago: Number(row.total_pago ?? 0),
      totalUsufruido: Number(row.total_usufruido ?? 0),
      totalOperacoesConcluidas: Number(row.total_operacoes_concluidas ?? 0)
    }));
  }

  async listarOperacoesConcluidasPorVendedor(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraResumoOperacionalDTO[]> {
    const { where, values } = this.buildFilters(filters);
    const result = await this.pool.query(
      `
        SELECT
          v.id,
          COALESCE(v.nome, 'Sem vendedor') AS nome,
          COUNT(DISTINCT c.id)::int AS total_clientes,
          COUNT(DISTINCT c.id) FILTER (WHERE c.ativo = TRUE)::int AS total_ativos,
          COUNT(DISTINCT c.id) FILTER (WHERE c.vendedor_id IS NULL)::int AS total_sem_vendedor,
          COALESCE(SUM(DISTINCT c.mensalidade_atual), 0)::numeric(12,2) AS total_mensalidade,
          COALESCE(SUM(DISTINCT pg.total_pago), 0)::numeric(12,2) AS total_pago,
          COALESCE(SUM(DISTINCT tr.total_usufruido), 0)::numeric(12,2) AS total_usufruido,
          COUNT(DISTINCT pm.id)::int AS total_operacoes_concluidas
        FROM public.propostas_migracao pm
        INNER JOIN public.simulacoes_migracao sm ON sm.id = pm.simulacao_id
        INNER JOIN public.clientes c ON c.id = sm.cliente_id
        LEFT JOIN public.vendedores v ON v.id = c.vendedor_id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_pago), 0) AS total_pago
          FROM public.cliente_pagamentos
          GROUP BY cliente_id
        ) pg ON pg.cliente_id = c.id
        LEFT JOIN (
          SELECT cliente_id, COALESCE(SUM(valor_tabela), 0) AS total_usufruido
          FROM public.cliente_tratamentos
          GROUP BY cliente_id
        ) tr ON tr.cliente_id = c.id
        ${where}
        ${where ? `AND` : `WHERE`} pm.status = 'ENVIADA'
        GROUP BY v.id, COALESCE(v.nome, 'Sem vendedor')
        ORDER BY total_operacoes_concluidas DESC, nome ASC
      `,
      values
    );

    return result.rows.map((row) => ({
      id: row.id ? Number(row.id) : null,
      nome: String(row.nome ?? ""),
      totalClientes: Number(row.total_clientes ?? 0),
      totalAtivos: Number(row.total_ativos ?? 0),
      totalSemVendedor: Number(row.total_sem_vendedor ?? 0),
      totalMensalidade: Number(row.total_mensalidade ?? 0),
      totalPago: Number(row.total_pago ?? 0),
      totalUsufruido: Number(row.total_usufruido ?? 0),
      totalOperacoesConcluidas: Number(row.total_operacoes_concluidas ?? 0)
    }));
  }
}
