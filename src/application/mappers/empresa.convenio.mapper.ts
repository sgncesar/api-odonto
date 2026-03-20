import { EmpresaConvenioOutput, SalvarEmpresaConvenioInput } from "../dtos/empresa.convenio.dto";
import EmpresaConvenioEntity from "../../domain/entity/empresa.convenio.entity";

export default class EmpresaConvenioMapper {
  static toEntity(input: SalvarEmpresaConvenioInput): EmpresaConvenioEntity {
    return new EmpresaConvenioEntity({
      reparticao_id: input.reparticaoId ?? null,
      codigo_externo: input.codigoExterno?.trim() || null,
      nome_fantasia: String(input.nomeFantasia || "").trim(),
      razao_social: input.razaoSocial?.trim() || null,
      cnpj: input.cnpj?.trim() || null,
      ativo: input.ativo !== false
    });
  }

  static toOutput(entity: EmpresaConvenioEntity): EmpresaConvenioOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      reparticaoId: p.reparticao_id ?? null,
      codigoExterno: p.codigo_externo ?? null,
      nomeFantasia: p.nome_fantasia,
      razaoSocial: p.razao_social ?? null,
      cnpj: p.cnpj ?? null,
      ativo: p.ativo !== false
    };
  }

  static toOutputList(entities: EmpresaConvenioEntity[]): EmpresaConvenioOutput[] {
    return entities.map((item) => this.toOutput(item));
  }
}
