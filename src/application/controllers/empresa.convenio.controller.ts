import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import EmpresaConvenioMapper from "../mappers/empresa.convenio.mapper";
import EmpresaConvenioService from "../services/empresa.convenio.service";

export default class EmpresaConvenioController {
  constructor(private readonly service: EmpresaConvenioService) {}

  listar = async (_req: Request, res: Response) => {
    const data = await this.service.listar();
    return res.status(status.OK).json(EmpresaConvenioMapper.toOutputList(data));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const data = await this.service.buscarPorId(Number(req.params.id));
    return res.status(status.OK).json(EmpresaConvenioMapper.toOutput(data));
  };

  criar = async (req: Request, res: Response) => {
    const data = await this.service.criar(req.body);
    return res.status(status.CREATED).json(EmpresaConvenioMapper.toOutput(data));
  };

  atualizar = async (req: Request, res: Response) => {
    const data = await this.service.atualizar(Number(req.params.id), req.body);
    return res.status(status.OK).json(EmpresaConvenioMapper.toOutput(data));
  };

  inativar = async (req: Request, res: Response) => {
    await this.service.inativar(Number(req.params.id));
    return res.status(status.NO_CONTENT).send();
  };
}
