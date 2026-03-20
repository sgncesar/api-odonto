import { Pool } from "pg";
import S4ESyncExecucaoRepository, { S4ESyncExecucaoInput } from "../../../domain/repository/s4e.sync.execucao.repository";

export default class S4ESyncExecucaoDbRepository implements S4ESyncExecucaoRepository {
  constructor(private readonly pool: Pool) {}

  async insert(data: S4ESyncExecucaoInput): Promise<void> {
    await this.pool.query(
      `
      INSERT INTO public.s4e_sync_execucoes (
        proposta_migracao_id,
        tipo,
        chave_busca,
        status,
        request_payload,
        response_payload,
        http_status,
        erro,
        usuario_id,
        executado_em,
        finalizado_em
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW(),NOW())
      `,
      [
        data.proposta_migracao_id ?? null,
        data.tipo,
        data.chave_busca ?? null,
        data.status,
        data.request_payload ? JSON.stringify(data.request_payload) : null,
        data.response_payload ? JSON.stringify(data.response_payload) : null,
        data.http_status ?? null,
        data.erro ?? null,
        data.usuario_id ?? null
      ]
    );
  }
}
