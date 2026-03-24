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
const isDate = (value) => !!value && /^\d{4}-\d{2}-\d{2}$/.test(value);
class PerformanceOperacionalService {
    constructor(repository) {
        this.repository = repository;
    }
    async resumo(competencia) {
        return this.repository.resumo(competencia);
    }
    async salvarMeta(input) {
        if (!Number.isInteger(Number(input.usuarioId)) || Number(input.usuarioId) <= 0) {
            throw new AppError_1.default("Usuario da meta e obrigatorio", status.BAD_REQUEST);
        }
        if (!isDate(input.competencia)) {
            throw new AppError_1.default("Competencia da meta deve estar no formato YYYY-MM-DD", status.BAD_REQUEST);
        }
        return this.repository.salvarMeta(input);
    }
    async salvarComissao(input) {
        if (!Number.isInteger(Number(input.vendedorId)) || Number(input.vendedorId) <= 0) {
            throw new AppError_1.default("Vendedor da comissao e obrigatorio", status.BAD_REQUEST);
        }
        if (!String(input.descricao || "").trim()) {
            throw new AppError_1.default("Descricao da comissao e obrigatoria", status.BAD_REQUEST);
        }
        if (!isDate(input.competencia)) {
            throw new AppError_1.default("Competencia da comissao deve estar no formato YYYY-MM-DD", status.BAD_REQUEST);
        }
        return this.repository.salvarComissao({
            ...input,
            descricao: String(input.descricao || "").trim(),
            status: String(input.status || "PENDENTE").trim().toUpperCase()
        });
    }
    async salvarPremiacao(input) {
        if (!Number.isInteger(Number(input.vendedorId)) || Number(input.vendedorId) <= 0) {
            throw new AppError_1.default("Vendedor da premiacao e obrigatorio", status.BAD_REQUEST);
        }
        if (!String(input.titulo || "").trim()) {
            throw new AppError_1.default("Titulo da premiacao e obrigatorio", status.BAD_REQUEST);
        }
        if (!isDate(input.competencia)) {
            throw new AppError_1.default("Competencia da premiacao deve estar no formato YYYY-MM-DD", status.BAD_REQUEST);
        }
        return this.repository.salvarPremiacao({
            ...input,
            titulo: String(input.titulo || "").trim(),
            status: String(input.status || "PREVISTA").trim().toUpperCase()
        });
    }
}
exports.default = PerformanceOperacionalService;
