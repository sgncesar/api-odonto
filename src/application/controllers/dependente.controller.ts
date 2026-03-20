import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import DependenteMapper from "../mappers/dependente.mapper";
import DependenteService from "../services/dependente.service";

export default class DependenteController {
  constructor(private readonly dependenteService: DependenteService) {}

  listarPorClienteId = async (req: Request, res: Response) => {
    const clienteId = Number(req.params.clienteId);
    const dependentes = await this.dependenteService.listarPorClienteId(clienteId);
    return res.status(status.OK).json(DependenteMapper.toOutputList(dependentes));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const dependente = await this.dependenteService.buscarPorId(id);
    return res.status(status.OK).json(DependenteMapper.toOutput(dependente));
  };

  criar = async (req: Request, res: Response) => {
    const dependente = await this.dependenteService.criar(req.body);
    return res.status(status.CREATED).json(DependenteMapper.toOutput(dependente));
  };

  atualizar = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const dependente = await this.dependenteService.atualizar(id, req.body);
    return res.status(status.OK).json(DependenteMapper.toOutput(dependente));
  };

  inativar = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await this.dependenteService.inativar(id);
    return res.status(status.NO_CONTENT).send();
  };
}
