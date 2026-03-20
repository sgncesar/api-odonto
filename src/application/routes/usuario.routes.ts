import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import UsuarioPreferenciaDbRepository from "../../infrastructure/database/repository/usuario.preferencia.db.repository";
import UsuarioDbRepository from "../../infrastructure/database/repository/usuarios.db.repository";
import UsuarioPerfilDbRepository from "../../infrastructure/database/repository/usuario.perfil.db.repository";
import SegurancaUsuarioController from "../controllers/seguranca.usuario.controller";
import authenticate from "../middlewares/authenticate";
import authorize from "../middlewares/authorize";
import UsuarioController from "../controllers/usuario.controller";
import SegurancaUsuarioService from "../services/seguranca.usuario.service";
import UsuarioPreferenciaService from "../services/usuario.preferencia.service";

const routes = Router();
const usuarioPreferenciaRepository = new UsuarioPreferenciaDbRepository(pgPool);
const usuarioPreferenciaService = new UsuarioPreferenciaService(
  usuarioPreferenciaRepository
);
const usuarioRepository = new UsuarioDbRepository(pgPool);
const usuarioPerfilRepository = new UsuarioPerfilDbRepository(pgPool);
const segurancaUsuarioService = new SegurancaUsuarioService(
  usuarioRepository,
  usuarioPerfilRepository
);
const controller = new UsuarioController(usuarioPreferenciaService);
const segurancaController = new SegurancaUsuarioController(segurancaUsuarioService);

routes.use(authenticate);
routes.get("/me", controller.me);
routes.get("/me/preferencias", controller.getPreferencias);
routes.put("/me/preferencias", controller.updatePreferencias);
routes.get("/", authorize("USUARIO_LISTAR"), segurancaController.listar);
routes.get("/:id", authorize("USUARIO_LISTAR"), segurancaController.buscarPorId);
routes.post("/", authorize("USUARIO_ATUALIZAR"), segurancaController.criar);
routes.put("/:id", authorize("USUARIO_ATUALIZAR"), segurancaController.atualizar);
routes.delete("/:id", authorize("USUARIO_ATUALIZAR"), segurancaController.desativar);

export default routes;
