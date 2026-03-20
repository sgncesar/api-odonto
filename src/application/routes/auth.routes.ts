import { Router } from "express";
import { pgPool } from "../../infrastructure/config/database.pg";
import AuthController from "../controllers/auth.controller";
import AuthService from "../services/auth.service";
import RefreshTokenService from "../services/refresh.token.service";
import RbacService from "../services/rbac.service";
import UsuarioDbRepository from "../../infrastructure/database/repository/usuarios.db.repository";
import RefreshTokenDbRepository from "../../infrastructure/database/repository/refresh.token.db.repository";
import PermissaoDbRepository from "../../infrastructure/database/repository/permissao.db.repository";

const routes = Router();

const usuarioRepository = new UsuarioDbRepository(pgPool);
const refreshTokenRepository = new RefreshTokenDbRepository(pgPool);
const permissaoRepository = new PermissaoDbRepository(pgPool);
const rbacService = new RbacService(permissaoRepository);
const refreshTokenService = new RefreshTokenService(
  refreshTokenRepository,
  usuarioRepository,
  rbacService
);
const authService = new AuthService(
  usuarioRepository,
  refreshTokenService,
  rbacService
);
const controller = new AuthController(authService, refreshTokenService);

routes.post("/login", controller.login);
routes.post("/refresh", controller.refresh);
routes.post("/logout", controller.logout);

export default routes;
