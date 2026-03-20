"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const notificacao_mapper_1 = __importDefault(require("../mappers/notificacao.mapper"));
class NotificacaoService {
    async listarPorUsuario(_usuarioId) {
        return notificacao_mapper_1.default.toDTOList([]);
    }
    async getPreview(usuarioId) {
        const items = await this.listarPorUsuario(usuarioId);
        return {
            unreadCount: items.filter((item) => !item.lidaEm).length,
            items: items.slice(0, 10)
        };
    }
    async marcarComoLida(_usuarioId, _notificacaoId) {
        return;
    }
    async marcarTodasComoLidas(_usuarioId) {
        return;
    }
    buildStreamPayload(eventName, data) {
        return `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
    }
    buildHeartbeat() {
        return `: keepalive ${new Date().toISOString()}\n\n`;
    }
}
exports.default = NotificacaoService;
