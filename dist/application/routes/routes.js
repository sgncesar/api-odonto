"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./auth.routes"));
const catalogo_carteira_routes_1 = __importDefault(require("./catalogo.carteira.routes"));
const empresa_convenio_routes_1 = __importDefault(require("./empresa.convenio.routes"));
const cliente_importacao_xls_routes_1 = __importDefault(require("./cliente.importacao.xls.routes"));
const cliente_routes_1 = __importDefault(require("./cliente.routes"));
const dependente_routes_1 = __importDefault(require("./dependente.routes"));
const indice_reajuste_routes_1 = __importDefault(require("./indice.reajuste.routes"));
const menu_routes_1 = __importDefault(require("./menu.routes"));
const notificacao_routes_1 = __importDefault(require("./notificacao.routes"));
const permissao_routes_1 = __importDefault(require("./permissao.routes"));
const perfil_routes_1 = __importDefault(require("./perfil.routes"));
const performance_operacional_routes_1 = __importDefault(require("./performance.operacional.routes"));
const plano_routes_1 = __importDefault(require("./plano.routes"));
const proposta_migracao_routes_1 = __importDefault(require("./proposta.migracao.routes"));
const relatorio_carteira_routes_1 = __importDefault(require("./relatorio.carteira.routes"));
const s4e_routes_1 = __importDefault(require("./s4e.routes"));
const simulacao_migracao_routes_1 = __importDefault(require("./simulacao.migracao.routes"));
const usuario_routes_1 = __importDefault(require("./usuario.routes"));
const vendedor_routes_1 = __importDefault(require("./vendedor.routes"));
const routes = (0, express_1.Router)();
routes.use("/auth", auth_routes_1.default);
routes.use("/catalogos", catalogo_carteira_routes_1.default);
routes.use("/empresas-convenio", empresa_convenio_routes_1.default);
routes.use("/importacoes", cliente_importacao_xls_routes_1.default);
routes.use("/clientes", cliente_routes_1.default);
routes.use("/dependentes", dependente_routes_1.default);
routes.use("/indices-reajuste", indice_reajuste_routes_1.default);
routes.use("/menu", menu_routes_1.default);
routes.use("/notificacoes", notificacao_routes_1.default);
routes.use("/permissoes", permissao_routes_1.default);
routes.use("/perfis", perfil_routes_1.default);
routes.use("/performance-operacional", performance_operacional_routes_1.default);
routes.use("/planos", plano_routes_1.default);
routes.use("/propostas-migracao", proposta_migracao_routes_1.default);
routes.use("/relatorios", relatorio_carteira_routes_1.default);
routes.use("/s4e", s4e_routes_1.default);
routes.use("/simulacoes-migracao", simulacao_migracao_routes_1.default);
routes.use("/usuarios", usuario_routes_1.default);
routes.use("/vendedores", vendedor_routes_1.default);
routes.get("/health", (_req, res) => {
    res.json({
        app: "api-carteira-odonto",
        status: "ok"
    });
});
exports.default = routes;
