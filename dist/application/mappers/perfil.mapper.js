"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PerfilMapper {
    static toOutput(entity, permissoes = []) {
        return {
            id: Number(entity.props.id),
            nome: String(entity.props.nome || ""),
            descricao: entity.props.descricao ?? null,
            ativo: entity.props.ativo !== false,
            createdAt: entity.props.created_at ? entity.props.created_at.toISOString() : null,
            permissaoIds: (permissoes || []).map((item) => Number(item.props.id)),
            permissoes: (permissoes || []).map((item) => ({
                id: Number(item.props.id),
                codigo: String(item.props.codigo || ""),
                descricao: String(item.props.descricao || "")
            }))
        };
    }
    static toOutputList(items) {
        return (items || []).map((item) => this.toOutput(item, []));
    }
}
exports.default = PerfilMapper;
