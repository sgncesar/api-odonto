"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const vendedor_entity_1 = __importDefault(require("../../domain/entity/vendedor.entity"));
class VendedorMapper {
    static toEntity(input) {
        return new vendedor_entity_1.default({
            codigo_externo: input.codigoExterno?.trim() || null,
            nome: String(input.nome || "").trim(),
            email: input.email?.trim() || null,
            telefone: input.telefone?.trim() || null,
            tipo_vinculo: String(input.tipoVinculo || "EXTERNO").trim().toUpperCase(),
            ativo: input.ativo !== false
        });
    }
    static toOutput(entity) {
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
    static toOutputList(entities) {
        return entities.map((item) => this.toOutput(item));
    }
}
exports.default = VendedorMapper;
