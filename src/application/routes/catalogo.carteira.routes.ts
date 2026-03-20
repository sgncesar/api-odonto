import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import CatalogoCarteiraDbRepository from "../../infrastructure/database/repository/catalogo.carteira.db.repository";
import CatalogoCarteiraController from "../controllers/catalogo.carteira.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import CatalogoCarteiraService from "../services/catalogo.carteira.service";

const routes = Router();

const repository = new CatalogoCarteiraDbRepository(pgPool);
const service = new CatalogoCarteiraService(repository);
const controller = new CatalogoCarteiraController(service);

routes.use(authenticate);

routes.get("/carteira-base", authorize("CARTEIRA_CLIENTE_LISTAR"), controller.listarBase);

export default routes;
