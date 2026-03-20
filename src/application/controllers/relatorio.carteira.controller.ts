import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import RelatorioCarteiraService from "../services/relatorio.carteira.service";

export default class RelatorioCarteiraController {
  constructor(private readonly service: RelatorioCarteiraService) {}

  private parseFilters(req: Request) {
    return {
      q: req.query.q ? String(req.query.q) : undefined,
      vendedorId: req.query.vendedorId ? Number(req.query.vendedorId) : undefined,
      empresaConvenioId: req.query.empresaConvenioId ? Number(req.query.empresaConvenioId) : undefined,
      reparticaoId: req.query.reparticaoId ? Number(req.query.reparticaoId) : undefined,
      formaPagamentoId: req.query.formaPagamentoId ? Number(req.query.formaPagamentoId) : undefined,
      semVendedor: req.query.semVendedor !== undefined ? String(req.query.semVendedor) === "true" : undefined,
      situacao: req.query.situacao ? String(req.query.situacao) : undefined,
      ativo: req.query.ativo !== undefined ? String(req.query.ativo) === "true" : undefined
    };
  }

  resumo = async (_req: Request, res: Response) => {
    const data = await this.service.resumo();
    return res.status(status.OK).json(data);
  };

  listarClientes = async (req: Request, res: Response) => {
    const data = await this.service.listarClientes(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  exportarCsv = async (req: Request, res: Response) => {
    const csv = await this.service.exportarCsv(this.parseFilters(req));
    const timestamp = new Date().toISOString().slice(0, 10);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="relatorio-carteira-${timestamp}.csv"`);

    return res.status(status.OK).send(`\uFEFF${csv}`);
  };
}
