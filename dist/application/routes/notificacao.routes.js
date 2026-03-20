"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const notificacao_controller_1 = __importDefault(require("../controllers/notificacao.controller"));
const authenticate_1 = __importDefault(require("../middlewares/authenticate"));
const notificacao_service_1 = __importDefault(require("../services/notificacao.service"));
const routes = (0, express_1.Router)();
const service = new notificacao_service_1.default();
const controller = new notificacao_controller_1.default(service);
routes.use(authenticate_1.default);
routes.get("/", controller.listar);
routes.get("/preview", controller.preview);
routes.put("/lidas", controller.marcarTodasComoLidas);
routes.put("/:id/lida", controller.marcarComoLida);
routes.get("/stream", controller.stream);
exports.default = routes;
