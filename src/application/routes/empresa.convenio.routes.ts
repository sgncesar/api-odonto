import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import EmpresaConvenioDbRepository from "../../infrastructure/database/repository/empresa.convenio.db.repository";
import EmpresaConvenioController from "../controllers/empresa.convenio.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import EmpresaConvenioService from "../services/empresa.convenio.service";

const routes = Router();
const repository = new EmpresaConvenioDbRepository(pgPool);
const service = new EmpresaConvenioService(repository);
const controller = new EmpresaConvenioController(service);

routes.use(authenticate);
routes.get("/", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listar);
routes.get("/:id", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.buscarPorId);
routes.post("/", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), controller.criar);
routes.put("/:id", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), controller.atualizar);
routes.delete("/:id", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), controller.inativar);

export default routes;
