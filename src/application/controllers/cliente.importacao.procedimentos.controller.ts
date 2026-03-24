import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import ClienteImportacaoProcedimentosService from "../services/cliente.importacao.procedimentos.service";

export default class ClienteImportacaoProcedimentosController {
  constructor(private readonly service: ClienteImportacaoProcedimentosService) {}

  preview = async (req: Request, res: Response) => {
    const data = await this.service.preview(req.body);
    return res.status(status.OK).json(data);
  };

  importar = async (req: Request, res: Response) => {
    const data = await this.service.importar(req.body);
    return res.status(status.OK).json(data);
  };
}
