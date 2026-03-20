import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import VendedorDbRepository from "../../infrastructure/database/repository/vendedor.db.repository";
import VendedorController from "../controllers/vendedor.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import VendedorService from "../services/vendedor.service";

const routes = Router();
const repository = new VendedorDbRepository(pgPool);
const service = new VendedorService(repository);
const controller = new VendedorController(service);

routes.use(authenticate);
routes.get("/", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listar);
routes.get("/:id", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.buscarPorId);
routes.post("/", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), controller.criar);
routes.put("/:id", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), controller.atualizar);
routes.delete("/:id", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), controller.inativar);

export default routes;
