"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PermissaoListMapper {
    static toOutput(item) {
        return {
            id: Number(item.props.id),
            codigo: String(item.props.codigo || ""),
            descricao: String(item.props.descricao || "")
        };
    }
    static toOutputList(items) {
        return (items || []).map((item) => this.toOutput(item));
    }
}
exports.default = PermissaoListMapper;
