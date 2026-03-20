"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const perfil_entity_1 = __importDefault(require("../../../domain/entity/perfil.entity"));
const permissao_entity_1 = __importDefault(require("../../../domain/entity/permissao.entity"));
class PerfilDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listar() {
        const { rows } = await this.pool.query("SELECT * FROM public.perfis ORDER BY nome");
        return rows.map((row) => new perfil_entity_1.default(row));
    }
    async getById(id) {
        const { rows } = await this.pool.query("SELECT * FROM public.perfis WHERE id = $1", [id]);
        return rows[0] ? new perfil_entity_1.default(rows[0]) : null;
    }
    async getByNome(nome) {
        const { rows } = await this.pool.query("SELECT * FROM public.perfis WHERE UPPER(nome) = UPPER($1)", [nome]);
        return rows[0] ? new perfil_entity_1.default(rows[0]) : null;
    }
    async create(entity) {
        const { rows } = await this.pool.query(`
      INSERT INTO public.perfis (nome, descricao, ativo, created_at)
      VALUES ($1, $2, $3, NOW())
      RETURNING *
      `, [entity.props.nome, entity.props.descricao ?? null, entity.props.ativo !== false]);
        return new perfil_entity_1.default(rows[0]);
    }
    async update(id, entity) {
        const { rows } = await this.pool.query(`
      UPDATE public.perfis
      SET nome = $2,
          descricao = $3,
          ativo = $4
      WHERE id = $1
      RETURNING *
      `, [id, entity.props.nome, entity.props.descricao ?? null, entity.props.ativo !== false]);
        return new perfil_entity_1.default(rows[0]);
    }
    async delete(id) {
        await this.pool.query("DELETE FROM public.perfis WHERE id = $1", [id]);
    }
    async listarPermissoes(perfilId) {
        const { rows } = await this.pool.query(`
      SELECT p.*
      FROM public.permissoes p
      JOIN public.perfil_permissoes pp ON pp.permissao_id = p.id
      WHERE pp.perfil_id = $1
      ORDER BY p.codigo
      `, [perfilId]);
        return rows.map((row) => new permissao_entity_1.default(row));
    }
    async substituirPermissoes(perfilId, permissaoIds) {
        const client = await this.pool.connect();
        try {
            await client.query("BEGIN");
            await client.query("DELETE FROM public.perfil_permissoes WHERE perfil_id = $1", [perfilId]);
            for (const permissaoId of permissaoIds) {
                await client.query(`
          INSERT INTO public.perfil_permissoes (perfil_id, permissao_id, created_at)
          VALUES ($1, $2, NOW())
          `, [perfilId, permissaoId]);
            }
            await client.query("COMMIT");
        }
        catch (error) {
            await client.query("ROLLBACK");
            throw error;
        }
        finally {
            client.release();
        }
    }
}
exports.default = PerfilDbRepository;
