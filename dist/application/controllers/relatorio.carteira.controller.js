"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const status = __importStar(require("../../constraints/http.status"));
class RelatorioCarteiraController {
    constructor(service) {
        this.service = service;
        this.resumo = async (_req, res) => {
            const data = await this.service.resumo();
            return res.status(status.OK).json(data);
        };
        this.listarClientes = async (req, res) => {
            const data = await this.service.listarClientes(this.parseFilters(req));
            return res.status(status.OK).json(data);
        };
        this.listarTelefones = async (req, res) => {
            const data = await this.service.listarTelefones(this.parseFilters(req));
            return res.status(status.OK).json(data);
        };
        this.listarEmails = async (req, res) => {
            const data = await this.service.listarEmails(this.parseFilters(req));
            return res.status(status.OK).json(data);
        };
        this.listarResumoVendedores = async (req, res) => {
            const data = await this.service.listarResumoVendedores(this.parseFilters(req));
            return res.status(status.OK).json(data);
        };
        this.listarResumoEmpresas = async (req, res) => {
            const data = await this.service.listarResumoEmpresas(this.parseFilters(req));
            return res.status(status.OK).json(data);
        };
        this.listarSemVendedor = async (req, res) => {
            const data = await this.service.listarSemVendedor(this.parseFilters(req));
            return res.status(status.OK).json(data);
        };
        this.listarOperacoesConcluidasPorVendedor = async (req, res) => {
            const data = await this.service.listarOperacoesConcluidasPorVendedor(this.parseFilters(req));
            return res.status(status.OK).json(data);
        };
        this.exportarCsv = async (req, res) => {
            const csv = await this.service.exportarCsv(this.parseFilters(req));
            const timestamp = new Date().toISOString().slice(0, 10);
            return this.sendCsv(res, `relatorio-carteira-${timestamp}.csv`, csv);
        };
        this.exportarTelefonesCsv = async (req, res) => {
            const csv = await this.service.exportarTelefonesCsv(this.parseFilters(req));
            const timestamp = new Date().toISOString().slice(0, 10);
            return this.sendCsv(res, `relatorio-telefones-${timestamp}.csv`, csv);
        };
        this.exportarEmailsCsv = async (req, res) => {
            const csv = await this.service.exportarEmailsCsv(this.parseFilters(req));
            const timestamp = new Date().toISOString().slice(0, 10);
            return this.sendCsv(res, `relatorio-emails-${timestamp}.csv`, csv);
        };
        this.exportarResumoVendedoresCsv = async (req, res) => {
            const rows = await this.service.listarResumoVendedores(this.parseFilters(req));
            const csv = await this.service.exportarResumoOperacionalCsv(rows, "VENDEDOR_ID");
            const timestamp = new Date().toISOString().slice(0, 10);
            return this.sendCsv(res, `relatorio-vendedores-${timestamp}.csv`, csv);
        };
        this.exportarResumoEmpresasCsv = async (req, res) => {
            const rows = await this.service.listarResumoEmpresas(this.parseFilters(req));
            const csv = await this.service.exportarResumoOperacionalCsv(rows, "EMPRESA_ID");
            const timestamp = new Date().toISOString().slice(0, 10);
            return this.sendCsv(res, `relatorio-empresas-${timestamp}.csv`, csv);
        };
        this.exportarSemVendedorCsv = async (req, res) => {
            const csv = await this.service.exportarCsv({ ...this.parseFilters(req), semVendedor: true });
            const timestamp = new Date().toISOString().slice(0, 10);
            return this.sendCsv(res, `relatorio-sem-vendedor-${timestamp}.csv`, csv);
        };
        this.exportarOperacoesConcluidasCsv = async (req, res) => {
            const rows = await this.service.listarOperacoesConcluidasPorVendedor(this.parseFilters(req));
            const csv = await this.service.exportarResumoOperacionalCsv(rows, "VENDEDOR_ID");
            const timestamp = new Date().toISOString().slice(0, 10);
            return this.sendCsv(res, `relatorio-operacoes-vendedor-${timestamp}.csv`, csv);
        };
    }
    parseFilters(req) {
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
    sendCsv(res, fileName, csv) {
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
        return res.status(status.OK).send(`\uFEFF${csv}`);
    }
}
exports.default = RelatorioCarteiraController;
