import { Pool } from "pg";
import PerfilEntity from "../../../domain/entity/perfil.entity";
import PermissaoEntity from "../../../domain/entity/permissao.entity";
import PerfilRepository from "../../../domain/repository/perfil.repository";

export default class PerfilDbRepository implements PerfilRepository {
  constructor(private readonly pool: Pool) {}

  async listar(): Promise<PerfilEntity[]> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.perfis ORDER BY nome"
    );
    return rows.map((row) => new PerfilEntity(row));
  }

  async getById(id: number): Promise<PerfilEntity | null> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.perfis WHERE id = $1",
      [id]
    );
    return rows[0] ? new PerfilEntity(rows[0]) : null;
  }

  async getByNome(nome: string): Promise<PerfilEntity | null> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.perfis WHERE UPPER(nome) = UPPER($1)",
      [nome]
    );
    return rows[0] ? new PerfilEntity(rows[0]) : null;
  }

  async create(entity: PerfilEntity): Promise<PerfilEntity> {
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.perfis (nome, descricao, ativo, created_at)
      VALUES ($1, $2, $3, NOW())
      RETURNING *
      `,
      [entity.props.nome, entity.props.descricao ?? null, entity.props.ativo !== false]
    );
    return new PerfilEntity(rows[0]);
  }

  async update(id: number, entity: PerfilEntity): Promise<PerfilEntity> {
    const { rows } = await this.pool.query(
      `
      UPDATE public.perfis
      SET nome = $2,
          descricao = $3,
          ativo = $4
      WHERE id = $1
      RETURNING *
      `,
      [id, entity.props.nome, entity.props.descricao ?? null, entity.props.ativo !== false]
    );
    return new PerfilEntity(rows[0]);
  }

  async delete(id: number): Promise<void> {
    await this.pool.query("DELETE FROM public.perfis WHERE id = $1", [id]);
  }

  async listarPermissoes(perfilId: number): Promise<PermissaoEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT p.*
      FROM public.permissoes p
      JOIN public.perfil_permissoes pp ON pp.permissao_id = p.id
      WHERE pp.perfil_id = $1
      ORDER BY p.codigo
      `,
      [perfilId]
    );
    return rows.map((row) => new PermissaoEntity(row));
  }

  async substituirPermissoes(perfilId: number, permissaoIds: number[]): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        "DELETE FROM public.perfil_permissoes WHERE perfil_id = $1",
        [perfilId]
      );

      for (const permissaoId of permissaoIds) {
        await client.query(
          `
          INSERT INTO public.perfil_permissoes (perfil_id, permissao_id, created_at)
          VALUES ($1, $2, NOW())
          `,
          [perfilId, permissaoId]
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
