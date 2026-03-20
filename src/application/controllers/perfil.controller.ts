import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import PerfilMapper from "../mappers/perfil.mapper";
import PerfilService from "../services/perfil.service";

export default class PerfilController {
  constructor(private readonly perfilService: PerfilService) {}

  listar = async (_req: Request, res: Response) => {
    const perfis = await this.perfilService.listar();
    return res.status(status.OK).json(PerfilMapper.toOutputList(perfis));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const result = await this.perfilService.buscarPorId(Number(req.params.id));
    return res.status(status.OK).json(
      PerfilMapper.toOutput(result.perfil, result.permissoes)
    );
  };

  criar = async (req: Request, res: Response) => {
    const result = await this.perfilService.criar(req.body);
    return res.status(status.CREATED).json(
      PerfilMapper.toOutput(result.perfil, result.permissoes)
    );
  };

  atualizar = async (req: Request, res: Response) => {
    const result = await this.perfilService.atualizar(Number(req.params.id), req.body);
    return res.status(status.OK).json(
      PerfilMapper.toOutput(result.perfil, result.permissoes)
    );
  };

  excluir = async (req: Request, res: Response) => {
    await this.perfilService.excluir(Number(req.params.id));
    return res.status(status.NO_CONTENT).send();
  };
}
