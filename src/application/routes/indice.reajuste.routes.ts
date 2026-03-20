import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import IndiceReajusteDbRepository from "../../infrastructure/database/repository/indice.reajuste.db.repository";
import IndiceReajusteController from "../controllers/indice.reajuste.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import IndiceReajusteService from "../services/indice.reajuste.service";

const routes = Router();

const repository = new IndiceReajusteDbRepository(pgPool);
const service = new IndiceReajusteService(repository);
const controller = new IndiceReajusteController(service);

routes.use(authenticate);

routes.get("/", authorize("INDICE_REAJUSTE_LISTAR"), controller.listar);
routes.get("/:id", authorize("INDICE_REAJUSTE_LISTAR"), controller.buscarPorId);
routes.post("/", authorize("INDICE_REAJUSTE_GERENCIAR"), controller.criar);
routes.put("/:id", authorize("INDICE_REAJUSTE_GERENCIAR"), controller.atualizar);

export default routes;
