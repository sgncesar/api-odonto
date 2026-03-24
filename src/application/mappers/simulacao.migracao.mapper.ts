import SimulacaoMigracaoEntity from "../../domain/entity/simulacao.migracao.entity";
import SimulacaoMigracaoItemEntity from "../../domain/entity/simulacao.migracao.item.entity";
import {
  SimulacaoMigracaoItemOutput,
  SimulacaoMigracaoOutput
} from "../dtos/simulacao.migracao.dto";

function safeNumber(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

export default class SimulacaoMigracaoMapper {
  static itemToOutput(entity: SimulacaoMigracaoItemEntity): SimulacaoMigracaoItemOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      simulacaoId: Number(p.simulacao_id),
      tipoItem: p.tipo_item,
      referencia: p.referencia ?? null,
      descricao: p.descricao,
      valorBase: safeNumber(p.valor_base),
      percentual: p.percentual ?? null,
      valorResultante: safeNumber(p.valor_resultante),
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
      valorMensalidadeAtual: safeNumber(p.valor_mensalidade_atual),
      valorMensalidadeCorrigida: safeNumber(p.valor_mensalidade_corrigida),
      valorMensalidadeSugerida: safeNumber(p.valor_mensalidade_sugerida),
      diferencaAbsoluta: safeNumber(p.diferenca_absoluta),
      diferencaPercentual: safeNumber(p.diferenca_percentual),
      cashbackEstimado: safeNumber(p.cashback_estimado),
      indicacaoEstimado: safeNumber(p.indicacao_estimado),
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
