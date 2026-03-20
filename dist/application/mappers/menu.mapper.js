"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_entity_1 = __importDefault(require("../../domain/entity/menu.entity"));
class MenuMapper {
    static toEntity(row) {
        return new menu_entity_1.default({
            id: Number(row.id),
            parentId: row.parent_id == null ? null : Number(row.parent_id),
            titulo: String(row.titulo || ""),
            rota: row.rota == null ? null : String(row.rota),
            icon: row.icon == null ? null : String(row.icon),
            tipo: row.tipo === "GRUPO" ? "GRUPO" : "ITEM",
            ordem: Number(row.ordem || 0)
        });
    }
    static toEntityList(rows) {
        return (rows || []).map((row) => this.toEntity(row));
    }
    static toDTO(entity) {
        return {
            id: entity.props.id,
            parentId: entity.props.parentId,
            titulo: entity.props.titulo,
            rota: entity.props.rota ?? null,
            icon: entity.props.icon ?? null,
            tipo: entity.props.tipo,
            ordem: entity.props.ordem
        };
    }
    static toDTOList(entities) {
        return (entities || []).map((entity) => this.toDTO(entity));
    }
}
exports.default = MenuMapper;
