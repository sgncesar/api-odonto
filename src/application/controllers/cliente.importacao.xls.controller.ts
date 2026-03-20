import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import ClienteImportacaoXlsService from "../services/cliente.importacao.xls.service";

export default class ClienteImportacaoXlsController {
  constructor(private readonly service: ClienteImportacaoXlsService) {}

  preview = async (req: Request, res: Response) => {
    const data = await this.service.preview(req.body);
    return res.status(status.OK).json(data);
  };

  importar = async (req: Request, res: Response) => {
    const data = await this.service.importar(req.body);
    return res.status(status.OK).json(data);
  };
}
