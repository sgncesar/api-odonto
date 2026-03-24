import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import ClienteDbRepository from "../../infrastructure/database/repository/cliente.db.repository";
import DependenteDbRepository from "../../infrastructure/database/repository/dependente.db.repository";
import ClienteCarteiraDbRepository from "../../infrastructure/database/repository/cliente.carteira.db.repository";
import S4EImportSupportDbRepository from "../../infrastructure/database/repository/s4e.import.support.db.repository";
import ClienteImportacaoXlsController from "../controllers/cliente.importacao.xls.controller";
import ClienteImportacaoProcedimentosController from "../controllers/cliente.importacao.procedimentos.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import ClienteImportacaoXlsService from "../services/cliente.importacao.xls.service";
import ClienteImportacaoProcedimentosService from "../services/cliente.importacao.procedimentos.service";

const routes = Router();

const clienteRepository = new ClienteDbRepository(pgPool);
const dependenteRepository = new DependenteDbRepository(pgPool);
const importSupportRepository = new S4EImportSupportDbRepository(pgPool);
const clienteCarteiraRepository = new ClienteCarteiraDbRepository(pgPool);
const xlsService = new ClienteImportacaoXlsService(
  clienteRepository,
  dependenteRepository,
  importSupportRepository
);
const xlsController = new ClienteImportacaoXlsController(xlsService);
const procedimentosService = new ClienteImportacaoProcedimentosService(
  clienteRepository,
  dependenteRepository,
  clienteCarteiraRepository
);
const procedimentosController = new ClienteImportacaoProcedimentosController(procedimentosService);

routes.use(authenticate);

routes.post("/carteira/clientes-xls/preview", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), xlsController.preview);
routes.post("/carteira/clientes-xls", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), xlsController.importar);
routes.post("/carteira/procedimentos/preview", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), procedimentosController.preview);
routes.post("/carteira/procedimentos", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), procedimentosController.importar);

export default routes;
