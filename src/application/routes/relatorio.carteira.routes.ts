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

export default routes;
