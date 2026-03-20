"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const indice_reajuste_entity_1 = __importDefault(require("../../../domain/entity/indice.reajuste.entity"));
class IndiceReajusteDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listar(filters = {}) {
        const conditions = [];
        const params = [];
        if (filters.indiceNome) {
            params.push(String(filters.indiceNome).trim().toUpperCase());
            conditions.push(`ir.indice_nome = $${params.length}`);
        }
        if (filters.ano) {
            params.push(Number(filters.ano));
            conditions.push(`ir.ano = $${params.length}`);
        }
        const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
        const { rows } = await this.pool.query(`
      SELECT ir.*
      FROM public.indices_reajuste ir
      ${where}
      ORDER BY ir.periodo_inicio, ir.indice_nome
      `, params);
        return rows.map((row) => new indice_reajuste_entity_1.default(row));
    }
    async getById(id) {
        const { rows } = await this.pool.query(`SELECT * FROM public.indices_reajuste WHERE id = $1`, [id]);
        return rows[0] ? new indice_reajuste_entity_1.default(rows[0]) : null;
    }
    async getByPeriodo(indiceNome, periodoInicio, periodoFim) {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.indices_reajuste
      WHERE indice_nome = $1
        AND periodo_inicio = $2
        AND periodo_fim = $3
      `, [indiceNome, periodoInicio, periodoFim]);
        return rows[0] ? new indice_reajuste_entity_1.default(rows[0]) : null;
    }
    async insert(entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      INSERT INTO public.indices_reajuste (
        indice_nome, ano, periodo_inicio, periodo_fim, percentual, origem, observacao
      ) VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
      `, [p.indice_nome, p.ano, p.periodo_inicio, p.periodo_fim, p.percentual, p.origem, p.observacao ?? null]);
        return new indice_reajuste_entity_1.default(rows[0]);
    }
    async update(id, entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      UPDATE public.indices_reajuste
      SET
        indice_nome = $1,
        ano = $2,
        periodo_inicio = $3,
        periodo_fim = $4,
        percentual = $5,
        origem = $6,
        observacao = $7
      WHERE id = $8
      RETURNING *
      `, [p.indice_nome, p.ano, p.periodo_inicio, p.periodo_fim, p.percentual, p.origem, p.observacao ?? null, id]);
        return new indice_reajuste_entity_1.default(rows[0]);
    }
}
exports.default = IndiceReajusteDbRepository;
