import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import PlanoMapper from "../mappers/plano.mapper";
import PlanoService from "../services/plano.service";

export default class PlanoController {
  constructor(private readonly planoService: PlanoService) {}

  listar = async (req: Request, res: Response) => {
    const planos = await this.planoService.listar({
      q: req.query.q ? String(req.query.q) : undefined,
      modalidade: req.query.modalidade ? String(req.query.modalidade) : undefined,
      ativo: req.query.ativo !== undefined ? String(req.query.ativo) === "true" : undefined,
      s4eEmpresaId: req.query.s4eEmpresaId ? Number(req.query.s4eEmpresaId) : undefined
    });

    return res.status(status.OK).json(PlanoMapper.toOutputList(planos));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const plano = await this.planoService.buscarPorId(id);
    return res.status(status.OK).json(PlanoMapper.toOutput(plano));
  };

  criar = async (req: Request, res: Response) => {
    const plano = await this.planoService.criar(req.body);
    return res.status(status.CREATED).json(PlanoMapper.toOutput(plano));
  };

  atualizar = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const plano = await this.planoService.atualizar(id, req.body);
    return res.status(status.OK).json(PlanoMapper.toOutput(plano));
  };

  inativar = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await this.planoService.inativar(id);
    return res.status(status.NO_CONTENT).send();
  };

  previewImportacaoS4E = async (req: Request, res: Response) => {
    const result = await this.planoService.previewImportacaoS4E(req.body);
    return res.status(status.OK).json(result);
  };

  importarS4E = async (req: Request, res: Response) => {
    const result = await this.planoService.importarS4E(req.body);
    return res.status(status.OK).json(result);
  };
}
