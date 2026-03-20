import { Request, Response } from "express";
import NotificacaoService from "../services/notificacao.service";

export default class NotificacaoController {
  constructor(private readonly notificacaoService: NotificacaoService) {}

  listar = async (req: Request, res: Response) => {
    const usuarioId = Number(req.user?.id || 0);
    const items = await this.notificacaoService.listarPorUsuario(usuarioId);
    return res.json(items);
  };

  preview = async (req: Request, res: Response) => {
    const usuarioId = Number(req.user?.id || 0);
    const payload = await this.notificacaoService.getPreview(usuarioId);
    return res.json(payload);
  };

  marcarComoLida = async (req: Request, res: Response) => {
    const usuarioId = Number(req.user?.id || 0);
    const notificacaoId = Number(req.params.id || 0);
    await this.notificacaoService.marcarComoLida(usuarioId, notificacaoId);
    return res.status(204).send();
  };

  marcarTodasComoLidas = async (req: Request, res: Response) => {
    const usuarioId = Number(req.user?.id || 0);
    await this.notificacaoService.marcarTodasComoLidas(usuarioId);
    return res.status(204).send();
  };

  stream = async (_req: Request, res: Response) => {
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
