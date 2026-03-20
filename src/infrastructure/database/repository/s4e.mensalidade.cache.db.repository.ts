import { Pool } from "pg";
import S4EMensalidadeCacheRepository, { S4EMensalidadeCacheInput } from "../../../domain/repository/s4e.mensalidade.cache.repository";

export default class S4EMensalidadeCacheDbRepository implements S4EMensalidadeCacheRepository {
  constructor(private readonly pool: Pool) {}

  async replaceByCliente(clienteId: number, items: S4EMensalidadeCacheInput[]): Promise<void> {
    const client = await this.pool.connect();

    try {
      await client.query("BEGIN");
      await client.query(
        `DELETE FROM public.s4e_mensalidades_cache WHERE cliente_id = $1`,
        [clienteId]
      );

      for (const item of items) {
        await client.query(
          `
          INSERT INTO public.s4e_mensalidades_cache (
            cliente_id,
            s4e_associado_id,
            competencia,
            vencimento,
            valor,
            status,
            linha_digitavel,
            payload,
            sincronizado_em
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW())
          `,
          [
            item.cliente_id ?? null,
            item.s4e_associado_id ?? null,
            item.competencia ?? null,
            item.vencimento ?? null,
            item.valor,
            item.status ?? null,
            item.linha_digitavel ?? null,
            JSON.stringify(item.payload)
          ]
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

  async listarPorCliente(clienteId: number): Promise<S4EMensalidadeCacheInput[]> {
    const { rows } = await this.pool.query(
      `
      SELECT
        cliente_id,
        s4e_associado_id,
        competencia,
        vencimento,
        valor,
        status,
        linha_digitavel,
        payload
      FROM public.s4e_mensalidades_cache
      WHERE cliente_id = $1
      ORDER BY competencia DESC NULLS LAST, vencimento DESC NULLS LAST, id DESC
      `,
      [clienteId]
    );

    return rows.map((row) => ({
      cliente_id: row.cliente_id ?? null,
      s4e_associado_id: row.s4e_associado_id ?? null,
      competencia: row.competencia ?? null,
      vencimento: row.vencimento ?? null,
      valor: Number(row.valor ?? 0),
      status: row.status ?? null,
      linha_digitavel: row.linha_digitavel ?? null,
      payload: row.payload
    }));
  }
}
