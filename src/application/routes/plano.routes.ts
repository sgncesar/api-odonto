import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import PlanoDbRepository from "../../infrastructure/database/repository/plano.db.repository";
import PlanoController from "../controllers/plano.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import PlanoService from "../services/plano.service";

const routes = Router();

const planoRepository = new PlanoDbRepository(pgPool);
const planoService = new PlanoService(planoRepository);
const planoController = new PlanoController(planoService);

routes.use(authenticate);

routes.get("/", authorize("PLANO_LISTAR"), planoController.listar);
routes.get("/:id", authorize("PLANO_LISTAR"), planoController.buscarPorId);
routes.post("/", authorize("PLANO_GERENCIAR"), planoController.criar);
routes.put("/:id", authorize("PLANO_GERENCIAR"), planoController.atualizar);
routes.delete("/:id", authorize("PLANO_GERENCIAR"), planoController.inativar);

export default routes;
