"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const vendedor_entity_1 = __importDefault(require("../../../domain/entity/vendedor.entity"));
class VendedorDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listar() {
        const { rows } = await this.pool.query("SELECT * FROM public.vendedores ORDER BY nome");
        return rows.map((row) => new vendedor_entity_1.default(row));
    }
    async getById(id) {
        const { rows } = await this.pool.query("SELECT * FROM public.vendedores WHERE id = $1", [id]);
        return rows[0] ? new vendedor_entity_1.default(rows[0]) : null;
    }
    async getByCodigoExterno(codigoExterno) {
        const { rows } = await this.pool.query("SELECT * FROM public.vendedores WHERE codigo_externo = $1", [codigoExterno]);
        return rows[0] ? new vendedor_entity_1.default(rows[0]) : null;
    }
    async insert(entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      INSERT INTO public.vendedores (codigo_externo, nome, email, telefone, tipo_vinculo, ativo)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *
      `, [p.codigo_externo ?? null, p.nome, p.email ?? null, p.telefone ?? null, p.tipo_vinculo ?? "EXTERNO", p.ativo !== false]);
        return new vendedor_entity_1.default(rows[0]);
    }
    async update(id, entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      UPDATE public.vendedores
      SET codigo_externo = $2,
          nome = $3,
          email = $4,
          telefone = $5,
          tipo_vinculo = $6,
          ativo = $7,
          updated_at = NOW()
      WHERE id = $1
      RETURNING *
      `, [id, p.codigo_externo ?? null, p.nome, p.email ?? null, p.telefone ?? null, p.tipo_vinculo ?? "EXTERNO", p.ativo !== false]);
        return new vendedor_entity_1.default(rows[0]);
    }
    async inativar(id) {
        await this.pool.query("UPDATE public.vendedores SET ativo = FALSE, updated_at = NOW() WHERE id = $1", [id]);
    }
}
exports.default = VendedorDbRepository;
