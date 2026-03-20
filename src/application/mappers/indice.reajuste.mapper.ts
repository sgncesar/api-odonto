import IndiceReajusteEntity from "../../domain/entity/indice.reajuste.entity";
import { IndiceReajusteOutput, SalvarIndiceReajusteInput } from "../dtos/indice.reajuste.dto";

export default class IndiceReajusteMapper {
  static toEntity(input: SalvarIndiceReajusteInput): IndiceReajusteEntity {
    return new IndiceReajusteEntity({
      indice_nome: String(input.indiceNome || "").trim().toUpperCase(),
      ano: Number(input.ano),
      periodo_inicio: new Date(input.periodoInicio),
      periodo_fim: new Date(input.periodoFim),
      percentual: Number(input.percentual),
      origem: String(input.origem || "").trim(),
      observacao: input.observacao?.trim() || null
    });
  }

  static toOutput(entity: IndiceReajusteEntity): IndiceReajusteOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      indiceNome: p.indice_nome,
      ano: Number(p.ano),
      periodoInicio: p.periodo_inicio.toISOString().slice(0, 10),
      periodoFim: p.periodo_fim.toISOString().slice(0, 10),
      percentual: Number(p.percentual),
      origem: p.origem,
      observacao: p.observacao ?? null,
      createdAt: p.created_at ? p.created_at.toISOString() : null
    };
  }

  static toOutputList(entities: IndiceReajusteEntity[]): IndiceReajusteOutput[] {
    return entities.map((entity) => this.toOutput(entity));
  }
}
