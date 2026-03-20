import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import ClienteDbRepository from "../../infrastructure/database/repository/cliente.db.repository";
import DependenteDbRepository from "../../infrastructure/database/repository/dependente.db.repository";
import DependenteController from "../controllers/dependente.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import DependenteService from "../services/dependente.service";

const routes = Router();

const clienteRepository = new ClienteDbRepository(pgPool);
const dependenteRepository = new DependenteDbRepository(pgPool);
const dependenteService = new DependenteService(dependenteRepository, clienteRepository);
const dependenteController = new DependenteController(dependenteService);

routes.use(authenticate);

routes.get("/cliente/:clienteId", authorize("CARTEIRA_CLIENTE_VISUALIZAR"), dependenteController.listarPorClienteId);
routes.get("/:id", authorize("CARTEIRA_CLIENTE_VISUALIZAR"), dependenteController.buscarPorId);
routes.post("/", authorize("DEPENDENTE_GERENCIAR"), dependenteController.criar);
routes.put("/:id", authorize("DEPENDENTE_GERENCIAR"), dependenteController.atualizar);
routes.delete("/:id", authorize("DEPENDENTE_GERENCIAR"), dependenteController.inativar);

export default routes;
