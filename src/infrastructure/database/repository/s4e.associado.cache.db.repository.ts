import { Pool } from "pg";
import S4EAssociadoCacheRepository, {
  S4EAssociadoCacheInput,
  S4EAssociadoCacheRecord
} from "../../../domain/repository/s4e.associado.cache.repository";

export default class S4EAssociadoCacheDbRepository implements S4EAssociadoCacheRepository {
  constructor(private readonly pool: Pool) {}

  async upsert(data: S4EAssociadoCacheInput): Promise<void> {
    await this.pool.query(
      `
      INSERT INTO public.s4e_associados_cache (
        cliente_id,
        s4e_associado_id,
        cpf,
        nome,
        payload,
        sincronizado_em
      ) VALUES ($1,$2,$3,$4,$5,NOW())
      ON CONFLICT (s4e_associado_id)
      DO UPDATE SET
        cliente_id = EXCLUDED.cliente_id,
        cpf = EXCLUDED.cpf,
        nome = EXCLUDED.nome,
        payload = EXCLUDED.payload,
        sincronizado_em = NOW()
      `,
      [
        data.cliente_id ?? null,
        data.s4e_associado_id,
        data.cpf ?? null,
        data.nome ?? null,
        JSON.stringify(data.payload)
      ]
    );
  }

  async getByClienteId(clienteId: number): Promise<S4EAssociadoCacheRecord | null> {
    const { rows } = await this.pool.query(
      `
      SELECT
        cliente_id,
        s4e_associado_id,
        cpf,
        nome,
        payload
      FROM public.s4e_associados_cache
      WHERE cliente_id = $1
      ORDER BY sincronizado_em DESC, id DESC
      LIMIT 1
      `,
      [clienteId]
    );

    return rows[0] ?? null;
  }
}
