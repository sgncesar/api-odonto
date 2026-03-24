import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import SimulacaoMigracaoMapper from "../mappers/simulacao.migracao.mapper";
import SimulacaoMigracaoService from "../services/simulacao.migracao.service";

export default class SimulacaoMigracaoController {
  constructor(private readonly simulacaoService: SimulacaoMigracaoService) {}

  listar = async (_req: Request, res: Response) => {
    const simulacoes = await this.simulacaoService.listar();
    return res.status(status.OK).json(SimulacaoMigracaoMapper.toOutputList(simulacoes));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const result = await this.simulacaoService.buscarPorId(Number(req.params.id));
    return res.status(status.OK).json(
      SimulacaoMigracaoMapper.toOutput(result.simulacao, result.itens)
    );
  };

  criar = async (req: Request, res: Response) => {
    const result = await this.simulacaoService.criar(req.body, req.user?.id);
    return res.status(status.CREATED).json(
      SimulacaoMigracaoMapper.toOutput(result.simulacao, result.itens)
    );
  };

  aprovar = async (req: Request, res: Response) => {
    const simulacao = await this.simulacaoService.aprovar(Number(req.params.id), req.user?.id);
    return res.status(status.OK).json(SimulacaoMigracaoMapper.toOutput(simulacao));
  };

  excluir = async (req: Request, res: Response) => {
    await this.simulacaoService.excluir(Number(req.params.id));
    return res.status(status.NO_CONTENT).send();
  };
}
