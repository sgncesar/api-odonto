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
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const AppError_1 = __importDefault(require("../errors/AppError"));
const status = __importStar(require("../../constraints/http.status"));
const usuario_entity_1 = __importDefault(require("../../domain/entity/usuario.entity"));
class SegurancaUsuarioService {
    constructor(usuarioRepository, usuarioPerfilRepository) {
        this.usuarioRepository = usuarioRepository;
        this.usuarioPerfilRepository = usuarioPerfilRepository;
    }
    async listar() {
        const usuarios = await this.usuarioRepository.listar();
        const enriched = [];
        for (const usuario of usuarios) {
            const usuarioId = Number(usuario.props.id);
            enriched.push({
                usuario,
                perfis: await this.usuarioPerfilRepository.listarPerfisDoUsuario(usuarioId),
                perfilIds: await this.usuarioPerfilRepository.listarPerfilIdsDoUsuario(usuarioId)
            });
        }
        return enriched;
    }
    async buscarPorId(id) {
        const usuario = await this.usuarioRepository.getById(id);
        if (!usuario) {
            throw new AppError_1.default("Usuario nao encontrado", status.NOT_FOUND);
        }
        return {
            usuario,
            perfis: await this.usuarioPerfilRepository.listarPerfisDoUsuario(id),
            perfilIds: await this.usuarioPerfilRepository.listarPerfilIdsDoUsuario(id)
        };
    }
    normalizeSupervisor(input, atual) {
        const supervisorUsuarioId = input.supervisorUsuarioId === undefined
            ? atual?.props.supervisor_usuario_id ?? null
            : input.supervisorUsuarioId
                ? Number(input.supervisorUsuarioId)
                : null;
        if (supervisorUsuarioId && atual?.props.id && Number(atual.props.id) === supervisorUsuarioId) {
            throw new AppError_1.default("O usuario nao pode ser supervisor dele mesmo", status.BAD_REQUEST);
        }
        return supervisorUsuarioId;
    }
    async criar(input) {
        const nome = String(input.nome || "").trim();
        const email = String(input.email || "").trim().toLowerCase();
        const senha = String(input.senha || "").trim();
        if (!nome || !email || !senha) {
            throw new AppError_1.default("Nome, email e senha sao obrigatorios", status.BAD_REQUEST);
        }
        if (await this.usuarioRepository.existsByEmail(email)) {
            throw new AppError_1.default("Email ja cadastrado", status.CONFLICT);
        }
        const supervisorUsuarioId = this.normalizeSupervisor(input, null);
        const usuario = await this.usuarioRepository.insert(new usuario_entity_1.default({
            nome,
            email,
            senha_hash: await bcryptjs_1.default.hash(senha, 10),
            ativo: input.ativo !== false,
            adesionista: input.adesionista === true,
            operador: input.operador === true,
            supervisor: input.supervisor === true,
            supervisor_usuario_id: supervisorUsuarioId
        }));
        await this.usuarioPerfilRepository.substituirPerfis(Number(usuario.props.id), (input.perfilIds || []).map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0));
        return this.buscarPorId(Number(usuario.props.id));
    }
    async atualizar(id, input) {
        const atual = await this.usuarioRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Usuario nao encontrado", status.NOT_FOUND);
        }
        const nome = String(input.nome || atual.props.nome || "").trim();
        const email = String(input.email || atual.props.email || "").trim().toLowerCase();
        if (!nome || !email) {
            throw new AppError_1.default("Nome e email sao obrigatorios", status.BAD_REQUEST);
        }
        if (await this.usuarioRepository.existsByEmail(email, id)) {
            throw new AppError_1.default("Email ja cadastrado", status.CONFLICT);
        }
        let senhaHash = atual.props.senha_hash;
        if (String(input.senha || "").trim()) {
            senhaHash = await bcryptjs_1.default.hash(String(input.senha).trim(), 10);
        }
        const supervisorUsuarioId = this.normalizeSupervisor(input, atual);
        await this.usuarioRepository.update(id, new usuario_entity_1.default({
            ...atual.props,
            nome,
            email,
            senha_hash: senhaHash,
            ativo: input.ativo ?? atual.props.ativo ?? true,
            adesionista: input.adesionista ?? atual.props.adesionista ?? false,
            operador: input.operador ?? atual.props.operador ?? false,
            supervisor: input.supervisor ?? atual.props.supervisor ?? false,
            supervisor_usuario_id: supervisorUsuarioId
        }));
        if (input.perfilIds) {
            await this.usuarioPerfilRepository.substituirPerfis(id, input.perfilIds.map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0));
        }
        return this.buscarPorId(id);
    }
    async desativar(id) {
        const atual = await this.usuarioRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Usuario nao encontrado", status.NOT_FOUND);
        }
        await this.usuarioRepository.desativar(id);
    }
}
exports.default = SegurancaUsuarioService;
