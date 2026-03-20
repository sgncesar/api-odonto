import SimulacaoMigracaoEntity from "../../domain/entity/simulacao.migracao.entity";
import SimulacaoMigracaoItemEntity from "../../domain/entity/simulacao.migracao.item.entity";
import {
  SimulacaoMigracaoItemOutput,
  SimulacaoMigracaoOutput
} from "../dtos/simulacao.migracao.dto";

export default class SimulacaoMigracaoMapper {
  static itemToOutput(entity: SimulacaoMigracaoItemEntity): SimulacaoMigracaoItemOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      simulacaoId: Number(p.simulacao_id),
      tipoItem: p.tipo_item,
      referencia: p.referencia ?? null,
      descricao: p.descricao,
      valorBase: Number(p.valor_base ?? 0),
      percentual: p.percentual ?? null,
      valorResultante: Number(p.valor_resultante ?? 0),
      ordem: Number(p.ordem ?? 0),
      createdAt: p.created_at ? p.created_at.toISOString() : null
    };
  }

  static toOutput(
    entity: SimulacaoMigracaoEntity,
    itens?: SimulacaoMigracaoItemEntity[]
  ): SimulacaoMigracaoOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      clienteId: Number(p.cliente_id),
      regraMigracaoId: p.regra_migracao_id ?? null,
      planoAtualId: p.plano_atual_id ?? null,
      planoSugeridoId: p.plano_sugerido_id ?? null,
      indiceNome: p.indice_nome,
      valorMensalidadeAtual: Number(p.valor_mensalidade_atual ?? 0),
      valorMensalidadeCorrigida: Number(p.valor_mensalidade_corrigida ?? 0),
      valorMensalidadeSugerida: Number(p.valor_mensalidade_sugerida ?? 0),
      diferencaAbsoluta: Number(p.diferenca_absoluta ?? 0),
      diferencaPercentual: Number(p.diferenca_percentual ?? 0),
      cashbackEstimado: Number(p.cashback_estimado ?? 0),
      indicacaoEstimado: Number(p.indicacao_estimado ?? 0),
      status: p.status ?? "RASCUNHO",
      payloadCalculo: p.payload_calculo ?? null,
      criadoPorUsuarioId: p.criado_por_usuario_id ?? null,
      aprovadoPorUsuarioId: p.aprovado_por_usuario_id ?? null,
      aprovadoEm: p.aprovado_em ? p.aprovado_em.toISOString() : null,
      createdAt: p.created_at ? p.created_at.toISOString() : null,
      updatedAt: p.updated_at ? p.updated_at.toISOString() : null,
      itens: itens ? itens.map((item) => this.itemToOutput(item)) : undefined
    };
  }

  static toOutputList(entities: SimulacaoMigracaoEntity[]): SimulacaoMigracaoOutput[] {
    return entities.map((entity) => this.toOutput(entity));
  }
}
