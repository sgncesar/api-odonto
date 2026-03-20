"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class S4EAssociadoCacheDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async upsert(data) {
        await this.pool.query(`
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
      `, [
            data.cliente_id ?? null,
            data.s4e_associado_id,
            data.cpf ?? null,
            data.nome ?? null,
            JSON.stringify(data.payload)
        ]);
    }
    async getByClienteId(clienteId) {
        const { rows } = await this.pool.query(`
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
      `, [clienteId]);
        return rows[0] ?? null;
    }
}
exports.default = S4EAssociadoCacheDbRepository;
