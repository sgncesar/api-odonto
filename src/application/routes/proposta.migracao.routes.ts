import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import ClienteDbRepository from "../../infrastructure/database/repository/cliente.db.repository";
import ClienteCarteiraDbRepository from "../../infrastructure/database/repository/cliente.carteira.db.repository";
import DependenteDbRepository from "../../infrastructure/database/repository/dependente.db.repository";
import PlanoDbRepository from "../../infrastructure/database/repository/plano.db.repository";
import PropostaMigracaoDbRepository from "../../infrastructure/database/repository/proposta.migracao.db.repository";
import S4EAssociadoCacheDbRepository from "../../infrastructure/database/repository/s4e.associado.cache.db.repository";
import SimulacaoMigracaoDbRepository from "../../infrastructure/database/repository/simulacao.migracao.db.repository";
import UsuarioDbRepository from "../../infrastructure/database/repository/usuarios.db.repository";
import S4EClient from "../../infrastructure/integrations/s4e/s4e.client";
import PropostaMigracaoController from "../controllers/proposta.migracao.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import PropostaMigracaoService from "../services/proposta.migracao.service";

const routes = Router();

const propostaRepository = new PropostaMigracaoDbRepository(pgPool);
const simulacaoRepository = new SimulacaoMigracaoDbRepository(pgPool);
const clienteRepository = new ClienteDbRepository(pgPool);
const clienteCarteiraRepository = new ClienteCarteiraDbRepository(pgPool);
const dependenteRepository = new DependenteDbRepository(pgPool);
const planoRepository = new PlanoDbRepository(pgPool);
const associadoCacheRepository = new S4EAssociadoCacheDbRepository(pgPool);
const s4eClient = new S4EClient();
const usuarioRepository = new UsuarioDbRepository(pgPool);
const service = new PropostaMigracaoService(
  propostaRepository,
  simulacaoRepository,
  clienteRepository,
  clienteCarteiraRepository,
  dependenteRepository,
  planoRepository,
  associadoCacheRepository,
  s4eClient,
  usuarioRepository
);
const controller = new PropostaMigracaoController(service);

routes.use(authenticate);

routes.get("/apoio/validadores", authorize("PROPOSTA_MIGRACAO_GERAR"), controller.listarValidadores);
routes.get("/", authorize("PROPOSTA_MIGRACAO_GERAR"), controller.listar);
routes.get("/:id", authorize("PROPOSTA_MIGRACAO_GERAR"), controller.buscarPorId);
routes.post("/", authorize("PROPOSTA_MIGRACAO_GERAR"), controller.criar);
routes.delete("/:id", authorize("PROPOSTA_MIGRACAO_GERAR"), controller.excluir);
routes.post("/:id/salvar-validacao", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.salvarValidacao);
routes.post("/:id/iniciar-validacao", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.iniciarValidacao);
routes.post("/:id/pendenciar", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.registrarPendencia);
routes.post("/:id/aprovar", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.aprovar);
routes.post("/:id/reprovar", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.reprovar);
routes.post("/:id/enviar-s4e", authorize("SIMULACAO_MIGRACAO_APROVAR"), controller.enviarParaS4E);

export default routes;
