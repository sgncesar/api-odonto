"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_mapper_1 = __importDefault(require("../../../application/mappers/menu.mapper"));
class MenuDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async getAllAtivos() {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.menus
      WHERE ativo = TRUE
      ORDER BY parent_id NULLS FIRST, ordem
      `);
        return menu_mapper_1.default.toEntityList(rows);
    }
    async getMenuByPermissoes(permissoes) {
        if (!permissoes.length) {
            return [];
        }
        const { rows } = await this.pool.query(`
      WITH RECURSIVE menus_permitidos AS (
        SELECT DISTINCT
          m.id,
          m.parent_id,
          m.titulo,
          m.rota,
          m.icon,
          m.tipo,
          m.ordem
        FROM public.menus m
        JOIN public.menu_permissoes mp ON mp.menu_id = m.id
        JOIN public.permissoes p ON p.id = mp.permissao_id
        WHERE p.codigo = ANY($1::text[])
          AND m.ativo = TRUE
          AND m.tipo = 'ITEM'

        UNION

        SELECT
          pai.id,
          pai.parent_id,
          pai.titulo,
          pai.rota,
          pai.icon,
          pai.tipo,
          pai.ordem
        FROM public.menus pai
        JOIN menus_permitidos filho ON filho.parent_id = pai.id
      )
      SELECT DISTINCT *
      FROM menus_permitidos
      ORDER BY parent_id NULLS FIRST, ordem
      `, [permissoes]);
        return menu_mapper_1.default.toEntityList(rows);
    }
    async getCatalogoAtivosComPermissoes() {
        const { rows } = await this.pool.query(`
      SELECT
        m.id,
        m.parent_id,
        m.titulo,
        m.rota,
        m.icon,
        m.tipo,
        m.ordem,
        COALESCE(
          ARRAY_AGG(DISTINCT p.codigo) FILTER (WHERE p.codigo IS NOT NULL),
          ARRAY[]::text[]
        ) AS permissoes
      FROM public.menus m
      LEFT JOIN public.menu_permissoes mp ON mp.menu_id = m.id
      LEFT JOIN public.permissoes p ON p.id = mp.permissao_id
      WHERE m.ativo = TRUE
      GROUP BY m.id, m.parent_id, m.titulo, m.rota, m.icon, m.tipo, m.ordem
      ORDER BY m.parent_id NULLS FIRST, m.ordem
      `);
        return rows.map((row) => ({
            id: Number(row.id),
            parentId: row.parent_id == null ? null : Number(row.parent_id),
            titulo: String(row.titulo || ""),
            rota: row.rota == null ? null : String(row.rota),
            icon: row.icon == null ? null : String(row.icon),
            tipo: row.tipo === "GRUPO" ? "GRUPO" : "ITEM",
            ordem: Number(row.ordem || 0),
            permissoes: Array.isArray(row.permissoes) ? row.permissoes.map((item) => String(item)) : []
        }));
    }
}
exports.default = MenuDbRepository;
