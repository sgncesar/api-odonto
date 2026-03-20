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
exports.default = authenticate;
const jsonwebtoken_1 = __importStar(require("jsonwebtoken"));
const AppError_1 = __importDefault(require("../errors/AppError"));
const status = __importStar(require("../../constraints/http.status"));
const jwt_payload_1 = require("../types/jwt-payload");
function authenticate(req, _res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        throw new AppError_1.default("TOKEN_MISSING", status.UNAUTHORIZED);
    }
    const [scheme, token] = authHeader.split(" ");
    if (scheme !== "Bearer" || !token) {
        throw new AppError_1.default("TOKEN_MALFORMED", status.UNAUTHORIZED);
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        if (!(0, jwt_payload_1.isAuthJwtPayload)(decoded)) {
            throw new AppError_1.default("TOKEN_INVALID", status.UNAUTHORIZED);
        }
        const payload = decoded;
        req.user = {
            id: Number(payload.sub),
            email: payload.email,
            nome: payload.nome,
            perfis: payload.perfis,
            permissoes: payload.permissoes,
            permissoes_negadas: payload.permissoes_negadas ?? []
        };
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.TokenExpiredError) {
            throw new AppError_1.default("TOKEN_EXPIRED", status.UNAUTHORIZED);
        }
        if (error instanceof jsonwebtoken_1.JsonWebTokenError) {
            throw new AppError_1.default("TOKEN_INVALID", status.UNAUTHORIZED);
        }
        throw new AppError_1.default("AUTH_ERROR", status.UNAUTHORIZED);
    }
}
