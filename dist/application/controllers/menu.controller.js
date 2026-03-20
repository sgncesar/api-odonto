"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_mapper_1 = __importDefault(require("../mappers/menu.mapper"));
class MenuController {
    constructor(menuService) {
        this.menuService = menuService;
        this.getMe = async (req, res) => {
            const entities = await this.menuService.getMenuForUser(req.user?.perfis ?? [], req.user?.permissoes ?? [], req.user?.permissoes_negadas ?? []);
            return res.json(this.buildTree(menu_mapper_1.default.toDTOList(entities)));
        };
        this.getCatalogo = async (_req, res) => {
            const itens = await this.menuService.getCatalogoAtivosComPermissoes();
            return res.json(itens);
        };
        this.getBadges = async (_req, res) => {
            return res.json({ porMenuId: {} });
        };
        this.getNaoVisualizados = async (_req, res) => {
            return res.json({ referenciaIds: [] });
        };
        this.visualizarBadge = async (_req, res) => {
            return res.status(204).send();
        };
    }
    buildTree(menus) {
        const map = new Map();
        const roots = [];
        menus.forEach((item) => map.set(item.id, { ...item, children: [] }));
        menus.forEach((item) => {
            if (item.parentId) {
                map.get(item.parentId)?.children?.push(map.get(item.id));
            }
            else {
                roots.push(map.get(item.id));
            }
        });
        return roots;
    }
}
exports.default = MenuController;
