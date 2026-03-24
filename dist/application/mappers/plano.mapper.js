"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const plano_entity_1 = __importDefault(require("../../domain/entity/plano.entity"));
function parseDate(value) {
    if (!value) {
        return null;
    }
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
}
class PlanoMapper {
    static toEntity(input) {
        return new plano_entity_1.default({
            codigo_externo: input.codigoExterno?.trim() || null,
            s4e_plano_id: input.s4ePlanoId ?? null,
            s4e_empresa_id: input.s4eEmpresaId ?? null,
            nome: String(input.nome || "").trim(),
            modalidade: String(input.modalidade || "").trim().toUpperCase(),
            registro_ans: input.registroAns?.trim() || null,
            descricao: input.descricao?.trim() || null,
            valor_titular: Number(input.valorTitular ?? 0),
            valor_dependente: Number(input.valorDependente ?? 0),
            valor_agregado: Number(input.valorAgregado ?? 0),
            s4e_data_inicio: parseDate(input.s4eDataInicio),
            s4e_data_fim_comercializacao: parseDate(input.s4eDataFimComercializacao),
            s4e_data_suspensao: parseDate(input.s4eDataSuspensao),
            permite_cashback: Boolean(input.permiteCashback ?? false),
            permite_indicacao: Boolean(input.permiteIndicacao ?? false),
            ativo: input.ativo ?? true
        });
    }
    static toOutput(entity) {
        const p = entity.props;
        return {
            id: Number(p.id),
            codigoExterno: p.codigo_externo ?? null,
            s4ePlanoId: p.s4e_plano_id ?? null,
            s4eEmpresaId: p.s4e_empresa_id ?? null,
            nome: p.nome,
            modalidade: p.modalidade,
            registroAns: p.registro_ans ?? null,
            descricao: p.descricao ?? null,
            valorTitular: Number(p.valor_titular ?? 0),
            valorDependente: Number(p.valor_dependente ?? 0),
            valorAgregado: Number(p.valor_agregado ?? 0),
            s4eDataInicio: p.s4e_data_inicio ? p.s4e_data_inicio.toISOString() : null,
            s4eDataFimComercializacao: p.s4e_data_fim_comercializacao ? p.s4e_data_fim_comercializacao.toISOString() : null,
            s4eDataSuspensao: p.s4e_data_suspensao ? p.s4e_data_suspensao.toISOString() : null,
            permiteCashback: Boolean(p.permite_cashback ?? false),
            permiteIndicacao: Boolean(p.permite_indicacao ?? false),
            ativo: Boolean(p.ativo ?? true),
            createdAt: p.created_at ? p.created_at.toISOString() : null,
            updatedAt: p.updated_at ? p.updated_at.toISOString() : null
        };
    }
    static toOutputList(entities) {
        return entities.map((entity) => this.toOutput(entity));
    }
}
exports.default = PlanoMapper;
