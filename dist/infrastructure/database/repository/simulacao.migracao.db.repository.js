"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const simulacao_migracao_entity_1 = __importDefault(require("../../../domain/entity/simulacao.migracao.entity"));
const simulacao_migracao_item_entity_1 = __importDefault(require("../../../domain/entity/simulacao.migracao.item.entity"));
class SimulacaoMigracaoDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listar() {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.simulacoes_migracao
      ORDER BY created_at DESC, id DESC
      `);
        return rows.map((row) => new simulacao_migracao_entity_1.default(row));
    }
    async listarPorClienteId(clienteId) {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.simulacoes_migracao
      WHERE cliente_id = $1
      ORDER BY created_at DESC, id DESC
      `, [clienteId]);
        return rows.map((row) => new simulacao_migracao_entity_1.default(row));
    }
    async getById(id) {
        const { rows } = await this.pool.query(`SELECT * FROM public.simulacoes_migracao WHERE id = $1`, [id]);
        return rows[0] ? new simulacao_migracao_entity_1.default(rows[0]) : null;
    }
    async listarItens(simulacaoId) {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.simulacoes_migracao_itens
      WHERE simulacao_id = $1
      ORDER BY ordem, id
      `, [simulacaoId]);
        return rows.map((row) => new simulacao_migracao_item_entity_1.default(row));
    }
    async insert(entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      INSERT INTO public.simulacoes_migracao (
        cliente_id,
        regra_migracao_id,
        plano_atual_id,
        plano_sugerido_id,
        indice_nome,
        valor_mensalidade_atual,
        valor_mensalidade_corrigida,
        valor_mensalidade_sugerida,
        diferenca_absoluta,
        diferenca_percentual,
        cashback_estimado,
        indicacao_estimado,
        status,
        payload_calculo,
        criado_por_usuario_id
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15
      )
      RETURNING *
      `, [
            p.cliente_id,
            p.regra_migracao_id ?? null,
            p.plano_atual_id ?? null,
            p.plano_sugerido_id ?? null,
            p.indice_nome,
            p.valor_mensalidade_atual,
            p.valor_mensalidade_corrigida,
            p.valor_mensalidade_sugerida,
            p.diferenca_absoluta,
            p.diferenca_percentual,
            p.cashback_estimado ?? 0,
            p.indicacao_estimado ?? 0,
            p.status ?? "RASCUNHO",
            p.payload_calculo ? JSON.stringify(p.payload_calculo) : null,
            p.criado_por_usuario_id ?? null
        ]);
        return new simulacao_migracao_entity_1.default(rows[0]);
    }
    async insertItens(items) {
        for (const item of items) {
            const p = item.props;
            await this.pool.query(`
        INSERT INTO public.simulacoes_migracao_itens (
          simulacao_id,
          tipo_item,
          referencia,
          descricao,
          valor_base,
          percentual,
          valor_resultante,
          ordem
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        `, [
                p.simulacao_id,
                p.tipo_item,
                p.referencia ?? null,
                p.descricao,
                p.valor_base ?? 0,
                p.percentual ?? null,
                p.valor_resultante ?? 0,
                p.ordem ?? 0
            ]);
        }
    }
    async atualizarStatus(id, status, aprovadoPorUsuarioId) {
        const { rows } = await this.pool.query(`
      UPDATE public.simulacoes_migracao
      SET
        status = $1,
        aprovado_por_usuario_id = CASE WHEN $2::bigint IS NULL THEN aprovado_por_usuario_id ELSE $2 END,
        aprovado_em = CASE WHEN $2::bigint IS NULL THEN aprovado_em ELSE NOW() END,
        updated_at = NOW()
      WHERE id = $3
      RETURNING *
      `, [status, aprovadoPorUsuarioId ?? null, id]);
        return new simulacao_migracao_entity_1.default(rows[0]);
    }
    async excluir(id) {
        await this.pool.query(`
      DELETE FROM public.simulacoes_migracao
      WHERE id = $1
      `, [id]);
    }
}
exports.default = SimulacaoMigracaoDbRepository;
