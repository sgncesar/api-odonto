import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import PermissaoDbRepository from "../../infrastructure/database/repository/permissao.db.repository";
import PermissaoListController from "../controllers/permissao.list.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import PermissaoListService from "../services/permissao.list.service";

const routes = Router();
const repository = new PermissaoDbRepository(pgPool);
const service = new PermissaoListService(repository);
const controller = new PermissaoListController(service);

routes.use(authenticate);
routes.get("/", authorize("PERMISSAO_LISTAR"), controller.listar);

export default routes;
