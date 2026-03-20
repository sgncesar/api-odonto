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
const crypto_1 = __importDefault(require("crypto"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const AppError_1 = __importDefault(require("../errors/AppError"));
const status = __importStar(require("../../constraints/http.status"));
const refresh_token_entity_1 = __importDefault(require("../../domain/entity/refresh.token.entity"));
class RefreshTokenService {
    constructor(refreshTokenRepository, usuarioRepository, rbacService) {
        this.refreshTokenRepository = refreshTokenRepository;
        this.usuarioRepository = usuarioRepository;
        this.rbacService = rbacService;
    }
    async gerar(usuarioId) {
        const token = crypto_1.default.randomBytes(64).toString("hex");
        const expiresAt = new Date();
        const expiresInDays = Number(String(process.env.REFRESH_TOKEN_EXPIRES_IN || "7d").replace(/\D/g, "")) || 7;
        expiresAt.setDate(expiresAt.getDate() + expiresInDays);
        await this.refreshTokenRepository.insert(new refresh_token_entity_1.default({
            usuario_id: usuarioId,
            token,
            expires_at: expiresAt
        }));
        return token;
    }
    async refresh(refreshToken) {
        const tokenSalvo = await this.refreshTokenRepository.getByToken(refreshToken);
        if (!tokenSalvo) {
            throw new AppError_1.default("Refresh token invalido", status.UNAUTHORIZED);
        }
        if (tokenSalvo.props.expires_at < new Date()) {
            await this.refreshTokenRepository.deleteByToken(refreshToken);
            throw new AppError_1.default("Refresh token expirado", status.UNAUTHORIZED);
        }
        const usuario = await this.usuarioRepository.getById(tokenSalvo.props.usuario_id);
        if (!usuario || !usuario.props.ativo) {
            throw new AppError_1.default("Usuario invalido", status.UNAUTHORIZED);
        }
        const usuarioComPerfis = await this.usuarioRepository.getByEmailComPerfis(usuario.props.email);
        const perfis = usuarioComPerfis?.perfis ?? [];
        const contexto = await this.rbacService.obterContextoPermissoesDoUsuario(perfis, Number(usuario.props.id));
        const payload = {
            sub: Number(usuario.props.id),
            email: usuario.props.email,
            nome: String(usuario.props.nome || "").trim(),
            perfis,
            permissoes: contexto.permissoes,
            permissoes_negadas: contexto.permissoesNegadas
        };
        await this.refreshTokenRepository.deleteByToken(refreshToken);
        const access_token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, {
            expiresIn: (process.env.JWT_EXPIRES_IN || "15m")
        });
        const newRefreshToken = await this.gerar(Number(usuario.props.id));
        return {
            access_token,
            refresh_token: newRefreshToken
        };
    }
    async logout(refreshToken) {
        await this.refreshTokenRepository.deleteByToken(refreshToken);
    }
}
exports.default = RefreshTokenService;
