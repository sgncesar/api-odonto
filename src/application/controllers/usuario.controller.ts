import { Request, Response } from "express";
import UsuarioPreferenciaService from "../services/usuario.preferencia.service";

export default class UsuarioController {
  constructor(
    private readonly usuarioPreferenciaService: UsuarioPreferenciaService
  ) {}

  me = async (req: Request, res: Response) => {
    res.json({
      user: req.user ?? null
    });
  };

  getPreferencias = async (req: Request, res: Response) => {
    const usuarioId = Number(req.user?.id || 0);
    const preferencias = await this.usuarioPreferenciaService.getByUsuarioId(usuarioId);
    return res.json(preferencias);
  };

  updatePreferencias = async (req: Request, res: Response) => {
    const usuarioId = Number(req.user?.id || 0);
    const preferencias = await this.usuarioPreferenciaService.salvar(usuarioId, req.body || {});
    return res.json(preferencias);
  };
}
