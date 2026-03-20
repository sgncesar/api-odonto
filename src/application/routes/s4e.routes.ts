import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import ClienteDbRepository from "../../infrastructure/database/repository/cliente.db.repository";
import DependenteDbRepository from "../../infrastructure/database/repository/dependente.db.repository";
import S4EImportSupportDbRepository from "../../infrastructure/database/repository/s4e.import.support.db.repository";
import S4EAssociadoCacheDbRepository from "../../infrastructure/database/repository/s4e.associado.cache.db.repository";
import S4EDependenteCacheDbRepository from "../../infrastructure/database/repository/s4e.dependente.cache.db.repository";
import S4EMensalidadeCacheDbRepository from "../../infrastructure/database/repository/s4e.mensalidade.cache.db.repository";
import S4ESyncExecucaoDbRepository from "../../infrastructure/database/repository/s4e.sync.execucao.db.repository";
import S4EClient from "../../infrastructure/integrations/s4e/s4e.client";
import S4EController from "../controllers/s4e.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import S4ESyncService from "../services/s4e.sync.service";

const routes = Router();

const clienteRepository = new ClienteDbRepository(pgPool);
const dependenteRepository = new DependenteDbRepository(pgPool);
const associadoCacheRepository = new S4EAssociadoCacheDbRepository(pgPool);
const dependenteCacheRepository = new S4EDependenteCacheDbRepository(pgPool);
const mensalidadeCacheRepository = new S4EMensalidadeCacheDbRepository(pgPool);
const execucaoRepository = new S4ESyncExecucaoDbRepository(pgPool);
const importSupportRepository = new S4EImportSupportDbRepository(pgPool);
const s4eClient = new S4EClient();

const service = new S4ESyncService(
  s4eClient,
  clienteRepository,
  dependenteRepository,
  associadoCacheRepository,
  dependenteCacheRepository,
  mensalidadeCacheRepository,
  execucaoRepository,
  importSupportRepository
);
const controller = new S4EController(service);

routes.use(authenticate);

routes.post("/associados/buscar", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), controller.buscarAssociado);
routes.post("/clientes/:clienteId/mensalidades/sincronizar", authorize("CARTEIRA_CLIENTE_IMPORTAR_S4E"), controller.sincronizarMensalidades);

export default routes;
