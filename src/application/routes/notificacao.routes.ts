import { Router } from "express";
import NotificacaoController from "../controllers/notificacao.controller";
import authenticate from "../middlewares/authenticate";
import NotificacaoService from "../services/notificacao.service";

const routes = Router();
const service = new NotificacaoService();
const controller = new NotificacaoController(service);

routes.use(authenticate);

routes.get("/", controller.listar);
routes.get("/preview", controller.preview);
routes.put("/lidas", controller.marcarTodasComoLidas);
routes.put("/:id/lida", controller.marcarComoLida);
routes.get("/stream", controller.stream);

export default routes;
