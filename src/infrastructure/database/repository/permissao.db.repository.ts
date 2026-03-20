import { Pool } from "pg";
import PermissaoEntity from "../../../domain/entity/permissao.entity";
import PermissaoRepository, { UsuarioPermissaoOverride } from "../../../domain/repository/permissao.repository";

export default class PermissaoDbRepository implements PermissaoRepository {
  constructor(private readonly pool: Pool) {}

  async listarTodas(): Promise<PermissaoEntity[]> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.permissoes ORDER BY codigo"
    );
    return rows.map((row) => new PermissaoEntity(row));
  }

  async listarPorPerfis(perfis: string[]): Promise<PermissaoEntity[]> {
    if (!perfis.length) {
      return [];
    }

    const { rows } = await this.pool.query(
      `
      SELECT DISTINCT p.*
      FROM public.permissoes p
      JOIN public.perfil_permissoes pp ON pp.permissao_id = p.id
      JOIN public.perfis pf ON pf.id = pp.perfil_id
      WHERE pf.nome = ANY($1::text[])
      ORDER BY p.codigo
      `,
      [perfis]
    );

    return rows.map((row) => new PermissaoEntity(row));
  }

  async listUsuarioOverrides(usuarioId: number): Promise<UsuarioPermissaoOverride[]> {
    const { rows } = await this.pool.query(
      `
      SELECT
        up.permissao_id,
        p.codigo,
        up.efeito
      FROM public.usuario_permissoes up
      JOIN public.permissoes p ON p.id = up.permissao_id
      WHERE up.usuario_id = $1
      ORDER BY p.codigo
      `,
      [usuarioId]
    );

    return rows.map((row) => ({
      permissao_id: Number(row.permissao_id),
      codigo: String(row.codigo || "").trim(),
      efeito: row.efeito
    }));
  }
}
