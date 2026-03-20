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
const dependente_mapper_1 = __importDefault(require("../mappers/dependente.mapper"));
class DependenteService {
    constructor(dependenteRepository, clienteRepository) {
        this.dependenteRepository = dependenteRepository;
        this.clienteRepository = clienteRepository;
    }
    async validarCpfUnico(cpf, currentId) {
        if (!cpf) {
            return;
        }
        const existente = await this.dependenteRepository.getByCpf(cpf);
        if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
            throw new AppError_1.default("CPF ja cadastrado para outro dependente", status.CONFLICT);
        }
    }
    validarEntity(entity) {
        if (!entity.props.nome || entity.props.nome.length < 3) {
            throw new AppError_1.default("Nome do dependente e obrigatorio", status.BAD_REQUEST);
        }
    }
    async validarCliente(clienteId) {
        const cliente = await this.clienteRepository.getById(clienteId);
        if (!cliente) {
            throw new AppError_1.default("Cliente nao encontrado", status.NOT_FOUND);
        }
    }
    async listarPorClienteId(clienteId) {
        await this.validarCliente(clienteId);
        return this.dependenteRepository.listarPorClienteId(clienteId);
    }
    async buscarPorId(id) {
        const dependente = await this.dependenteRepository.getById(id);
        if (!dependente) {
            throw new AppError_1.default("Dependente nao encontrado", status.NOT_FOUND);
        }
        return dependente;
    }
    async criar(input) {
        await this.validarCliente(Number(input.clienteId));
        const entity = dependente_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCpfUnico(entity.props.cpf);
        return this.dependenteRepository.insert(entity);
    }
    async atualizar(id, input) {
        const atual = await this.dependenteRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Dependente nao encontrado", status.NOT_FOUND);
        }
        await this.validarCliente(Number(input.clienteId));
        const entity = dependente_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCpfUnico(entity.props.cpf, id);
        return this.dependenteRepository.update(id, entity);
    }
    async inativar(id) {
        const atual = await this.dependenteRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Dependente nao encontrado", status.NOT_FOUND);
        }
        await this.dependenteRepository.inativar(id);
    }
}
exports.default = DependenteService;
