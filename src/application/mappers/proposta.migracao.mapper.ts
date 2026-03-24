import PropostaMigracaoAprovacaoEntity from "../../domain/entity/proposta.migracao.aprovacao.entity";
import PropostaMigracaoEntity from "../../domain/entity/proposta.migracao.entity";
import {
  PropostaMigracaoAprovacaoOutput,
  PropostaMigracaoOutput
} from "../dtos/proposta.migracao.dto";

export default class PropostaMigracaoMapper {
  static aprovacaoToOutput(
    entity: PropostaMigracaoAprovacaoEntity
  ): PropostaMigracaoAprovacaoOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      propostaMigracaoId: Number(p.proposta_migracao_id),
      nivel: Number(p.nivel),
      status: p.status,
      usuarioResponsavelId: p.usuario_responsavel_id ?? null,
      usuarioResponsavelNome: p.usuario_responsavel_nome ?? null,
      usuarioAcaoId: p.usuario_acao_id ?? null,
      usuarioAcaoNome: p.usuario_acao_nome ?? null,
      observacao: p.observacao ?? null,
      acaoEm: p.acao_em ? p.acao_em.toISOString() : null,
      createdAt: p.created_at ? p.created_at.toISOString() : null
    };
  }

  static toOutput(
    entity: PropostaMigracaoEntity,
    aprovacoes?: PropostaMigracaoAprovacaoEntity[]
  ): PropostaMigracaoOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      simulacaoId: Number(p.simulacao_id),
      numeroProposta: p.numero_proposta ?? null,
      status: p.status ?? "RASCUNHO",
      documentoUrl: p.documento_url ?? null,
      payloadEnvio: p.payload_envio ?? null,
      payloadRetorno: p.payload_retorno ?? null,
      aprovadoPorUsuarioId: p.aprovado_por_usuario_id ?? null,
      aprovadoEm: p.aprovado_em ? p.aprovado_em.toISOString() : null,
      dataEnvio: p.data_envio ? p.data_envio.toISOString() : null,
      dataResposta: p.data_resposta ? p.data_resposta.toISOString() : null,
      usuarioResponsavelValidacaoId: p.usuario_responsavel_validacao_id ?? null,
      usuarioResponsavelValidacaoNome: p.usuario_responsavel_validacao_nome ?? null,
      dataInicioValidacao: p.data_inicio_validacao ? p.data_inicio_validacao.toISOString() : null,
      dataConclusaoValidacao: p.data_conclusao_validacao ? p.data_conclusao_validacao.toISOString() : null,
      motivoPendencia: p.motivo_pendencia ?? null,
      observacaoValidacao: p.observacao_validacao ?? null,
      checklistValidacao: p.checklist_validacao ?? null,
      createdAt: p.created_at ? p.created_at.toISOString() : null,
      updatedAt: p.updated_at ? p.updated_at.toISOString() : null,
      aprovacoes: aprovacoes
        ? aprovacoes.map((item) => this.aprovacaoToOutput(item))
        : undefined
    };
  }

  static toOutputList(entities: PropostaMigracaoEntity[]): PropostaMigracaoOutput[] {
    return entities.map((entity) => this.toOutput(entity));
  }
}
