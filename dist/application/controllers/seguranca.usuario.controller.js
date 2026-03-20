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
const status = __importStar(require("../../constraints/http.status"));
const seguranca_usuario_mapper_1 = __importDefault(require("../mappers/seguranca.usuario.mapper"));
class SegurancaUsuarioController {
    constructor(usuarioService) {
        this.usuarioService = usuarioService;
        this.listar = async (_req, res) => {
            const usuarios = await this.usuarioService.listar();
            return res.status(status.OK).json(usuarios.map((item) => seguranca_usuario_mapper_1.default.toOutput(item.usuario, item.perfis, item.perfilIds)));
        };
        this.buscarPorId = async (req, res) => {
            const result = await this.usuarioService.buscarPorId(Number(req.params.id));
            return res.status(status.OK).json(seguranca_usuario_mapper_1.default.toOutput(result.usuario, result.perfis, result.perfilIds));
        };
        this.criar = async (req, res) => {
            const result = await this.usuarioService.criar(req.body);
            return res.status(status.CREATED).json(seguranca_usuario_mapper_1.default.toOutput(result.usuario, result.perfis, result.perfilIds));
        };
        this.atualizar = async (req, res) => {
            const result = await this.usuarioService.atualizar(Number(req.params.id), req.body);
            return res.status(status.OK).json(seguranca_usuario_mapper_1.default.toOutput(result.usuario, result.perfis, result.perfilIds));
        };
        this.desativar = async (req, res) => {
            await this.usuarioService.desativar(Number(req.params.id));
            return res.status(status.NO_CONTENT).send();
        };
    }
}
exports.default = SegurancaUsuarioController;
