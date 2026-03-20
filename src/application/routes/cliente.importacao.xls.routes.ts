import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import ClienteDbRepository from "../../infrastructure/database/repository/cliente.db.repository";
import DependenteDbRepository from "../../infrastructure/database/repository/dependente.db.repository";
import S4EImportSupportDbRepository from "../../infrastructure/database/repository/s4e.import.support.db.repository";
import ClienteImportacaoXlsController from "../controllers/cliente.importacao.xls.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import ClienteImportacaoXlsService from "../services/cliente.importacao.xls.service";

const routes = Router();

const clienteRepository = new ClienteDbRepository(pgPool);
const dependenteRepository = new DependenteDbRepository(pgPool);
const importSupportRepository = new S4EImportSupportDbRepository(pgPool);
const service = new ClienteImportacaoXlsService(
  clienteRepository,
  dependenteRepository,
  importSupportRepository
);
const controller = new ClienteImportacaoXlsController(service);

routes.use(authenticate);

routes.post("/carteira/clientes-xls/preview", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), controller.preview);
routes.post("/carteira/clientes-xls", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), controller.importar);

export default routes;
