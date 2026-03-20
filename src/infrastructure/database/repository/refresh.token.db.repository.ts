import { Pool } from "pg";
import RefreshTokenEntity from "../../../domain/entity/refresh.token.entity";
import RefreshTokenRepository from "../../../domain/repository/refresh.token.repository";

export default class RefreshTokenDbRepository implements RefreshTokenRepository {
  constructor(private readonly pool: Pool) {}

  async getByToken(token: string): Promise<RefreshTokenEntity | null> {
    const { rows } = await this.pool.query(
      "SELECT * FROM public.refresh_tokens WHERE token = $1",
      [token]
    );

    return rows[0] ? new RefreshTokenEntity(rows[0]) : null;
  }

  async insert(entity: RefreshTokenEntity): Promise<void> {
    await this.pool.query(
      `
      INSERT INTO public.refresh_tokens (usuario_id, token, expires_at)
      VALUES ($1, $2, $3)
      `,
      [entity.props.usuario_id, entity.props.token, entity.props.expires_at]
    );
  }

  async deleteByToken(token: string): Promise<void> {
    await this.pool.query(
      "DELETE FROM public.refresh_tokens WHERE token = $1",
      [token]
    );
  }
}
