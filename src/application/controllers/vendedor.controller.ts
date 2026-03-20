import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import VendedorMapper from "../mappers/vendedor.mapper";
import VendedorService from "../services/vendedor.service";

export default class VendedorController {
  constructor(private readonly service: VendedorService) {}

  listar = async (_req: Request, res: Response) => {
    const data = await this.service.listar();
    return res.status(status.OK).json(VendedorMapper.toOutputList(data));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const data = await this.service.buscarPorId(Number(req.params.id));
    return res.status(status.OK).json(VendedorMapper.toOutput(data));
  };

  criar = async (req: Request, res: Response) => {
    const data = await this.service.criar(req.body);
    return res.status(status.CREATED).json(VendedorMapper.toOutput(data));
  };

  atualizar = async (req: Request, res: Response) => {
    const data = await this.service.atualizar(Number(req.params.id), req.body);
    return res.status(status.OK).json(VendedorMapper.toOutput(data));
  };

  inativar = async (req: Request, res: Response) => {
    await this.service.inativar(Number(req.params.id));
    return res.status(status.NO_CONTENT).send();
  };
}
