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
const proposta_migracao_mapper_1 = __importDefault(require("../mappers/proposta.migracao.mapper"));
class PropostaMigracaoController {
    constructor(propostaService) {
        this.propostaService = propostaService;
        this.listar = async (_req, res) => {
            const propostas = await this.propostaService.listar();
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutputList(propostas));
        };
        this.listarValidadores = async (req, res) => {
            const validadores = await this.propostaService.listarValidadores(req.user?.id);
            return res.status(status.OK).json(validadores);
        };
        this.buscarPorId = async (req, res) => {
            const result = await this.propostaService.buscarPorId(Number(req.params.id));
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.criar = async (req, res) => {
            const result = await this.propostaService.criar(req.body, req.user?.id);
            return res.status(status.CREATED).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.salvarValidacao = async (req, res) => {
            const result = await this.propostaService.salvarValidacao(Number(req.params.id), req.body, req.user?.id);
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.iniciarValidacao = async (req, res) => {
            const result = await this.propostaService.iniciarValidacao(Number(req.params.id), req.body, req.user?.id);
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.registrarPendencia = async (req, res) => {
            const result = await this.propostaService.registrarPendencia(Number(req.params.id), req.body, req.user?.id);
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.aprovar = async (req, res) => {
            const result = await this.propostaService.aprovar(Number(req.params.id), req.body, req.user?.id);
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.reprovar = async (req, res) => {
            const result = await this.propostaService.reprovar(Number(req.params.id), req.body, req.user?.id);
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.enviarParaS4E = async (req, res) => {
            const result = await this.propostaService.enviarParaS4E(Number(req.params.id), req.body, req.user?.id);
            return res.status(status.OK).json(proposta_migracao_mapper_1.default.toOutput(result.proposta, result.aprovacoes));
        };
        this.excluir = async (req, res) => {
            await this.propostaService.excluir(Number(req.params.id));
            return res.status(status.NO_CONTENT).send();
        };
    }
}
exports.default = PropostaMigracaoController;
