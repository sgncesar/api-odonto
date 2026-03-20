import DependenteEntity from "../../domain/entity/dependente.entity";
import { DependenteOutput, SalvarDependenteInput } from "../dtos/dependente.dto";

function parseDate(value?: string | null): Date | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function normalizeCpf(value?: string | null): string | null {
  const cleaned = String(value || "").replace(/\D/g, "");
  return cleaned ? cleaned : null;
}

export default class DependenteMapper {
  static toEntity(input: SalvarDependenteInput): DependenteEntity {
    return new DependenteEntity({
      cliente_id: Number(input.clienteId),
      s4e_dependente_id: input.s4eDependenteId ?? null,
      codigo_externo: input.codigoExterno?.trim() || null,
      plano_id: input.planoId ?? null,
      nome: String(input.nome || "").trim(),
      cpf: normalizeCpf(input.cpf),
      data_nascimento: parseDate(input.dataNascimento),
      sexo: input.sexo?.trim().toUpperCase() || null,
      grau_parentesco: input.grauParentesco?.trim() || null,
      numero_carteira: input.numeroCarteira?.trim() || null,
      valor_plano: Number(input.valorPlano ?? 0),
      situacao: String(input.situacao || "ATIVO").trim().toUpperCase(),
      observacao: input.observacao?.trim() || null,
      ativo: input.ativo ?? true
    });
  }

  static toOutput(entity: DependenteEntity): DependenteOutput {
    const p = entity.props;

    return {
      id: Number(p.id),
      clienteId: Number(p.cliente_id),
      s4eDependenteId: p.s4e_dependente_id ?? null,
      codigoExterno: p.codigo_externo ?? null,
      planoId: p.plano_id ?? null,
      nome: p.nome,
      cpf: p.cpf ?? null,
      dataNascimento: p.data_nascimento ? p.data_nascimento.toISOString().slice(0, 10) : null,
      sexo: p.sexo ?? null,
      grauParentesco: p.grau_parentesco ?? null,
      numeroCarteira: p.numero_carteira ?? null,
      valorPlano: Number(p.valor_plano ?? 0),
      situacao: p.situacao ?? "ATIVO",
      observacao: p.observacao ?? null,
      ativo: Boolean(p.ativo ?? true),
      createdAt: p.created_at ? p.created_at.toISOString() : null,
      updatedAt: p.updated_at ? p.updated_at.toISOString() : null
    };
  }

  static toOutputList(entities: DependenteEntity[]): DependenteOutput[] {
    return entities.map((entity) => this.toOutput(entity));
  }
}
