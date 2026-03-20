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
const indice_reajuste_mapper_1 = __importDefault(require("../mappers/indice.reajuste.mapper"));
class IndiceReajusteService {
    constructor(indiceReajusteRepository) {
        this.indiceReajusteRepository = indiceReajusteRepository;
    }
    validarEntity(entity) {
        const p = entity.props;
        if (!p.indice_nome) {
            throw new AppError_1.default("Indice e obrigatorio", status.BAD_REQUEST);
        }
        if (Number.isNaN(p.periodo_inicio.getTime()) || Number.isNaN(p.periodo_fim.getTime())) {
            throw new AppError_1.default("Periodo invalido", status.BAD_REQUEST);
        }
        if (p.periodo_fim < p.periodo_inicio) {
            throw new AppError_1.default("Periodo final menor que periodo inicial", status.BAD_REQUEST);
        }
    }
    async listar(filters) {
        return this.indiceReajusteRepository.listar(filters);
    }
    async buscarPorId(id) {
        const item = await this.indiceReajusteRepository.getById(id);
        if (!item) {
            throw new AppError_1.default("Indice de reajuste nao encontrado", status.NOT_FOUND);
        }
        return item;
    }
    async criar(input) {
        const entity = indice_reajuste_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        const existente = await this.indiceReajusteRepository.getByPeriodo(entity.props.indice_nome, entity.props.periodo_inicio, entity.props.periodo_fim);
        if (existente) {
            throw new AppError_1.default("Ja existe indice para esse periodo", status.CONFLICT);
        }
        return this.indiceReajusteRepository.insert(entity);
    }
    async atualizar(id, input) {
        const atual = await this.indiceReajusteRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Indice de reajuste nao encontrado", status.NOT_FOUND);
        }
        const entity = indice_reajuste_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        const existente = await this.indiceReajusteRepository.getByPeriodo(entity.props.indice_nome, entity.props.periodo_inicio, entity.props.periodo_fim);
        if (existente && Number(existente.props.id) !== id) {
            throw new AppError_1.default("Ja existe indice para esse periodo", status.CONFLICT);
        }
        return this.indiceReajusteRepository.update(id, entity);
    }
}
exports.default = IndiceReajusteService;
