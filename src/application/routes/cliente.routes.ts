import { Router } from "express";
import ClienteController from "../controllers/cliente.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import ClienteService from "../services/cliente.service";
import ClienteDbRepository from "../../infrastructure/database/repository/cliente.db.repository";
import ClienteCarteiraDbRepository from "../../infrastructure/database/repository/cliente.carteira.db.repository";
import DependenteDbRepository from "../../infrastructure/database/repository/dependente.db.repository";
import PropostaMigracaoDbRepository from "../../infrastructure/database/repository/proposta.migracao.db.repository";
import S4EMensalidadeCacheDbRepository from "../../infrastructure/database/repository/s4e.mensalidade.cache.db.repository";
import SimulacaoMigracaoDbRepository from "../../infrastructure/database/repository/simulacao.migracao.db.repository";
import { pgPool } from "../../infrastructure/config/database.pg";

const routes = Router();

const clienteRepository = new ClienteDbRepository(pgPool);
const clienteCarteiraRepository = new ClienteCarteiraDbRepository(pgPool);
const dependenteRepository = new DependenteDbRepository(pgPool);
const mensalidadeCacheRepository = new S4EMensalidadeCacheDbRepository(pgPool);
const simulacaoMigracaoRepository = new SimulacaoMigracaoDbRepository(pgPool);
const propostaMigracaoRepository = new PropostaMigracaoDbRepository(pgPool);
const clienteService = new ClienteService(
  clienteRepository,
  clienteCarteiraRepository,
  dependenteRepository,
  mensalidadeCacheRepository,
  simulacaoMigracaoRepository,
  propostaMigracaoRepository
);
const clienteController = new ClienteController(clienteService);

routes.use(authenticate);

routes.get("/", authorize("CARTEIRA_CLIENTE_LISTAR"), clienteController.listar);
routes.post("/:id/pagamentos", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), clienteController.criarPagamento);
routes.post("/:id/tratamentos", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), clienteController.criarTratamento);
routes.get("/:id/detalhe", authorize("CARTEIRA_CLIENTE_VISUALIZAR"), clienteController.buscarDetalhePorId);
routes.get("/:id", authorize("CARTEIRA_CLIENTE_VISUALIZAR"), clienteController.buscarPorId);
routes.post("/", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), clienteController.criar);
routes.put("/:id", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), clienteController.atualizar);
routes.delete("/:id", authorize("CARTEIRA_CLIENTE_ATUALIZAR"), clienteController.inativar);

export default routes;
