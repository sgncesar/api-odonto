import ClienteEntity from "../../domain/entity/cliente.entity";
import { ClienteOutput, SalvarClienteInput } from "../dtos/cliente.dto";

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

export default class ClienteMapper {
  static toEntity(input: SalvarClienteInput): ClienteEntity {
    return new ClienteEntity({
      s4e_associado_id: input.s4eAssociadoId ?? null,
      codigo_externo: input.codigoExterno?.trim() || null,
      empresa_convenio_id: input.empresaConvenioId ?? null,
      reparticao_id: input.reparticaoId ?? null,
      vendedor_id: input.vendedorId ?? null,
      forma_pagamento_id: input.formaPagamentoId ?? null,
      nome: String(input.nome || "").trim(),
      cpf: normalizeCpf(input.cpf),
      rg: input.rg?.trim() || null,
      matricula: input.matricula?.trim() || null,
      numero_carteira: input.numeroCarteira?.trim() || null,
      data_nascimento: parseDate(input.dataNascimento),
      data_adesao: parseDate(input.dataAdesao),
      email_principal: input.emailPrincipal?.trim() || null,
      telefone_principal: input.telefonePrincipal?.trim() || null,
      mensalidade_atual: Number(input.mensalidadeAtual ?? 0),
      situacao: String(input.situacao || "ATIVO").trim().toUpperCase(),
      observacoes: input.observacoes?.trim() || null,
      ativo: input.ativo ?? true
    });
  }

  static toOutput(entity: ClienteEntity): ClienteOutput {
    const p = entity.props;

    return {
      id: Number(p.id),
      s4eAssociadoId: p.s4e_associado_id ?? null,
      codigoExterno: p.codigo_externo ?? null,
      empresaConvenioId: p.empresa_convenio_id ?? null,
      empresaConvenioNome: p.empresa_convenio_nome ?? null,
      reparticaoId: p.reparticao_id ?? null,
      reparticaoNome: p.reparticao_nome ?? null,
      vendedorId: p.vendedor_id ?? null,
      vendedorNome: p.vendedor_nome ?? null,
      formaPagamentoId: p.forma_pagamento_id ?? null,
      formaPagamentoDescricao: p.forma_pagamento_descricao ?? null,
      nome: p.nome,
      cpf: p.cpf ?? null,
      rg: p.rg ?? null,
      matricula: p.matricula ?? null,
      numeroCarteira: p.numero_carteira ?? null,
      dataNascimento: p.data_nascimento ? p.data_nascimento.toISOString().slice(0, 10) : null,
      dataAdesao: p.data_adesao ? p.data_adesao.toISOString().slice(0, 10) : null,
      emailPrincipal: p.email_principal ?? null,
      telefonePrincipal: p.telefone_principal ?? null,
      mensalidadeAtual: Number(p.mensalidade_atual ?? 0),
      situacao: p.situacao ?? "ATIVO",
      observacoes: p.observacoes ?? null,
      ativo: Boolean(p.ativo ?? true),
      createdAt: p.created_at ? p.created_at.toISOString() : null,
      updatedAt: p.updated_at ? p.updated_at.toISOString() : null
    };
  }

  static toOutputList(entities: ClienteEntity[]): ClienteOutput[] {
    return entities.map((entity) => this.toOutput(entity));
  }
}
