import { SalvarVendedorInput, VendedorOutput } from "../dtos/vendedor.dto";
import VendedorEntity from "../../domain/entity/vendedor.entity";

export default class VendedorMapper {
  static toEntity(input: SalvarVendedorInput): VendedorEntity {
    return new VendedorEntity({
      codigo_externo: input.codigoExterno?.trim() || null,
      nome: String(input.nome || "").trim(),
      email: input.email?.trim() || null,
      telefone: input.telefone?.trim() || null,
      tipo_vinculo: String(input.tipoVinculo || "EXTERNO").trim().toUpperCase(),
      ativo: input.ativo !== false
    });
  }

  static toOutput(entity: VendedorEntity): VendedorOutput {
    const p = entity.props;
    return {
      id: Number(p.id),
      codigoExterno: p.codigo_externo ?? null,
      nome: p.nome,
      email: p.email ?? null,
      telefone: p.telefone ?? null,
      tipoVinculo: p.tipo_vinculo || "EXTERNO",
      ativo: p.ativo !== false
    };
  }

  static toOutputList(entities: VendedorEntity[]): VendedorOutput[] {
    return entities.map((item) => this.toOutput(item));
  }
}
