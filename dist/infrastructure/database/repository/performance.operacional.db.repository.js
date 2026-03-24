"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const competenciaRange = (competencia) => {
    const base = competencia && /^\d{4}-\d{2}-\d{2}$/.test(competencia)
        ? `${competencia.slice(0, 7)}-01`
        : `${new Date().toISOString().slice(0, 7)}-01`;
    return {
        competencia: base,
        inicio: `${base}T00:00:00.000Z`,
        fim: `${base.slice(0, 7)}-31T23:59:59.999Z`
    };
};
class PerformanceOperacionalDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listarMetas(competencia) {
        const range = competenciaRange(competencia);
        const { rows } = await this.pool.query(`
      SELECT
        m.id,
        m.usuario_id,
        u.nome AS usuario_nome,
        m.competencia,
        m.meta_simulacoes,
        m.meta_validacoes,
        m.meta_aprovacoes,
        m.meta_envios,
        m.meta_receita,
        m.observacao,
        m.ativo
      FROM public.usuario_metas_operacionais m
      INNER JOIN public.usuarios u ON u.id = m.usuario_id
      WHERE m.competencia = $1::date
      ORDER BY u.nome
      `, [range.competencia]);
        return rows.map((row) => ({
            id: Number(row.id),
            usuarioId: Number(row.usuario_id),
            usuarioNome: String(row.usuario_nome || ""),
            competencia: String(row.competencia).slice(0, 10),
            metaSimulacoes: Number(row.meta_simulacoes ?? 0),
            metaValidacoes: Number(row.meta_validacoes ?? 0),
            metaAprovacoes: Number(row.meta_aprovacoes ?? 0),
            metaEnvios: Number(row.meta_envios ?? 0),
            metaReceita: Number(row.meta_receita ?? 0),
            observacao: row.observacao ? String(row.observacao) : null,
            ativo: row.ativo !== false
        }));
    }
    async salvarMeta(input) {
        const { rows } = await this.pool.query(`
      INSERT INTO public.usuario_metas_operacionais (
        usuario_id,
        competencia,
        meta_simulacoes,
        meta_validacoes,
        meta_aprovacoes,
        meta_envios,
        meta_receita,
        observacao,
        ativo,
        created_at,
        updated_at
      )
      VALUES ($1, $2::date, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
      ON CONFLICT (usuario_id, competencia)
      DO UPDATE SET
        meta_simulacoes = EXCLUDED.meta_simulacoes,
        meta_validacoes = EXCLUDED.meta_validacoes,
        meta_aprovacoes = EXCLUDED.meta_aprovacoes,
        meta_envios = EXCLUDED.meta_envios,
        meta_receita = EXCLUDED.meta_receita,
        observacao = EXCLUDED.observacao,
        ativo = EXCLUDED.ativo,
        updated_at = NOW()
      RETURNING id, usuario_id, competencia, meta_simulacoes, meta_validacoes, meta_aprovacoes, meta_envios, meta_receita, observacao, ativo
      `, [
            input.usuarioId,
            input.competencia,
            input.metaSimulacoes ?? 0,
            input.metaValidacoes ?? 0,
            input.metaAprovacoes ?? 0,
            input.metaEnvios ?? 0,
            input.metaReceita ?? 0,
            input.observacao ?? null,
            input.ativo !== false
        ]);
        const usuario = await this.pool.query("SELECT nome FROM public.usuarios WHERE id = $1", [input.usuarioId]);
        return {
            id: Number(rows[0].id),
            usuarioId: Number(rows[0].usuario_id),
            usuarioNome: String(usuario.rows[0]?.nome || ""),
            competencia: String(rows[0].competencia).slice(0, 10),
            metaSimulacoes: Number(rows[0].meta_simulacoes ?? 0),
            metaValidacoes: Number(rows[0].meta_validacoes ?? 0),
            metaAprovacoes: Number(rows[0].meta_aprovacoes ?? 0),
            metaEnvios: Number(rows[0].meta_envios ?? 0),
            metaReceita: Number(rows[0].meta_receita ?? 0),
            observacao: rows[0].observacao ? String(rows[0].observacao) : null,
            ativo: rows[0].ativo !== false
        };
    }
    async listarComissoes(competencia) {
        const range = competenciaRange(competencia);
        const { rows } = await this.pool.query(`
      SELECT c.*, v.nome AS vendedor_nome
      FROM public.vendedor_comissoes c
      INNER JOIN public.vendedores v ON v.id = c.vendedor_id
      WHERE c.competencia = $1::date
      ORDER BY v.nome, c.valor DESC, c.id DESC
      `, [range.competencia]);
        return rows.map((row) => ({
            id: Number(row.id),
            vendedorId: Number(row.vendedor_id),
            vendedorNome: String(row.vendedor_nome || ""),
            competencia: String(row.competencia).slice(0, 10),
            descricao: String(row.descricao || ""),
            baseCalculo: Number(row.base_calculo ?? 0),
            percentual: Number(row.percentual ?? 0),
            valor: Number(row.valor ?? 0),
            status: String(row.status || "PENDENTE"),
            observacao: row.observacao ? String(row.observacao) : null,
            propostaMigracaoId: row.proposta_migracao_id ? Number(row.proposta_migracao_id) : null,
            clienteId: row.cliente_id ? Number(row.cliente_id) : null
        }));
    }
    async salvarComissao(input) {
        const { rows } = await this.pool.query(`
      INSERT INTO public.vendedor_comissoes (
        vendedor_id,
        proposta_migracao_id,
        cliente_id,
        competencia,
        descricao,
        base_calculo,
        percentual,
        valor,
        status,
        observacao,
        created_at,
        updated_at
      )
      VALUES ($1, $2, $3, $4::date, $5, $6, $7, $8, $9, $10, NOW(), NOW())
      RETURNING *
      `, [
            input.vendedorId,
            input.propostaMigracaoId ?? null,
            input.clienteId ?? null,
            input.competencia,
            input.descricao,
            input.baseCalculo ?? 0,
            input.percentual ?? 0,
            input.valor ?? 0,
            input.status ?? "PENDENTE",
            input.observacao ?? null
        ]);
        const vendedor = await this.pool.query("SELECT nome FROM public.vendedores WHERE id = $1", [input.vendedorId]);
        return {
            id: Number(rows[0].id),
            vendedorId: Number(rows[0].vendedor_id),
            vendedorNome: String(vendedor.rows[0]?.nome || ""),
            competencia: String(rows[0].competencia).slice(0, 10),
            descricao: String(rows[0].descricao || ""),
            baseCalculo: Number(rows[0].base_calculo ?? 0),
            percentual: Number(rows[0].percentual ?? 0),
            valor: Number(rows[0].valor ?? 0),
            status: String(rows[0].status || "PENDENTE"),
            observacao: rows[0].observacao ? String(rows[0].observacao) : null,
            propostaMigracaoId: rows[0].proposta_migracao_id ? Number(rows[0].proposta_migracao_id) : null,
            clienteId: rows[0].cliente_id ? Number(rows[0].cliente_id) : null
        };
    }
    async listarPremiacoes(competencia) {
        const range = competenciaRange(competencia);
        const { rows } = await this.pool.query(`
      SELECT p.*, v.nome AS vendedor_nome
      FROM public.vendedor_premiacoes p
      INNER JOIN public.vendedores v ON v.id = p.vendedor_id
      WHERE p.competencia = $1::date
      ORDER BY v.nome, p.valor DESC, p.id DESC
      `, [range.competencia]);
        return rows.map((row) => ({
            id: Number(row.id),
            vendedorId: Number(row.vendedor_id),
            vendedorNome: String(row.vendedor_nome || ""),
            competencia: String(row.competencia).slice(0, 10),
            titulo: String(row.titulo || ""),
            criterio: row.criterio ? String(row.criterio) : null,
            valor: Number(row.valor ?? 0),
            status: String(row.status || "PREVISTA"),
            observacao: row.observacao ? String(row.observacao) : null
        }));
    }
    async salvarPremiacao(input) {
        const { rows } = await this.pool.query(`
      INSERT INTO public.vendedor_premiacoes (
        vendedor_id,
        competencia,
        titulo,
        criterio,
        valor,
        status,
        observacao,
        created_at,
        updated_at
      )
      VALUES ($1, $2::date, $3, $4, $5, $6, $7, NOW(), NOW())
      RETURNING *
      `, [
            input.vendedorId,
            input.competencia,
            input.titulo,
            input.criterio ?? null,
            input.valor ?? 0,
            input.status ?? "PREVISTA",
            input.observacao ?? null
        ]);
        const vendedor = await this.pool.query("SELECT nome FROM public.vendedores WHERE id = $1", [input.vendedorId]);
        return {
            id: Number(rows[0].id),
            vendedorId: Number(rows[0].vendedor_id),
            vendedorNome: String(vendedor.rows[0]?.nome || ""),
            competencia: String(rows[0].competencia).slice(0, 10),
            titulo: String(rows[0].titulo || ""),
            criterio: rows[0].criterio ? String(rows[0].criterio) : null,
            valor: Number(rows[0].valor ?? 0),
            status: String(rows[0].status || "PREVISTA"),
            observacao: rows[0].observacao ? String(rows[0].observacao) : null
        };
    }
    async resumo(competencia) {
        const range = competenciaRange(competencia);
        const produtividadePromise = this.pool.query(`
      WITH simulacoes AS (
        SELECT criado_por_usuario_id AS usuario_id, COUNT(*)::int AS total_simulacoes
        FROM public.simulacoes_migracao
        WHERE criado_por_usuario_id IS NOT NULL
          AND created_at >= $1::timestamptz
          AND created_at <= $2::timestamptz
        GROUP BY criado_por_usuario_id
      ),
      validacoes AS (
        SELECT usuario_responsavel_validacao_id AS usuario_id, COUNT(*)::int AS total_validacoes,
               COALESCE(SUM(sm.valor_mensalidade_sugerida), 0)::numeric(12,2) AS receita
        FROM public.propostas_migracao pm
        INNER JOIN public.simulacoes_migracao sm ON sm.id = pm.simulacao_id
        WHERE usuario_responsavel_validacao_id IS NOT NULL
          AND COALESCE(pm.data_inicio_validacao, pm.updated_at) >= $1::timestamptz
          AND COALESCE(pm.data_inicio_validacao, pm.updated_at) <= $2::timestamptz
        GROUP BY usuario_responsavel_validacao_id
      ),
      aprovacoes AS (
        SELECT aprovado_por_usuario_id AS usuario_id, COUNT(*)::int AS total_aprovacoes
        FROM public.propostas_migracao
        WHERE aprovado_por_usuario_id IS NOT NULL
          AND aprovado_em >= $1::timestamptz
          AND aprovado_em <= $2::timestamptz
        GROUP BY aprovado_por_usuario_id
      ),
      envios AS (
        SELECT COALESCE(usuario_responsavel_validacao_id, aprovado_por_usuario_id) AS usuario_id, COUNT(*)::int AS total_envios
        FROM public.propostas_migracao
        WHERE data_envio IS NOT NULL
          AND data_envio >= $1::timestamptz
          AND data_envio <= $2::timestamptz
        GROUP BY COALESCE(usuario_responsavel_validacao_id, aprovado_por_usuario_id)
      ),
      metas AS (
        SELECT *
        FROM public.usuario_metas_operacionais
        WHERE competencia = $3::date
      )
      SELECT
        u.id AS usuario_id,
        u.nome AS usuario_nome,
        u.operador,
        u.supervisor,
        u.supervisor_usuario_id,
        sup.nome AS supervisor_nome,
        COALESCE(s.total_simulacoes, 0)::int AS simulacoes,
        COALESCE(v.total_validacoes, 0)::int AS validacoes,
        COALESCE(a.total_aprovacoes, 0)::int AS aprovacoes,
        COALESCE(e.total_envios, 0)::int AS envios,
        COALESCE(v.receita, 0)::numeric(12,2) AS receita,
        COALESCE(m.meta_simulacoes, 0)::int AS meta_simulacoes,
        COALESCE(m.meta_validacoes, 0)::int AS meta_validacoes,
        COALESCE(m.meta_aprovacoes, 0)::int AS meta_aprovacoes,
        COALESCE(m.meta_envios, 0)::int AS meta_envios,
        COALESCE(m.meta_receita, 0)::numeric(12,2) AS meta_receita
      FROM public.usuarios u
      LEFT JOIN public.usuarios sup ON sup.id = u.supervisor_usuario_id
      LEFT JOIN simulacoes s ON s.usuario_id = u.id
      LEFT JOIN validacoes v ON v.usuario_id = u.id
      LEFT JOIN aprovacoes a ON a.usuario_id = u.id
      LEFT JOIN envios e ON e.usuario_id = u.id
      LEFT JOIN metas m ON m.usuario_id = u.id
      WHERE u.ativo = TRUE
        AND (u.operador = TRUE OR u.supervisor = TRUE OR u.adesionista = TRUE)
      ORDER BY u.nome
      `, [range.inicio, range.fim, range.competencia]);
        const supervisorPromise = this.pool.query(`
      WITH base AS (
        SELECT
          sup.id AS supervisor_usuario_id,
          sup.nome AS supervisor_nome,
          op.id AS operador_id
        FROM public.usuarios op
        INNER JOIN public.usuarios sup ON sup.id = op.supervisor_usuario_id
        WHERE op.ativo = TRUE
      ),
      simulacoes AS (
        SELECT criado_por_usuario_id AS usuario_id, COUNT(*)::int AS total_simulacoes
        FROM public.simulacoes_migracao
        WHERE criado_por_usuario_id IS NOT NULL
          AND created_at >= $1::timestamptz
          AND created_at <= $2::timestamptz
        GROUP BY criado_por_usuario_id
      ),
      validacoes AS (
        SELECT usuario_responsavel_validacao_id AS usuario_id, COUNT(*)::int AS total_validacoes,
               COALESCE(SUM(sm.valor_mensalidade_sugerida), 0)::numeric(12,2) AS receita
        FROM public.propostas_migracao pm
        INNER JOIN public.simulacoes_migracao sm ON sm.id = pm.simulacao_id
        WHERE usuario_responsavel_validacao_id IS NOT NULL
          AND COALESCE(pm.data_inicio_validacao, pm.updated_at) >= $1::timestamptz
          AND COALESCE(pm.data_inicio_validacao, pm.updated_at) <= $2::timestamptz
        GROUP BY usuario_responsavel_validacao_id
      ),
      aprovacoes AS (
        SELECT aprovado_por_usuario_id AS usuario_id, COUNT(*)::int AS total_aprovacoes
        FROM public.propostas_migracao
        WHERE aprovado_por_usuario_id IS NOT NULL
          AND aprovado_em >= $1::timestamptz
          AND aprovado_em <= $2::timestamptz
        GROUP BY aprovado_por_usuario_id
      ),
      envios AS (
        SELECT COALESCE(usuario_responsavel_validacao_id, aprovado_por_usuario_id) AS usuario_id, COUNT(*)::int AS total_envios
        FROM public.propostas_migracao
        WHERE data_envio IS NOT NULL
          AND data_envio >= $1::timestamptz
          AND data_envio <= $2::timestamptz
        GROUP BY COALESCE(usuario_responsavel_validacao_id, aprovado_por_usuario_id)
      ),
      metas AS (
        SELECT usuario_id, meta_receita
        FROM public.usuario_metas_operacionais
        WHERE competencia = $3::date
      )
      SELECT
        b.supervisor_usuario_id,
        b.supervisor_nome,
        COUNT(DISTINCT b.operador_id)::int AS total_operadores,
        COALESCE(SUM(s.total_simulacoes), 0)::int AS simulacoes,
        COALESCE(SUM(v.total_validacoes), 0)::int AS validacoes,
        COALESCE(SUM(a.total_aprovacoes), 0)::int AS aprovacoes,
        COALESCE(SUM(e.total_envios), 0)::int AS envios,
        COALESCE(SUM(v.receita), 0)::numeric(12,2) AS receita,
        COALESCE(SUM(m.meta_receita), 0)::numeric(12,2) AS meta_receita
      FROM base b
      LEFT JOIN simulacoes s ON s.usuario_id = b.operador_id
      LEFT JOIN validacoes v ON v.usuario_id = b.operador_id
      LEFT JOIN aprovacoes a ON a.usuario_id = b.operador_id
      LEFT JOIN envios e ON e.usuario_id = b.operador_id
      LEFT JOIN metas m ON m.usuario_id = b.operador_id
      GROUP BY b.supervisor_usuario_id, b.supervisor_nome
      ORDER BY b.supervisor_nome
      `, [range.inicio, range.fim, range.competencia]);
        const vendedoresPromise = this.pool.query(`
      WITH base AS (
        SELECT
          v.id AS vendedor_id,
          v.nome AS vendedor_nome,
          COUNT(DISTINCT c.id)::int AS clientes,
          COUNT(DISTINCT pm.id) FILTER (WHERE pm.data_envio IS NOT NULL AND pm.data_envio >= $1::timestamptz AND pm.data_envio <= $2::timestamptz)::int AS propostas_enviadas,
          COALESCE(SUM(sm.valor_mensalidade_sugerida) FILTER (WHERE pm.data_envio IS NOT NULL AND pm.data_envio >= $1::timestamptz AND pm.data_envio <= $2::timestamptz), 0)::numeric(12,2) AS receita
        FROM public.vendedores v
        LEFT JOIN public.clientes c ON c.vendedor_id = v.id
        LEFT JOIN public.simulacoes_migracao sm ON sm.cliente_id = c.id
        LEFT JOIN public.propostas_migracao pm ON pm.simulacao_id = sm.id
        GROUP BY v.id, v.nome
      ),
      comissoes AS (
        SELECT vendedor_id, COALESCE(SUM(valor), 0)::numeric(12,2) AS total_comissao
        FROM public.vendedor_comissoes
        WHERE competencia = $3::date
        GROUP BY vendedor_id
      ),
      premiacoes AS (
        SELECT vendedor_id, COALESCE(SUM(valor), 0)::numeric(12,2) AS total_premiacao
        FROM public.vendedor_premiacoes
        WHERE competencia = $3::date
        GROUP BY vendedor_id
      )
      SELECT
        b.vendedor_id,
        b.vendedor_nome,
        b.clientes,
        b.propostas_enviadas,
        b.receita,
        COALESCE(c.total_comissao, 0)::numeric(12,2) AS total_comissao,
        COALESCE(p.total_premiacao, 0)::numeric(12,2) AS total_premiacao
      FROM base b
      LEFT JOIN comissoes c ON c.vendedor_id = b.vendedor_id
      LEFT JOIN premiacoes p ON p.vendedor_id = b.vendedor_id
      ORDER BY b.receita DESC, b.vendedor_nome
      `, [range.inicio, range.fim, range.competencia]);
        const [produtividadeRows, supervisorRows, vendedoresRows, metas, comissoes, premiacoes] = await Promise.all([
            produtividadePromise,
            supervisorPromise,
            vendedoresPromise,
            this.listarMetas(range.competencia),
            this.listarComissoes(range.competencia),
            this.listarPremiacoes(range.competencia)
        ]);
        const produtividadeUsuarios = produtividadeRows.rows.map((row) => ({
            usuarioId: Number(row.usuario_id),
            usuarioNome: String(row.usuario_nome || ""),
            supervisorUsuarioId: row.supervisor_usuario_id ? Number(row.supervisor_usuario_id) : null,
            supervisorNome: row.supervisor_nome ? String(row.supervisor_nome) : null,
            operador: row.operador === true,
            supervisor: row.supervisor === true,
            simulacoes: Number(row.simulacoes ?? 0),
            validacoes: Number(row.validacoes ?? 0),
            aprovacoes: Number(row.aprovacoes ?? 0),
            envios: Number(row.envios ?? 0),
            receita: Number(row.receita ?? 0),
            metaSimulacoes: Number(row.meta_simulacoes ?? 0),
            metaValidacoes: Number(row.meta_validacoes ?? 0),
            metaAprovacoes: Number(row.meta_aprovacoes ?? 0),
            metaEnvios: Number(row.meta_envios ?? 0),
            metaReceita: Number(row.meta_receita ?? 0)
        }));
        const supervisores = supervisorRows.rows.map((row) => ({
            supervisorUsuarioId: Number(row.supervisor_usuario_id),
            supervisorNome: String(row.supervisor_nome || ""),
            totalOperadores: Number(row.total_operadores ?? 0),
            simulacoes: Number(row.simulacoes ?? 0),
            validacoes: Number(row.validacoes ?? 0),
            aprovacoes: Number(row.aprovacoes ?? 0),
            envios: Number(row.envios ?? 0),
            receita: Number(row.receita ?? 0),
            metaReceita: Number(row.meta_receita ?? 0)
        }));
        const vendedores = vendedoresRows.rows.map((row) => ({
            vendedorId: Number(row.vendedor_id),
            vendedorNome: String(row.vendedor_nome || ""),
            clientes: Number(row.clientes ?? 0),
            propostasEnviadas: Number(row.propostas_enviadas ?? 0),
            receita: Number(row.receita ?? 0),
            totalComissao: Number(row.total_comissao ?? 0),
            totalPremiacao: Number(row.total_premiacao ?? 0)
        }));
        return {
            competencia: range.competencia,
            totais: {
                simulacoes: produtividadeUsuarios.reduce((sum, item) => sum + item.simulacoes, 0),
                validacoes: produtividadeUsuarios.reduce((sum, item) => sum + item.validacoes, 0),
                aprovacoes: produtividadeUsuarios.reduce((sum, item) => sum + item.aprovacoes, 0),
                envios: produtividadeUsuarios.reduce((sum, item) => sum + item.envios, 0),
                receita: Number(produtividadeUsuarios.reduce((sum, item) => sum + item.receita, 0).toFixed(2)),
                totalComissao: Number(comissoes.reduce((sum, item) => sum + item.valor, 0).toFixed(2)),
                totalPremiacao: Number(premiacoes.reduce((sum, item) => sum + item.valor, 0).toFixed(2))
            },
            produtividadeUsuarios,
            supervisores,
            vendedores,
            metas,
            comissoes,
            premiacoes
        };
    }
}
exports.default = PerformanceOperacionalDbRepository;
