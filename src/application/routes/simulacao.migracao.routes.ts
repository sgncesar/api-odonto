import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import ClienteDbRepository from "../../infrastructure/database/repository/cliente.db.repository";
import ClienteCarteiraDbRepository from "../../infrastructure/database/repository/cliente.carteira.db.repository";
import IndiceReajusteDbRepository from "../../infrastructure/database/repository/indice.reajuste.db.repository";
import PlanoDbRepository from "../../infrastructure/database/repository/plano.db.repository";
import SimulacaoMigracaoDbRepository from "../../infrastructure/database/repository/simulacao.migracao.db.repository";
import SimulacaoMigracaoController from "../controllers/simulacao.migracao.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import SimulacaoMigracaoService from "../services/simulacao.migracao.service";

const routes = Router();

const simulacaoRepository = new SimulacaoMigracaoDbRepository(pgPool);
const clienteRepository = new ClienteDbRepository(pgPool);
const planoRepository = new PlanoDbRepository(pgPool);
const clienteCarteiraRepository = new ClienteCarteiraDbRepository(pgPool);
const indiceRepository = new IndiceReajusteDbRepository(pgPool);

const service = new SimulacaoMigracaoService(
  simulacaoRepository,
  clienteRepository,
  planoRepository,
  indiceRepository,
  clienteCarteiraRepository
);
const controller = new SimulacaoMigracaoController(service);

routes.use(authenticate);

routes.get("/", authorize("SIMULACAO_MIGRACAO_VISUALIZAR"), controller.listar);
routes.get("/:id", authorize("SIMULACAO_MIGRACAO_VISUALIZAR"), controller.buscarPorId);
routes.post("/", authorize("SIMULACAO_MIGRACAO_CRIAR"), controller.criar);
routes.post("/:id/aprovar", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.aprovar);
routes.delete("/:id", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.excluir);

export default routes;
