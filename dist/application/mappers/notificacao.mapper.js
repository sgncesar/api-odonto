"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class NotificacaoMapper {
    static toDTO(entity) {
        return {
            id: Number(entity.props.id),
            tipo: String(entity.props.tipo || "SISTEMA"),
            titulo: String(entity.props.titulo || "Notificacao"),
            mensagem: String(entity.props.mensagem || ""),
            link: entity.props.link ?? null,
            metaJson: entity.props.metaJson ?? null,
            lidaEm: entity.props.lidaEm ? entity.props.lidaEm.toISOString() : null,
            createdAt: entity.props.createdAt ? entity.props.createdAt.toISOString() : null
        };
    }
    static toDTOList(entities) {
        return (entities || []).map((entity) => this.toDTO(entity));
    }
}
exports.default = NotificacaoMapper;
