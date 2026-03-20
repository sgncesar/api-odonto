"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const proposta_migracao_aprovacao_entity_1 = __importDefault(require("../../../domain/entity/proposta.migracao.aprovacao.entity"));
const proposta_migracao_entity_1 = __importDefault(require("../../../domain/entity/proposta.migracao.entity"));
class PropostaMigracaoDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listar() {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.propostas_migracao
      ORDER BY created_at DESC, id DESC
      `);
        return rows.map((row) => new proposta_migracao_entity_1.default(row));
    }
    async listarPorClienteId(clienteId) {
        const { rows } = await this.pool.query(`
      SELECT pm.*
      FROM public.propostas_migracao pm
      JOIN public.simulacoes_migracao sm ON sm.id = pm.simulacao_id
      WHERE sm.cliente_id = $1
      ORDER BY pm.created_at DESC, pm.id DESC
      `, [clienteId]);
        return rows.map((row) => new proposta_migracao_entity_1.default(row));
    }
    async getById(id) {
        const { rows } = await this.pool.query(`SELECT * FROM public.propostas_migracao WHERE id = $1`, [id]);
        return rows[0] ? new proposta_migracao_entity_1.default(rows[0]) : null;
    }
    async getBySimulacaoId(simulacaoId) {
        const { rows } = await this.pool.query(`SELECT * FROM public.propostas_migracao WHERE simulacao_id = $1`, [simulacaoId]);
        return rows[0] ? new proposta_migracao_entity_1.default(rows[0]) : null;
    }
    async listarAprovacoes(propostaMigracaoId) {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.propostas_migracao_aprovacoes
      WHERE proposta_migracao_id = $1
      ORDER BY nivel, id
      `, [propostaMigracaoId]);
        return rows.map((row) => new proposta_migracao_aprovacao_entity_1.default(row));
    }
    async insert(entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      INSERT INTO public.propostas_migracao (
        simulacao_id,
        numero_proposta,
        status,
        documento_url
      ) VALUES ($1,$2,$3,$4)
      RETURNING *
      `, [
            p.simulacao_id,
            p.numero_proposta ?? null,
            p.status ?? "EM_APROVACAO",
            p.documento_url ?? null
        ]);
        return new proposta_migracao_entity_1.default(rows[0]);
    }
    async insertAprovacao(entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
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
      `, [
            p.proposta_migracao_id,
            p.nivel,
            p.status,
            p.usuario_responsavel_id ?? null,
            p.usuario_acao_id ?? null,
            p.observacao ?? null,
            p.acao_em ?? null
        ]);
        return new proposta_migracao_aprovacao_entity_1.default(rows[0]);
    }
    async updateStatus(id, status, payload) {
        const { rows } = await this.pool.query(`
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
      `, [
            status,
            payload?.documentoUrl ?? null,
            payload?.aprovadoPorUsuarioId ?? null,
            id
        ]);
        return new proposta_migracao_entity_1.default(rows[0]);
    }
    async registrarEnvioS4E(id, payload) {
        const { rows } = await this.pool.query(`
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
      `, [
            payload.status,
            payload.payloadEnvio ? JSON.stringify(payload.payloadEnvio) : null,
            payload.payloadRetorno ? JSON.stringify(payload.payloadRetorno) : null,
            id
        ]);
        return new proposta_migracao_entity_1.default(rows[0]);
    }
    async updateAprovacao(propostaMigracaoId, nivel, status, usuarioAcaoId, observacao) {
        await this.pool.query(`
      UPDATE public.propostas_migracao_aprovacoes
      SET
        status = $1,
        usuario_acao_id = $2,
        observacao = $3,
        acao_em = NOW()
      WHERE proposta_migracao_id = $4
        AND nivel = $5
      `, [status, usuarioAcaoId ?? null, observacao ?? null, propostaMigracaoId, nivel]);
    }
}
exports.default = PropostaMigracaoDbRepository;
