import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import PerformanceOperacionalDbRepository from "../../infrastructure/database/repository/performance.operacional.db.repository";
import PerformanceOperacionalController from "../controllers/performance.operacional.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import PerformanceOperacionalService from "../services/performance.operacional.service";

const routes = Router();
const repository = new PerformanceOperacionalDbRepository(pgPool);
const service = new PerformanceOperacionalService(repository);
const controller = new PerformanceOperacionalController(service);

routes.use(authenticate);
routes.get("/resumo", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.resumo);
routes.post("/metas", authorize("USUARIO_ATUALIZAR"), controller.salvarMeta);
routes.post("/comissoes", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.salvarComissao);
routes.post("/premiacoes", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.salvarPremiacao);

export default routes;
