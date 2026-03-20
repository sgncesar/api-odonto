"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const usuario_preferencia_entity_1 = __importDefault(require("../../domain/entity/usuario.preferencia.entity"));
function normalizeVariant(value) {
    return String(value || "").trim().toUpperCase() === "OPERATIONAL"
        ? "OPERATIONAL"
        : "PROFESSIONAL";
}
class UsuarioPreferenciaMapper {
    static toEntity(row) {
        return new usuario_preferencia_entity_1.default({
            usuarioId: Number(row.usuario_id ?? row.usuarioId),
            detalheVariantPreferencia: normalizeVariant(row.detalhe_variant_preferencia ?? row.detalheVariantPreferencia),
            createdAt: row.created_at ? new Date(row.created_at) : null,
            updatedAt: row.updated_at ? new Date(row.updated_at) : null
        });
    }
    static toDTO(entity) {
        return {
            detalhe_variant_preferencia: normalizeVariant(entity.props.detalheVariantPreferencia)
        };
    }
}
exports.default = UsuarioPreferenciaMapper;
