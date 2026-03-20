import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import PerfilDbRepository from "../../infrastructure/database/repository/perfil.db.repository";
import PerfilController from "../controllers/perfil.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import PerfilService from "../services/perfil.service";

const routes = Router();
const repository = new PerfilDbRepository(pgPool);
const service = new PerfilService(repository);
const controller = new PerfilController(service);

routes.use(authenticate);

routes.get("/", authorize("PERFIL_LISTAR"), controller.listar);
routes.get("/:id", authorize("PERFIL_LISTAR"), controller.buscarPorId);
routes.post("/", authorize("PERFIL_ATUALIZAR"), controller.criar);
routes.put("/:id", authorize("PERFIL_ATUALIZAR"), controller.atualizar);
routes.delete("/:id", authorize("PERFIL_ATUALIZAR"), controller.excluir);

export default routes;
