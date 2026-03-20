import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import PropostaMigracaoMapper from "../mappers/proposta.migracao.mapper";
import PropostaMigracaoService from "../services/proposta.migracao.service";

export default class PropostaMigracaoController {
  constructor(private readonly propostaService: PropostaMigracaoService) {}

  listar = async (_req: Request, res: Response) => {
    const propostas = await this.propostaService.listar();
    return res.status(status.OK).json(PropostaMigracaoMapper.toOutputList(propostas));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const result = await this.propostaService.buscarPorId(Number(req.params.id));
    return res.status(status.OK).json(
      PropostaMigracaoMapper.toOutput(result.proposta, result.aprovacoes)
    );
  };

  criar = async (req: Request, res: Response) => {
    const result = await this.propostaService.criar(req.body, req.user?.id);
    return res.status(status.CREATED).json(
      PropostaMigracaoMapper.toOutput(result.proposta, result.aprovacoes)
    );
  };

  aprovar = async (req: Request, res: Response) => {
    const result = await this.propostaService.aprovar(Number(req.params.id), req.body, req.user?.id);
    return res.status(status.OK).json(
      PropostaMigracaoMapper.toOutput(result.proposta, result.aprovacoes)
    );
  };

  reprovar = async (req: Request, res: Response) => {
    const result = await this.propostaService.reprovar(Number(req.params.id), req.body, req.user?.id);
    return res.status(status.OK).json(
      PropostaMigracaoMapper.toOutput(result.proposta, result.aprovacoes)
    );
  };

  enviarParaS4E = async (req: Request, res: Response) => {
    const result = await this.propostaService.enviarParaS4E(Number(req.params.id), req.body, req.user?.id);
    return res.status(status.OK).json(
      PropostaMigracaoMapper.toOutput(result.proposta, result.aprovacoes)
    );
  };
}
