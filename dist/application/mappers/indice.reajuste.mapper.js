"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const indice_reajuste_entity_1 = __importDefault(require("../../domain/entity/indice.reajuste.entity"));
class IndiceReajusteMapper {
    static toEntity(input) {
        return new indice_reajuste_entity_1.default({
            indice_nome: String(input.indiceNome || "").trim().toUpperCase(),
            ano: Number(input.ano),
            periodo_inicio: new Date(input.periodoInicio),
            periodo_fim: new Date(input.periodoFim),
            percentual: Number(input.percentual),
            origem: String(input.origem || "").trim(),
            observacao: input.observacao?.trim() || null
        });
    }
    static toOutput(entity) {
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
    static toOutputList(entities) {
        return entities.map((entity) => this.toOutput(entity));
    }
}
exports.default = IndiceReajusteMapper;
