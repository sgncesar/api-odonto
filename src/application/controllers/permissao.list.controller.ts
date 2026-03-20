import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import PermissaoListMapper from "../mappers/permissao.list.mapper";
import PermissaoListService from "../services/permissao.list.service";

export default class PermissaoListController {
  constructor(private readonly permissaoService: PermissaoListService) {}

  listar = async (_req: Request, res: Response) => {
    const permissoes = await this.permissaoService.listarTodas();
    return res.status(status.OK).json(PermissaoListMapper.toOutputList(permissoes));
  };
}
