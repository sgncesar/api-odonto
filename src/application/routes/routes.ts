import { Router } from "express";
import authRoutes from "./auth.routes";
import catalogoCarteiraRoutes from "./catalogo.carteira.routes";
import empresaConvenioRoutes from "./empresa.convenio.routes";
import clienteImportacaoXlsRoutes from "./cliente.importacao.xls.routes";
import clienteRoutes from "./cliente.routes";
import dependenteRoutes from "./dependente.routes";
import indiceReajusteRoutes from "./indice.reajuste.routes";
import menuRoutes from "./menu.routes";
import notificacaoRoutes from "./notificacao.routes";
import permissaoRoutes from "./permissao.routes";
import perfilRoutes from "./perfil.routes";
import performanceOperacionalRoutes from "./performance.operacional.routes";
import planoRoutes from "./plano.routes";
import propostaMigracaoRoutes from "./proposta.migracao.routes";
import relatorioCarteiraRoutes from "./relatorio.carteira.routes";
import s4eRoutes from "./s4e.routes";
import simulacaoMigracaoRoutes from "./simulacao.migracao.routes";
import usuarioRoutes from "./usuario.routes";
import vendedorRoutes from "./vendedor.routes";

const routes = Router();

routes.use("/auth", authRoutes);
routes.use("/catalogos", catalogoCarteiraRoutes);
routes.use("/empresas-convenio", empresaConvenioRoutes);
routes.use("/importacoes", clienteImportacaoXlsRoutes);
routes.use("/clientes", clienteRoutes);
routes.use("/dependentes", dependenteRoutes);
routes.use("/indices-reajuste", indiceReajusteRoutes);
routes.use("/menu", menuRoutes);
routes.use("/notificacoes", notificacaoRoutes);
routes.use("/permissoes", permissaoRoutes);
routes.use("/perfis", perfilRoutes);
routes.use("/performance-operacional", performanceOperacionalRoutes);
routes.use("/planos", planoRoutes);
routes.use("/propostas-migracao", propostaMigracaoRoutes);
routes.use("/relatorios", relatorioCarteiraRoutes);
routes.use("/s4e", s4eRoutes);
routes.use("/simulacoes-migracao", simulacaoMigracaoRoutes);
routes.use("/usuarios", usuarioRoutes);
routes.use("/vendedores", vendedorRoutes);

routes.get("/health", (_req, res) => {
  res.json({
    app: "api-carteira-odonto",
    status: "ok"
  });
});

export default routes;
