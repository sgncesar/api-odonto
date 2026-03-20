"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class NotificacaoController {
    constructor(notificacaoService) {
        this.notificacaoService = notificacaoService;
        this.listar = async (req, res) => {
            const usuarioId = Number(req.user?.id || 0);
            const items = await this.notificacaoService.listarPorUsuario(usuarioId);
            return res.json(items);
        };
        this.preview = async (req, res) => {
            const usuarioId = Number(req.user?.id || 0);
            const payload = await this.notificacaoService.getPreview(usuarioId);
            return res.json(payload);
        };
        this.marcarComoLida = async (req, res) => {
            const usuarioId = Number(req.user?.id || 0);
            const notificacaoId = Number(req.params.id || 0);
            await this.notificacaoService.marcarComoLida(usuarioId, notificacaoId);
            return res.status(204).send();
        };
        this.marcarTodasComoLidas = async (req, res) => {
            const usuarioId = Number(req.user?.id || 0);
            await this.notificacaoService.marcarTodasComoLidas(usuarioId);
            return res.status(204).send();
        };
        this.stream = async (_req, res) => {
            res.setHeader("Content-Type", "text/event-stream");
            res.setHeader("Cache-Control", "no-cache, no-transform");
            res.setHeader("Connection", "keep-alive");
            res.flushHeaders?.();
            res.write(this.notificacaoService.buildHeartbeat());
            const interval = setInterval(() => {
                res.write(this.notificacaoService.buildHeartbeat());
            }, 25000);
            res.on("close", () => {
                clearInterval(interval);
                res.end();
            });
        };
    }
}
exports.default = NotificacaoController;
