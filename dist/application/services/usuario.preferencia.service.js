"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const usuario_preferencia_mapper_1 = __importDefault(require("../mappers/usuario.preferencia.mapper"));
const usuario_preferencia_entity_1 = __importDefault(require("../../domain/entity/usuario.preferencia.entity"));
function normalizeVariant(value) {
    return String(value || "").trim().toUpperCase() === "OPERATIONAL"
        ? "OPERATIONAL"
        : "PROFESSIONAL";
}
class UsuarioPreferenciaService {
    constructor(usuarioPreferenciaRepository) {
        this.usuarioPreferenciaRepository = usuarioPreferenciaRepository;
    }
    async getByUsuarioId(usuarioId) {
        const existente = await this.usuarioPreferenciaRepository.getByUsuarioId(usuarioId);
        if (!existente) {
            return {
                detalhe_variant_preferencia: "PROFESSIONAL"
            };
        }
        return usuario_preferencia_mapper_1.default.toDTO(existente);
    }
    async salvar(usuarioId, payload) {
        const entity = new usuario_preferencia_entity_1.default({
            usuarioId,
            detalheVariantPreferencia: normalizeVariant(payload.detalhe_variant_preferencia)
        });
        const persisted = await this.usuarioPreferenciaRepository.upsert(entity);
        return usuario_preferencia_mapper_1.default.toDTO(persisted);
    }
}
exports.default = UsuarioPreferenciaService;
