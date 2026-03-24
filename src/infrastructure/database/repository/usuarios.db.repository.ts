import { Pool } from "pg";
import UsuarioEntity from "../../../domain/entity/usuario.entity";
import UsuarioRepository from "../../../domain/repository/usuario.repository";

export default class UsuarioDbRepository implements UsuarioRepository {
  constructor(private readonly pool: Pool) {}

  async getById(id: number): Promise<UsuarioEntity | null> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.usuarios WHERE id = $1",
      [id]
    );

    return rows[0] ? new UsuarioEntity(rows[0]) : null;
  }

  async listar(): Promise<UsuarioEntity[]> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.usuarios ORDER BY nome"
    );
    return rows.map((row) => new UsuarioEntity(row));
  }

  async getByEmail(email: string): Promise<UsuarioEntity | null> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.usuarios WHERE email = $1",
      [email]
    );

    return rows[0] ? new UsuarioEntity(rows[0]) : null;
  }

  async getByEmailComPerfis(
    email: string
  ): Promise<(UsuarioEntity & { perfis: string[] }) | null> {
    const { rows } = await this.pool.query(
      `
      SELECT
        u.*,
        COALESCE(array_agg(p.nome) FILTER (WHERE p.nome IS NOT NULL), ARRAY[]::varchar[]) AS perfis
      FROM public.usuarios u
      LEFT JOIN public.usuarios_perfis up ON up.usuario_id = u.id
      LEFT JOIN public.perfis p ON p.id = up.perfil_id
      WHERE u.email = $1
      GROUP BY u.id
      `,
      [email]
    );

    if (!rows[0]) {
      return null;
    }

    const { perfis, ...usuario } = rows[0];

    return {
      ...new UsuarioEntity(usuario),
      perfis
    };
  }

  async existsByEmail(email: string, exceptId?: number | null): Promise<boolean> {
    const { rows } = await this.pool.query(
      `
      SELECT 1
      FROM public.usuarios
      WHERE LOWER(email) = LOWER($1)
        AND ($2::bigint IS NULL OR id <> $2)
      LIMIT 1
      `,
      [email, exceptId ?? null]
    );
    return !!rows[0];
  }

  async insert(entity: UsuarioEntity): Promise<UsuarioEntity> {
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.usuarios (
        nome,
        email,
        senha_hash,
        ativo,
        adesionista,
        operador,
        supervisor,
        supervisor_usuario_id,
        created_at,
        updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
      RETURNING *
      `,
      [
        entity.props.nome,
        entity.props.email,
        entity.props.senha_hash,
        entity.props.ativo !== false,
        entity.props.adesionista === true,
        entity.props.operador === true,
        entity.props.supervisor === true,
        entity.props.supervisor_usuario_id ?? null
      ]
    );
    return new UsuarioEntity(rows[0]);
  }

  async update(id: number, entity: UsuarioEntity): Promise<UsuarioEntity> {
    const { rows } = await this.pool.query(
      `
      UPDATE public.usuarios
      SET nome = $2,
          email = $3,
          senha_hash = $4,
          ativo = $5,
          adesionista = $6,
          operador = $7,
          supervisor = $8,
          supervisor_usuario_id = $9,
          updated_at = NOW()
      WHERE id = $1
      RETURNING *
      `,
      [
        id,
        entity.props.nome,
        entity.props.email,
        entity.props.senha_hash,
        entity.props.ativo !== false,
        entity.props.adesionista === true,
        entity.props.operador === true,
        entity.props.supervisor === true,
        entity.props.supervisor_usuario_id ?? null
      ]
    );
    return new UsuarioEntity(rows[0]);
  }

  async desativar(id: number): Promise<void> {
    await this.pool.query(
      `
      UPDATE public.usuarios
      SET ativo = FALSE,
          updated_at = NOW()
      WHERE id = $1
      `,
      [id]
    );
  }

  async updateUltimoLogin(id: number): Promise<void> {
    await this.pool.query(
      `
      UPDATE public.usuarios
      SET ultimo_login_em = NOW(), updated_at = NOW()
      WHERE id = $1
      `,
      [id]
    );
  }
}
