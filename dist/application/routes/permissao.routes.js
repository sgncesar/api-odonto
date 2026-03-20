"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_pg_1 = require("../../infrastructure/config/database.pg");
const permissao_db_repository_1 = __importDefault(require("../../infrastructure/database/repository/permissao.db.repository"));
const permissao_list_controller_1 = __importDefault(require("../controllers/permissao.list.controller"));
const authenticate_1 = __importDefault(require("../middlewares/authenticate"));
const authorize_1 = __importDefault(require("../middlewares/authorize"));
const permissao_list_service_1 = __importDefault(require("../services/permissao.list.service"));
const routes = (0, express_1.Router)();
const repository = new permissao_db_repository_1.default(database_pg_1.pgPool);
const service = new permissao_list_service_1.default(repository);
const controller = new permissao_list_controller_1.default(service);
routes.use(authenticate_1.default);
routes.get("/", (0, authorize_1.default)("PERMISSAO_LISTAR"), controller.listar);
exports.default = routes;
