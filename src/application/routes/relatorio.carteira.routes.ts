import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import RelatorioCarteiraDbRepository from "../../infrastructure/database/repository/relatorio.carteira.db.repository";
import RelatorioCarteiraController from "../controllers/relatorio.carteira.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import RelatorioCarteiraService from "../services/relatorio.carteira.service";

const routes = Router();

const repository = new RelatorioCarteiraDbRepository(pgPool);
const service = new RelatorioCarteiraService(repository);
const controller = new RelatorioCarteiraController(service);

routes.use(authenticate);

routes.get("/carteira/resumo", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.resumo);
routes.get("/carteira/clientes", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarClientes);
routes.get("/carteira/clientes/exportar.csv", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.exportarCsv);
routes.get("/carteira/telefones", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarTelefones);
routes.get("/carteira/telefones/exportar.csv", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.exportarTelefonesCsv);
routes.get("/carteira/emails", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarEmails);
routes.get("/carteira/emails/exportar.csv", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.exportarEmailsCsv);
routes.get("/carteira/vendedores", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarResumoVendedores);
routes.get("/carteira/vendedores/exportar.csv", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.exportarResumoVendedoresCsv);
routes.get("/carteira/empresas", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarResumoEmpresas);
routes.get("/carteira/empresas/exportar.csv", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.exportarResumoEmpresasCsv);
routes.get("/carteira/sem-vendedor", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarSemVendedor);
routes.get("/carteira/sem-vendedor/exportar.csv", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.exportarSemVendedorCsv);
routes.get("/operacoes/vendedores", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarOperacoesConcluidasPorVendedor);
routes.get("/operacoes/vendedores/exportar.csv", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.exportarOperacoesConcluidasCsv);

export default routes;
