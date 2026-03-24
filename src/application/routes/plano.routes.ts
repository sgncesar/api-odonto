import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import PlanoDbRepository from "../../infrastructure/database/repository/plano.db.repository";
import PlanoController from "../controllers/plano.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import PlanoService from "../services/plano.service";
import S4EClient from "../../infrastructure/integrations/s4e/s4e.client";

const routes = Router();

const planoRepository = new PlanoDbRepository(pgPool);
const s4eClient = new S4EClient();
const planoService = new PlanoService(planoRepository, s4eClient);
const planoController = new PlanoController(planoService);

routes.use(authenticate);

routes.get("/", authorize("PLANO_LISTAR"), planoController.listar);
routes.post("/importacao-s4e/preview", authorize("PLANO_GERENCIAR"), planoController.previewImportacaoS4E);
routes.post("/importacao-s4e", authorize("PLANO_GERENCIAR"), planoController.importarS4E);
routes.get("/:id", authorize("PLANO_LISTAR"), planoController.buscarPorId);
routes.post("/", authorize("PLANO_GERENCIAR"), planoController.criar);
routes.put("/:id", authorize("PLANO_GERENCIAR"), planoController.atualizar);
routes.delete("/:id", authorize("PLANO_GERENCIAR"), planoController.inativar);

export default routes;
