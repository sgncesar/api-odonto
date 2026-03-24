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
const plano_mapper_1 = __importDefault(require("../mappers/plano.mapper"));
class PlanoController {
    constructor(planoService) {
        this.planoService = planoService;
        this.listar = async (req, res) => {
            const planos = await this.planoService.listar({
                q: req.query.q ? String(req.query.q) : undefined,
                modalidade: req.query.modalidade ? String(req.query.modalidade) : undefined,
                ativo: req.query.ativo !== undefined ? String(req.query.ativo) === "true" : undefined,
                s4eEmpresaId: req.query.s4eEmpresaId ? Number(req.query.s4eEmpresaId) : undefined
            });
            return res.status(status.OK).json(plano_mapper_1.default.toOutputList(planos));
        };
        this.buscarPorId = async (req, res) => {
            const id = Number(req.params.id);
            const plano = await this.planoService.buscarPorId(id);
            return res.status(status.OK).json(plano_mapper_1.default.toOutput(plano));
        };
        this.criar = async (req, res) => {
            const plano = await this.planoService.criar(req.body);
            return res.status(status.CREATED).json(plano_mapper_1.default.toOutput(plano));
        };
        this.atualizar = async (req, res) => {
            const id = Number(req.params.id);
            const plano = await this.planoService.atualizar(id, req.body);
            return res.status(status.OK).json(plano_mapper_1.default.toOutput(plano));
        };
        this.inativar = async (req, res) => {
            const id = Number(req.params.id);
            await this.planoService.inativar(id);
            return res.status(status.NO_CONTENT).send();
        };
        this.previewImportacaoS4E = async (req, res) => {
            const result = await this.planoService.previewImportacaoS4E(req.body);
            return res.status(status.OK).json(result);
        };
        this.importarS4E = async (req, res) => {
            const result = await this.planoService.importarS4E(req.body);
            return res.status(status.OK).json(result);
        };
    }
}
exports.default = PlanoController;
