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
const indice_reajuste_mapper_1 = __importDefault(require("../mappers/indice.reajuste.mapper"));
class IndiceReajusteController {
    constructor(indiceReajusteService) {
        this.indiceReajusteService = indiceReajusteService;
        this.listar = async (req, res) => {
            const itens = await this.indiceReajusteService.listar({
                indiceNome: req.query.indiceNome ? String(req.query.indiceNome) : undefined,
                ano: req.query.ano ? Number(req.query.ano) : undefined
            });
            return res.status(status.OK).json(indice_reajuste_mapper_1.default.toOutputList(itens));
        };
        this.buscarPorId = async (req, res) => {
            const item = await this.indiceReajusteService.buscarPorId(Number(req.params.id));
            return res.status(status.OK).json(indice_reajuste_mapper_1.default.toOutput(item));
        };
        this.criar = async (req, res) => {
            const item = await this.indiceReajusteService.criar(req.body);
            return res.status(status.CREATED).json(indice_reajuste_mapper_1.default.toOutput(item));
        };
        this.atualizar = async (req, res) => {
            const item = await this.indiceReajusteService.atualizar(Number(req.params.id), req.body);
            return res.status(status.OK).json(indice_reajuste_mapper_1.default.toOutput(item));
        };
    }
}
exports.default = IndiceReajusteController;
