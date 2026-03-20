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
const perfil_entity_1 = __importDefault(require("../../domain/entity/perfil.entity"));
class PerfilService {
    constructor(perfilRepository) {
        this.perfilRepository = perfilRepository;
    }
    async listar() {
        return this.perfilRepository.listar();
    }
    async buscarPorId(id) {
        const perfil = await this.perfilRepository.getById(id);
        if (!perfil) {
            throw new AppError_1.default("Perfil nao encontrado", status.NOT_FOUND);
        }
        const permissoes = await this.perfilRepository.listarPermissoes(id);
        return { perfil, permissoes };
    }
    async criar(input) {
        const nome = String(input.nome || "").trim();
        if (!nome) {
            throw new AppError_1.default("Nome do perfil e obrigatorio", status.BAD_REQUEST);
        }
        const existente = await this.perfilRepository.getByNome(nome);
        if (existente) {
            throw new AppError_1.default("Perfil ja cadastrado", status.CONFLICT);
        }
        const perfil = await this.perfilRepository.create(new perfil_entity_1.default({
            nome,
            descricao: input.descricao?.trim() || null,
            ativo: input.ativo !== false
        }));
        await this.perfilRepository.substituirPermissoes(Number(perfil.props.id), (input.permissaoIds || []).map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0));
        return this.buscarPorId(Number(perfil.props.id));
    }
    async atualizar(id, input) {
        const atual = await this.perfilRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Perfil nao encontrado", status.NOT_FOUND);
        }
        const nome = String(input.nome || atual.props.nome || "").trim();
        if (!nome) {
            throw new AppError_1.default("Nome do perfil e obrigatorio", status.BAD_REQUEST);
        }
        const existente = await this.perfilRepository.getByNome(nome);
        if (existente && Number(existente.props.id) !== id) {
            throw new AppError_1.default("Perfil ja cadastrado", status.CONFLICT);
        }
        await this.perfilRepository.update(id, new perfil_entity_1.default({
            ...atual.props,
            nome,
            descricao: input.descricao?.trim() ?? atual.props.descricao ?? null,
            ativo: input.ativo ?? atual.props.ativo ?? true
        }));
        if (input.permissaoIds) {
            await this.perfilRepository.substituirPermissoes(id, input.permissaoIds.map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0));
        }
        return this.buscarPorId(id);
    }
    async excluir(id) {
        const atual = await this.perfilRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Perfil nao encontrado", status.NOT_FOUND);
        }
        await this.perfilRepository.delete(id);
    }
}
exports.default = PerfilService;
