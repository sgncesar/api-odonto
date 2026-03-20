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
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const AppError_1 = __importDefault(require("../errors/AppError"));
const status = __importStar(require("../../constraints/http.status"));
class AuthService {
    constructor(usuarioRepository, refreshTokenService, rbacService) {
        this.usuarioRepository = usuarioRepository;
        this.refreshTokenService = refreshTokenService;
        this.rbacService = rbacService;
    }
    async login(email, senha) {
        const usuarioComPerfis = await this.usuarioRepository.getByEmailComPerfis(email);
        if (!usuarioComPerfis || !usuarioComPerfis.props.ativo) {
            throw new AppError_1.default("Usuario ou senha invalidos", status.UNAUTHORIZED);
        }
        const senhaValida = await bcryptjs_1.default.compare(senha, usuarioComPerfis.props.senha_hash);
        if (!senhaValida) {
            throw new AppError_1.default("Usuario ou senha invalidos", status.UNAUTHORIZED);
        }
        const contexto = await this.rbacService.obterContextoPermissoesDoUsuario(usuarioComPerfis.perfis, Number(usuarioComPerfis.props.id));
        const payload = {
            sub: Number(usuarioComPerfis.props.id),
            email: usuarioComPerfis.props.email,
            nome: String(usuarioComPerfis.props.nome || "").trim(),
            perfis: usuarioComPerfis.perfis,
            permissoes: contexto.permissoes,
            permissoes_negadas: contexto.permissoesNegadas
        };
        const access_token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, {
            expiresIn: (process.env.JWT_EXPIRES_IN || "15m")
        });
        const refresh_token = await this.refreshTokenService.gerar(Number(usuarioComPerfis.props.id));
        await this.usuarioRepository.updateUltimoLogin(Number(usuarioComPerfis.props.id));
        return {
            access_token,
            refresh_token,
            user: {
                id: Number(usuarioComPerfis.props.id),
                nome: usuarioComPerfis.props.nome,
                email: usuarioComPerfis.props.email,
                perfis: usuarioComPerfis.perfis
            }
        };
    }
}
exports.default = AuthService;
