import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import S4ESyncService from "../services/s4e.sync.service";

export default class S4EController {
  constructor(private readonly s4eSyncService: S4ESyncService) {}

  buscarAssociado = async (req: Request, res: Response) => {
    const result = await this.s4eSyncService.buscarAssociado(req.body, req.user?.id);
    return res.status(status.OK).json(result);
  };

  sincronizarMensalidades = async (req: Request, res: Response) => {
    const clienteId = Number(req.params.clienteId);
    const result = await this.s4eSyncService.sincronizarMensalidades(clienteId, req.user?.id);
    return res.status(status.OK).json(result);
  };
}
