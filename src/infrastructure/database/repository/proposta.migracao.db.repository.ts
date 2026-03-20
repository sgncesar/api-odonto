import { Pool } from "pg";
import PropostaMigracaoAprovacaoEntity from "../../../domain/entity/proposta.migracao.aprovacao.entity";
import PropostaMigracaoEntity from "../../../domain/entity/proposta.migracao.entity";
import PropostaMigracaoRepository from "../../../domain/repository/proposta.migracao.repository";

export default class PropostaMigracaoDbRepository implements PropostaMigracaoRepository {
  constructor(private readonly pool: Pool) {}

  async listar(): Promise<PropostaMigracaoEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.propostas_migracao
      ORDER BY created_at DESC, id DESC
      `
    );

    return rows.map((row) => new PropostaMigracaoEntity(row));
  }

  async listarPorClienteId(clienteId: number): Promise<PropostaMigracaoEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT pm.*
      FROM public.propostas_migracao pm
      JOIN public.simulacoes_migracao sm ON sm.id = pm.simulacao_id
      WHERE sm.cliente_id = $1
      ORDER BY pm.created_at DESC, pm.id DESC
      `,
      [clienteId]
    );

    return rows.map((row) => new PropostaMigracaoEntity(row));
  }

  async getById(id: number): Promise<PropostaMigracaoEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.propostas_migracao WHERE id = $1`,
      [id]
    );
    return rows[0] ? new PropostaMigracaoEntity(rows[0]) : null;
  }

  async getBySimulacaoId(simulacaoId: number): Promise<PropostaMigracaoEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.propostas_migracao WHERE simulacao_id = $1`,
      [simulacaoId]
    );
    return rows[0] ? new PropostaMigracaoEntity(rows[0]) : null;
  }

  async listarAprovacoes(propostaMigracaoId: number): Promise<PropostaMigracaoAprovacaoEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.propostas_migracao_aprovacoes
      WHERE proposta_migracao_id = $1
      ORDER BY nivel, id
      `,
      [propostaMigracaoId]
    );

    return rows.map((row) => new PropostaMigracaoAprovacaoEntity(row));
  }

  async insert(entity: PropostaMigracaoEntity): Promise<PropostaMigracaoEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.propostas_migracao (
        simulacao_id,
        numero_proposta,
        status,
        documento_url
      ) VALUES ($1,$2,$3,$4)
      RETURNING *
      `,
      [
        p.simulacao_id,
        p.numero_proposta ?? null,
        p.status ?? "EM_APROVACAO",
        p.documento_url ?? null
      ]
    );

    return new PropostaMigracaoEntity(rows[0]);
  }

  async insertAprovacao(
    entity: PropostaMigracaoAprovacaoEntity
  ): Promise<PropostaMigracaoAprovacaoEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.propostas_migracao_aprovacoes (
        proposta_migracao_id,
        nivel,
        status,
        usuario_responsavel_id,
        usuario_acao_id,
        observacao,
        acao_em
      ) VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
      `,
      [
        p.proposta_migracao_id,
        p.nivel,
        p.status,
        p.usuario_responsavel_id ?? null,
        p.usuario_acao_id ?? null,
        p.observacao ?? null,
        p.acao_em ?? null
      ]
    );

    return new PropostaMigracaoAprovacaoEntity(rows[0]);
  }

  async updateStatus(
    id: number,
    status: string,
    payload?: {
      aprovadoPorUsuarioId?: number | null;
      observacao?: string | null;
      documentoUrl?: string | null;
    }
  ): Promise<PropostaMigracaoEntity> {
    const { rows } = await this.pool.query(
      `
      UPDATE public.propostas_migracao
      SET
        status = $1,
        documento_url = COALESCE($2, documento_url),
        aprovado_por_usuario_id = CASE
          WHEN $3::bigint IS NULL THEN aprovado_por_usuario_id
          ELSE $3
        END,
        aprovado_em = CASE
          WHEN $3::bigint IS NULL THEN aprovado_em
          ELSE NOW()
        END,
        updated_at = NOW()
      WHERE id = $4
      RETURNING *
      `,
      [
        status,
        payload?.documentoUrl ?? null,
        payload?.aprovadoPorUsuarioId ?? null,
        id
      ]
    );

    return new PropostaMigracaoEntity(rows[0]);
  }

  async registrarEnvioS4E(
    id: number,
    payload: {
      status: string;
      payloadEnvio: unknown;
      payloadRetorno: unknown;
    }
  ): Promise<PropostaMigracaoEntity> {
    const { rows } = await this.pool.query(
      `
      UPDATE public.propostas_migracao
      SET
        status = $1,
        payload_envio = $2,
        payload_retorno = $3,
        data_envio = NOW(),
        data_resposta = NOW(),
        updated_at = NOW()
      WHERE id = $4
      RETURNING *
      `,
      [
        payload.status,
        payload.payloadEnvio ? JSON.stringify(payload.payloadEnvio) : null,
        payload.payloadRetorno ? JSON.stringify(payload.payloadRetorno) : null,
        id
      ]
    );

    return new PropostaMigracaoEntity(rows[0]);
  }

  async updateAprovacao(
    propostaMigracaoId: number,
    nivel: number,
    status: string,
    usuarioAcaoId?: number | null,
    observacao?: string | null
  ): Promise<void> {
    await this.pool.query(
      `
      UPDATE public.propostas_migracao_aprovacoes
      SET
        status = $1,
        usuario_acao_id = $2,
        observacao = $3,
        acao_em = NOW()
      WHERE proposta_migracao_id = $4
        AND nivel = $5
      `,
      [status, usuarioAcaoId ?? null, observacao ?? null, propostaMigracaoId, nivel]
    );
  }
}
