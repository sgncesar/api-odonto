import { Pool } from "pg";
import S4EDependenteCacheRepository, {
  S4EDependenteCacheInput
} from "../../../domain/repository/s4e.dependente.cache.repository";

export default class S4EDependenteCacheDbRepository implements S4EDependenteCacheRepository {
  constructor(private readonly pool: Pool) {}

  async upsert(data: S4EDependenteCacheInput): Promise<void> {
    await this.pool.query(
      `
      INSERT INTO public.s4e_dependentes_cache (
        dependente_id,
        cliente_id,
        s4e_dependente_id,
        cpf,
        nome,
        payload,
        sincronizado_em
      ) VALUES ($1,$2,$3,$4,$5,$6,NOW())
      ON CONFLICT (s4e_dependente_id)
      DO UPDATE SET
        dependente_id = EXCLUDED.dependente_id,
        cliente_id = EXCLUDED.cliente_id,
        cpf = EXCLUDED.cpf,
        nome = EXCLUDED.nome,
        payload = EXCLUDED.payload,
        sincronizado_em = NOW()
      `,
      [
        data.dependente_id ?? null,
        data.cliente_id ?? null,
        data.s4e_dependente_id,
        data.cpf ?? null,
        data.nome ?? null,
        JSON.stringify(data.payload)
      ]
    );
  }
}

