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
const plano_mapper_1 = __importDefault(require("../mappers/plano.mapper"));
class PlanoService {
    constructor(planoRepository) {
        this.planoRepository = planoRepository;
    }
    validarEntity(entity) {
        if (!entity.props.nome || entity.props.nome.length < 3) {
            throw new AppError_1.default("Nome do plano e obrigatorio", status.BAD_REQUEST);
        }
        if (!["LEGADO", "NOVO"].includes(entity.props.modalidade)) {
            throw new AppError_1.default("Modalidade do plano invalida", status.BAD_REQUEST);
        }
    }
    async validarCodigoExternoUnico(codigoExterno, currentId) {
        if (!codigoExterno) {
            return;
        }
        const existente = await this.planoRepository.getByCodigoExterno(codigoExterno);
        if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
            throw new AppError_1.default("Codigo externo ja cadastrado para outro plano", status.CONFLICT);
        }
    }
    async listar(filters) {
        return this.planoRepository.listar(filters);
    }
    async buscarPorId(id) {
        const plano = await this.planoRepository.getById(id);
        if (!plano) {
            throw new AppError_1.default("Plano nao encontrado", status.NOT_FOUND);
        }
        return plano;
    }
    async criar(input) {
        const entity = plano_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCodigoExternoUnico(entity.props.codigo_externo);
        return this.planoRepository.insert(entity);
    }
    async atualizar(id, input) {
        const atual = await this.planoRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Plano nao encontrado", status.NOT_FOUND);
        }
        const entity = plano_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCodigoExternoUnico(entity.props.codigo_externo, id);
        return this.planoRepository.update(id, entity);
    }
    async inativar(id) {
        const atual = await this.planoRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Plano nao encontrado", status.NOT_FOUND);
        }
        await this.planoRepository.inativar(id);
    }
}
exports.default = PlanoService;
