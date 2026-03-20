import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import IndiceReajusteMapper from "../mappers/indice.reajuste.mapper";
import IndiceReajusteService from "../services/indice.reajuste.service";

export default class IndiceReajusteController {
  constructor(private readonly indiceReajusteService: IndiceReajusteService) {}

  listar = async (req: Request, res: Response) => {
    const itens = await this.indiceReajusteService.listar({
      indiceNome: req.query.indiceNome ? String(req.query.indiceNome) : undefined,
      ano: req.query.ano ? Number(req.query.ano) : undefined
    });
    return res.status(status.OK).json(IndiceReajusteMapper.toOutputList(itens));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const item = await this.indiceReajusteService.buscarPorId(Number(req.params.id));
    return res.status(status.OK).json(IndiceReajusteMapper.toOutput(item));
  };

  criar = async (req: Request, res: Response) => {
    const item = await this.indiceReajusteService.criar(req.body);
    return res.status(status.CREATED).json(IndiceReajusteMapper.toOutput(item));
  };

  atualizar = async (req: Request, res: Response) => {
    const item = await this.indiceReajusteService.atualizar(Number(req.params.id), req.body);
    return res.status(status.OK).json(IndiceReajusteMapper.toOutput(item));
  };
}
