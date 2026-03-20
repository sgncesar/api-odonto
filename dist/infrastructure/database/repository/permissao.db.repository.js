"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const permissao_entity_1 = __importDefault(require("../../../domain/entity/permissao.entity"));
class PermissaoDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listarTodas() {
        const { rows } = await this.pool.query("SELECT * FROM public.permissoes ORDER BY codigo");
        return rows.map((row) => new permissao_entity_1.default(row));
    }
    async listarPorPerfis(perfis) {
        if (!perfis.length) {
            return [];
        }
        const { rows } = await this.pool.query(`
      SELECT DISTINCT p.*
      FROM public.permissoes p
      JOIN public.perfil_permissoes pp ON pp.permissao_id = p.id
      JOIN public.perfis pf ON pf.id = pp.perfil_id
      WHERE pf.nome = ANY($1::text[])
      ORDER BY p.codigo
      `, [perfis]);
        return rows.map((row) => new permissao_entity_1.default(row));
    }
    async listUsuarioOverrides(usuarioId) {
        const { rows } = await this.pool.query(`
      SELECT
        up.permissao_id,
        p.codigo,
        up.efeito
      FROM public.usuario_permissoes up
      JOIN public.permissoes p ON p.id = up.permissao_id
      WHERE up.usuario_id = $1
      ORDER BY p.codigo
      `, [usuarioId]);
        return rows.map((row) => ({
            permissao_id: Number(row.permissao_id),
            codigo: String(row.codigo || "").trim(),
            efeito: row.efeito
        }));
    }
}
exports.default = PermissaoDbRepository;
