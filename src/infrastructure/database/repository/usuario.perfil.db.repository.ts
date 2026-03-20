import { Pool } from "pg";
import UsuarioPerfilRepository from "../../../domain/repository/usuario.perfil.repository";

export default class UsuarioPerfilDbRepository implements UsuarioPerfilRepository {
  constructor(private readonly pool: Pool) {}

  async listarPerfisDoUsuario(usuarioId: number): Promise<string[]> {
    const { rows } = await this.pool.query(
      `
      SELECT p.nome
      FROM public.usuarios_perfis up
      JOIN public.perfis p ON p.id = up.perfil_id
      WHERE up.usuario_id = $1
      ORDER BY p.nome
      `,
      [usuarioId]
    );
    return rows.map((row) => String(row.nome || ""));
  }

  async listarPerfilIdsDoUsuario(usuarioId: number): Promise<number[]> {
    const { rows } = await this.pool.query(
      `
      SELECT perfil_id
      FROM public.usuarios_perfis
      WHERE usuario_id = $1
      ORDER BY perfil_id
      `,
      [usuarioId]
    );
    return rows.map((row) => Number(row.perfil_id));
  }

  async substituirPerfis(usuarioId: number, perfilIds: number[]): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        "DELETE FROM public.usuarios_perfis WHERE usuario_id = $1",
        [usuarioId]
      );
      for (const perfilId of perfilIds) {
        await client.query(
          `
          INSERT INTO public.usuarios_perfis (usuario_id, perfil_id, created_at)
          VALUES ($1, $2, NOW())
          `,
          [usuarioId, perfilId]
        );
      }
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
}
