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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const status = __importStar(require("../../constraints/http.status"));
const cliente_detalhe_mapper_1 = __importDefault(require("../mappers/cliente.detalhe.mapper"));
const cliente_mapper_1 = __importDefault(require("../mappers/cliente.mapper"));
class ClienteController {
    constructor(clienteService) {
        this.clienteService = clienteService;
        this.listar = async (req, res) => {
            const clientes = await this.clienteService.listar({
                q: req.query.q ? String(req.query.q) : undefined,
                vendedorId: req.query.vendedorId ? Number(req.query.vendedorId) : undefined,
                empresaConvenioId: req.query.empresaConvenioId ? Number(req.query.empresaConvenioId) : undefined,
                reparticaoId: req.query.reparticaoId ? Number(req.query.reparticaoId) : undefined,
                formaPagamentoId: req.query.formaPagamentoId ? Number(req.query.formaPagamentoId) : undefined,
                semVendedor: req.query.semVendedor !== undefined ? String(req.query.semVendedor) === "true" : undefined,
                situacao: req.query.situacao ? String(req.query.situacao) : undefined,
                ativo: req.query.ativo !== undefined ? String(req.query.ativo) === "true" : undefined
            });
            return res.status(status.OK).json(cliente_mapper_1.default.toOutputList(clientes));
        };
        this.buscarPorId = async (req, res) => {
            const id = Number(req.params.id);
            const cliente = await this.clienteService.buscarPorId(id);
            return res.status(status.OK).json(cliente_mapper_1.default.toOutput(cliente));
        };
        this.buscarDetalhePorId = async (req, res) => {
            const id = Number(req.params.id);
            const detalhe = await this.clienteService.buscarDetalhePorId(id);
            return res.status(status.OK).json(cliente_detalhe_mapper_1.default.toOutput(detalhe));
        };
        this.criarPagamento = async (req, res) => {
            const clienteId = Number(req.params.id);
            const item = await this.clienteService.criarPagamento(clienteId, req.body);
            return res.status(status.CREATED).json(item);
        };
        this.criarTratamento = async (req, res) => {
            const clienteId = Number(req.params.id);
            const item = await this.clienteService.criarTratamento(clienteId, req.body);
            return res.status(status.CREATED).json(item);
        };
        this.criar = async (req, res) => {
            const cliente = await this.clienteService.criar(req.body);
            return res.status(status.CREATED).json(cliente_mapper_1.default.toOutput(cliente));
        };
        this.atualizar = async (req, res) => {
            const id = Number(req.params.id);
            const cliente = await this.clienteService.atualizar(id, req.body);
            return res.status(status.OK).json(cliente_mapper_1.default.toOutput(cliente));
        };
        this.inativar = async (req, res) => {
            const id = Number(req.params.id);
            await this.clienteService.inativar(id);
            return res.status(status.NO_CONTENT).send();
        };
    }
}
exports.default = ClienteController;
