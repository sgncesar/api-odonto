import { Request, Response } from "express";
import PerformanceOperacionalService from "../services/performance.operacional.service";

export default class PerformanceOperacionalController {
  constructor(private readonly service: PerformanceOperacionalService) {}

  resumo = async (req: Request, res: Response) => {
    const data = await this.service.resumo(req.query.competencia ? String(req.query.competencia) : undefined);
    res.json(data);
  };

  salvarMeta = async (req: Request, res: Response) => {
    const data = await this.service.salvarMeta({
      usuarioId: Number(req.body.usuarioId),
      competencia: String(req.body.competencia || ""),
      metaSimulacoes: Number(req.body.metaSimulacoes ?? 0),
      metaValidacoes: Number(req.body.metaValidacoes ?? 0),
      metaAprovacoes: Number(req.body.metaAprovacoes ?? 0),
      metaEnvios: Number(req.body.metaEnvios ?? 0),
      metaReceita: Number(req.body.metaReceita ?? 0),
      observacao: req.body.observacao ? String(req.body.observacao) : null,
      ativo: req.body.ativo !== false
    });
    res.status(201).json(data);
  };

  salvarComissao = async (req: Request, res: Response) => {
    const data = await this.service.salvarComissao({
      vendedorId: Number(req.body.vendedorId),
      propostaMigracaoId: req.body.propostaMigracaoId ? Number(req.body.propostaMigracaoId) : null,
      clienteId: req.body.clienteId ? Number(req.body.clienteId) : null,
      competencia: String(req.body.competencia || ""),
      descricao: String(req.body.descricao || ""),
      baseCalculo: Number(req.body.baseCalculo ?? 0),
      percentual: Number(req.body.percentual ?? 0),
      valor: Number(req.body.valor ?? 0),
      status: req.body.status ? String(req.body.status) : undefined,
      observacao: req.body.observacao ? String(req.body.observacao) : null
    });
    res.status(201).json(data);
  };

  salvarPremiacao = async (req: Request, res: Response) => {
    const data = await this.service.salvarPremiacao({
      vendedorId: Number(req.body.vendedorId),
      competencia: String(req.body.competencia || ""),
      titulo: String(req.body.titulo || ""),
      criterio: req.body.criterio ? String(req.body.criterio) : null,
      valor: Number(req.body.valor ?? 0),
      status: req.body.status ? String(req.body.status) : undefined,
      observacao: req.body.observacao ? String(req.body.observacao) : null
    });
    res.status(201).json(data);
  };
}
