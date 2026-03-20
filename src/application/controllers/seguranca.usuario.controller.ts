import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import SegurancaUsuarioMapper from "../mappers/seguranca.usuario.mapper";
import SegurancaUsuarioService from "../services/seguranca.usuario.service";

export default class SegurancaUsuarioController {
  constructor(private readonly usuarioService: SegurancaUsuarioService) {}

  listar = async (_req: Request, res: Response) => {
    const usuarios = await this.usuarioService.listar();
    return res.status(status.OK).json(
      usuarios.map((item) =>
        SegurancaUsuarioMapper.toOutput(item.usuario, item.perfis, item.perfilIds)
      )
    );
  };

  buscarPorId = async (req: Request, res: Response) => {
    const result = await this.usuarioService.buscarPorId(Number(req.params.id));
    return res.status(status.OK).json(
      SegurancaUsuarioMapper.toOutput(result.usuario, result.perfis, result.perfilIds)
    );
  };

  criar = async (req: Request, res: Response) => {
    const result = await this.usuarioService.criar(req.body);
    return res.status(status.CREATED).json(
      SegurancaUsuarioMapper.toOutput(result.usuario, result.perfis, result.perfilIds)
    );
  };

  atualizar = async (req: Request, res: Response) => {
    const result = await this.usuarioService.atualizar(Number(req.params.id), req.body);
    return res.status(status.OK).json(
      SegurancaUsuarioMapper.toOutput(result.usuario, result.perfis, result.perfilIds)
    );
  };

  desativar = async (req: Request, res: Response) => {
    await this.usuarioService.desativar(Number(req.params.id));
    return res.status(status.NO_CONTENT).send();
  };
}
