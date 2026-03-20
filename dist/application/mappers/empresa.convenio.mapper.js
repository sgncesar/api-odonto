"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const empresa_convenio_entity_1 = __importDefault(require("../../domain/entity/empresa.convenio.entity"));
class EmpresaConvenioMapper {
    static toEntity(input) {
        return new empresa_convenio_entity_1.default({
            reparticao_id: input.reparticaoId ?? null,
            codigo_externo: input.codigoExterno?.trim() || null,
            nome_fantasia: String(input.nomeFantasia || "").trim(),
            razao_social: input.razaoSocial?.trim() || null,
            cnpj: input.cnpj?.trim() || null,
            ativo: input.ativo !== false
        });
    }
    static toOutput(entity) {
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
    static toOutputList(entities) {
        return entities.map((item) => this.toOutput(item));
    }
}
exports.default = EmpresaConvenioMapper;
