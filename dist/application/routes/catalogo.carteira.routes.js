"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_pg_1 = require("../../infrastructure/config/database.pg");
const catalogo_carteira_db_repository_1 = __importDefault(require("../../infrastructure/database/repository/catalogo.carteira.db.repository"));
const catalogo_carteira_controller_1 = __importDefault(require("../controllers/catalogo.carteira.controller"));
const authenticate_1 = __importDefault(require("../middlewares/authenticate"));
const authorize_1 = __importDefault(require("../middlewares/authorize"));
const catalogo_carteira_service_1 = __importDefault(require("../services/catalogo.carteira.service"));
const routes = (0, express_1.Router)();
const repository = new catalogo_carteira_db_repository_1.default(database_pg_1.pgPool);
const service = new catalogo_carteira_service_1.default(repository);
const controller = new catalogo_carteira_controller_1.default(service);
routes.use(authenticate_1.default);
routes.get("/carteira-base", (0, authorize_1.default)("CARTEIRA_CLIENTE_LISTAR"), controller.listarBase);
exports.default = routes;
