"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const plano_entity_1 = __importDefault(require("../../../domain/entity/plano.entity"));
class PlanoDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listar(filters = {}) {
        const conditions = [];
        const params = [];
        if (filters.q) {
            params.push(`%${filters.q.trim()}%`);
            conditions.push(`(
        p.nome ILIKE $${params.length}
        OR COALESCE(p.codigo_externo, '') ILIKE $${params.length}
        OR COALESCE(p.registro_ans, '') ILIKE $${params.length}
      )`);
        }
        if (filters.modalidade) {
            params.push(filters.modalidade.trim().toUpperCase());
            conditions.push(`p.modalidade = $${params.length}`);
        }
        if (typeof filters.ativo === "boolean") {
            params.push(filters.ativo);
            conditions.push(`p.ativo = $${params.length}`);
        }
        if (typeof filters.s4eEmpresaId === "number" && Number.isFinite(filters.s4eEmpresaId)) {
            params.push(filters.s4eEmpresaId);
            conditions.push(`p.s4e_empresa_id = $${params.length}`);
        }
        const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
        const { rows } = await this.pool.query(`
      SELECT p.*
      FROM public.planos p
      ${where}
      ORDER BY p.nome
      `, params);
        return rows.map((row) => new plano_entity_1.default(row));
    }
    async getById(id) {
        const { rows } = await this.pool.query(`SELECT * FROM public.planos WHERE id = $1`, [id]);
        return rows[0] ? new plano_entity_1.default(rows[0]) : null;
    }
    async getByCodigoExterno(codigoExterno) {
        const { rows } = await this.pool.query(`SELECT * FROM public.planos WHERE codigo_externo = $1`, [codigoExterno]);
        return rows[0] ? new plano_entity_1.default(rows[0]) : null;
    }
    async getByS4EPlanoId(s4ePlanoId) {
        const { rows } = await this.pool.query(`SELECT * FROM public.planos WHERE s4e_plano_id = $1`, [s4ePlanoId]);
        return rows[0] ? new plano_entity_1.default(rows[0]) : null;
    }
    async insert(entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      INSERT INTO public.planos (
        codigo_externo,
        s4e_plano_id,
        s4e_empresa_id,
        nome,
        modalidade,
        registro_ans,
        descricao,
        valor_titular,
        valor_dependente,
        valor_agregado,
        s4e_data_inicio,
        s4e_data_fim_comercializacao,
        s4e_data_suspensao,
        permite_cashback,
        permite_indicacao,
        ativo
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
      RETURNING *
      `, [
            p.codigo_externo ?? null,
            p.s4e_plano_id ?? null,
            p.s4e_empresa_id ?? null,
            p.nome,
            p.modalidade,
            p.registro_ans ?? null,
            p.descricao ?? null,
            p.valor_titular ?? 0,
            p.valor_dependente ?? 0,
            p.valor_agregado ?? 0,
            p.s4e_data_inicio ?? null,
            p.s4e_data_fim_comercializacao ?? null,
            p.s4e_data_suspensao ?? null,
            p.permite_cashback ?? false,
            p.permite_indicacao ?? false,
            p.ativo ?? true
        ]);
        return new plano_entity_1.default(rows[0]);
    }
    async update(id, entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      UPDATE public.planos
      SET
        codigo_externo = $1,
        s4e_plano_id = $2,
        s4e_empresa_id = $3,
        nome = $4,
        modalidade = $5,
        registro_ans = $6,
        descricao = $7,
        valor_titular = $8,
        valor_dependente = $9,
        valor_agregado = $10,
        s4e_data_inicio = $11,
        s4e_data_fim_comercializacao = $12,
        s4e_data_suspensao = $13,
        permite_cashback = $14,
        permite_indicacao = $15,
        ativo = $16,
        updated_at = NOW()
      WHERE id = $17
      RETURNING *
      `, [
            p.codigo_externo ?? null,
            p.s4e_plano_id ?? null,
            p.s4e_empresa_id ?? null,
            p.nome,
            p.modalidade,
            p.registro_ans ?? null,
            p.descricao ?? null,
            p.valor_titular ?? 0,
            p.valor_dependente ?? 0,
            p.valor_agregado ?? 0,
            p.s4e_data_inicio ?? null,
            p.s4e_data_fim_comercializacao ?? null,
            p.s4e_data_suspensao ?? null,
            p.permite_cashback ?? false,
            p.permite_indicacao ?? false,
            p.ativo ?? true,
            id
        ]);
        return new plano_entity_1.default(rows[0]);
    }
    async inativar(id) {
        await this.pool.query(`
      UPDATE public.planos
      SET ativo = FALSE, updated_at = NOW()
      WHERE id = $1
      `, [id]);
    }
}
exports.default = PlanoDbRepository;
