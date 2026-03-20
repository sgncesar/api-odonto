import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import MenuDbRepository from "../../infrastructure/database/repository/menu.db.repository";
import MenuController from "../controllers/menu.controller";
import authenticate from "../middlewares/authenticate";
import MenuService from "../services/menu.service";

const routes = Router();

const repository = new MenuDbRepository(pgPool);
const service = new MenuService(repository);
const controller = new MenuController(service);

routes.use(authenticate);

routes.get("/me", controller.getMe);
routes.get("/catalogo", controller.getCatalogo);
routes.get("/badges", controller.getBadges);
routes.get("/badges/nao-visualizados", controller.getNaoVisualizados);
routes.post("/badges/visualizar", controller.visualizarBadge);

export default routes;
