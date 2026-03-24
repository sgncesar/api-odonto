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

  private sendCsv(res: Response, fileName: string, csv: string) {
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    return res.status(status.OK).send(`\uFEFF${csv}`);
  }

  resumo = async (_req: Request, res: Response) => {
    const data = await this.service.resumo();
    return res.status(status.OK).json(data);
  };

  listarClientes = async (req: Request, res: Response) => {
    const data = await this.service.listarClientes(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  listarTelefones = async (req: Request, res: Response) => {
    const data = await this.service.listarTelefones(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  listarEmails = async (req: Request, res: Response) => {
    const data = await this.service.listarEmails(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  listarResumoVendedores = async (req: Request, res: Response) => {
    const data = await this.service.listarResumoVendedores(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  listarResumoEmpresas = async (req: Request, res: Response) => {
    const data = await this.service.listarResumoEmpresas(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  listarSemVendedor = async (req: Request, res: Response) => {
    const data = await this.service.listarSemVendedor(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  listarOperacoesConcluidasPorVendedor = async (req: Request, res: Response) => {
    const data = await this.service.listarOperacoesConcluidasPorVendedor(this.parseFilters(req));
    return res.status(status.OK).json(data);
  };

  exportarCsv = async (req: Request, res: Response) => {
    const csv = await this.service.exportarCsv(this.parseFilters(req));
    const timestamp = new Date().toISOString().slice(0, 10);
    return this.sendCsv(res, `relatorio-carteira-${timestamp}.csv`, csv);
  };

  exportarTelefonesCsv = async (req: Request, res: Response) => {
    const csv = await this.service.exportarTelefonesCsv(this.parseFilters(req));
    const timestamp = new Date().toISOString().slice(0, 10);
    return this.sendCsv(res, `relatorio-telefones-${timestamp}.csv`, csv);
  };

  exportarEmailsCsv = async (req: Request, res: Response) => {
    const csv = await this.service.exportarEmailsCsv(this.parseFilters(req));
    const timestamp = new Date().toISOString().slice(0, 10);
    return this.sendCsv(res, `relatorio-emails-${timestamp}.csv`, csv);
  };

  exportarResumoVendedoresCsv = async (req: Request, res: Response) => {
    const rows = await this.service.listarResumoVendedores(this.parseFilters(req));
    const csv = await this.service.exportarResumoOperacionalCsv(rows, "VENDEDOR_ID");
    const timestamp = new Date().toISOString().slice(0, 10);
    return this.sendCsv(res, `relatorio-vendedores-${timestamp}.csv`, csv);
  };

  exportarResumoEmpresasCsv = async (req: Request, res: Response) => {
    const rows = await this.service.listarResumoEmpresas(this.parseFilters(req));
    const csv = await this.service.exportarResumoOperacionalCsv(rows, "EMPRESA_ID");
    const timestamp = new Date().toISOString().slice(0, 10);
    return this.sendCsv(res, `relatorio-empresas-${timestamp}.csv`, csv);
  };

  exportarSemVendedorCsv = async (req: Request, res: Response) => {
    const csv = await this.service.exportarCsv({ ...this.parseFilters(req), semVendedor: true });
    const timestamp = new Date().toISOString().slice(0, 10);
    return this.sendCsv(res, `relatorio-sem-vendedor-${timestamp}.csv`, csv);
  };

  exportarOperacoesConcluidasCsv = async (req: Request, res: Response) => {
    const rows = await this.service.listarOperacoesConcluidasPorVendedor(this.parseFilters(req));
    const csv = await this.service.exportarResumoOperacionalCsv(rows, "VENDEDOR_ID");
    const timestamp = new Date().toISOString().slice(0, 10);
    return this.sendCsv(res, `relatorio-operacoes-vendedor-${timestamp}.csv`, csv);
  };
}
