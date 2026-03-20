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
        this.exportarCsv = async (req, res) => {
            const csv = await this.service.exportarCsv(this.parseFilters(req));
            const timestamp = new Date().toISOString().slice(0, 10);
            res.setHeader("Content-Type", "text/csv; charset=utf-8");
            res.setHeader("Content-Disposition", `attachment; filename="relatorio-carteira-${timestamp}.csv"`);
            return res.status(status.OK).send(`\uFEFF${csv}`);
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
}
exports.default = RelatorioCarteiraController;
