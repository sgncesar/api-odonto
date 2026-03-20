import { Pool } from "pg";
import UsuarioPreferenciaMapper from "../../../application/mappers/usuario.preferencia.mapper";
import UsuarioPreferenciaEntity from "../../../domain/entity/usuario.preferencia.entity";
import UsuarioPreferenciaRepository from "../../../domain/repository/usuario.preferencia.repository";

export default class UsuarioPreferenciaDbRepository
  implements UsuarioPreferenciaRepository
{
  constructor(private readonly pool: Pool) {}

  async getByUsuarioId(usuarioId: number): Promise<UsuarioPreferenciaEntity | null> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.usuario_preferencias
      WHERE usuario_id = $1
      `,
      [usuarioId]
    );

    return rows[0] ? UsuarioPreferenciaMapper.toEntity(rows[0]) : null;
  }

  async upsert(entity: UsuarioPreferenciaEntity): Promise<UsuarioPreferenciaEntity> {
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.usuario_preferencias (
        usuario_id,
        detalhe_variant_preferencia,
        created_at,
        updated_at
      )
      VALUES ($1, $2, NOW(), NOW())
      ON CONFLICT (usuario_id)
      DO UPDATE SET
        detalhe_variant_preferencia = EXCLUDED.detalhe_variant_preferencia,
        updated_at = NOW()
      RETURNING *
      `,
      [entity.props.usuarioId, entity.props.detalheVariantPreferencia]
    );

    return UsuarioPreferenciaMapper.toEntity(rows[0]);
  }
}
