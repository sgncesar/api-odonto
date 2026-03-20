import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import CatalogoCarteiraService from "../services/catalogo.carteira.service";

export default class CatalogoCarteiraController {
  constructor(private readonly service: CatalogoCarteiraService) {}

  listarBase = async (_req: Request, res: Response) => {
    const data = await this.service.listarBase();
    return res.status(status.OK).json(data);
  };
}

