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
const AppError_1 = __importDefault(require("../errors/AppError"));
const status = __importStar(require("../../constraints/http.status"));
const empresa_convenio_mapper_1 = __importDefault(require("../mappers/empresa.convenio.mapper"));
class EmpresaConvenioService {
    constructor(repository) {
        this.repository = repository;
    }
    async listar() {
        return this.repository.listar();
    }
    async buscarPorId(id) {
        const item = await this.repository.getById(id);
        if (!item)
            throw new AppError_1.default("Empresa nao encontrada", status.NOT_FOUND);
        return item;
    }
    async criar(input) {
        const entity = empresa_convenio_mapper_1.default.toEntity(input);
        if (!entity.props.nome_fantasia)
            throw new AppError_1.default("Nome fantasia e obrigatorio", status.BAD_REQUEST);
        return this.repository.insert(entity);
    }
    async atualizar(id, input) {
        await this.buscarPorId(id);
        const entity = empresa_convenio_mapper_1.default.toEntity(input);
        if (!entity.props.nome_fantasia)
            throw new AppError_1.default("Nome fantasia e obrigatorio", status.BAD_REQUEST);
        return this.repository.update(id, entity);
    }
    async inativar(id) {
        await this.buscarPorId(id);
        await this.repository.inativar(id);
    }
}
exports.default = EmpresaConvenioService;
