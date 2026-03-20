import PlanoEntity from "../../domain/entity/plano.entity";
import { PlanoOutput, SalvarPlanoInput } from "../dtos/plano.dto";

export default class PlanoMapper {
  static toEntity(input: SalvarPlanoInput): PlanoEntity {
    return new PlanoEntity({
      codigo_externo: input.codigoExterno?.trim() || null,
      nome: String(input.nome || "").trim(),
      modalidade: String(input.modalidade || "").trim().toUpperCase(),
      registro_ans: input.registroAns?.trim() || null,
      descricao: input.descricao?.trim() || null,
      valor_titular: Number(input.valorTitular ?? 0),
      valor_dependente: Number(input.valorDependente ?? 0),
      permite_cashback: Boolean(input.permiteCashback ?? false),
      permite_indicacao: Boolean(input.permiteIndicacao ?? false),
      ativo: input.ativo ?? true
    });
  }

  static toOutput(entity: PlanoEntity): PlanoOutput {
    const p = entity.props;

    return {
      id: Number(p.id),
      codigoExterno: p.codigo_externo ?? null,
      nome: p.nome,
      modalidade: p.modalidade,
      registroAns: p.registro_ans ?? null,
      descricao: p.descricao ?? null,
      valorTitular: Number(p.valor_titular ?? 0),
      valorDependente: Number(p.valor_dependente ?? 0),
      permiteCashback: Boolean(p.permite_cashback ?? false),
      permiteIndicacao: Boolean(p.permite_indicacao ?? false),
      ativo: Boolean(p.ativo ?? true),
      createdAt: p.created_at ? p.created_at.toISOString() : null,
      updatedAt: p.updated_at ? p.updated_at.toISOString() : null
    };
  }

  static toOutputList(entities: PlanoEntity[]): PlanoOutput[] {
    return entities.map((entity) => this.toOutput(entity));
  }
}
