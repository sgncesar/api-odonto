"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function normalizeUpperList(values = []) {
    return (values || []).map((value) => String(value || "").trim().toUpperCase()).filter(Boolean);
}
class MenuService {
    constructor(menuRepository) {
        this.menuRepository = menuRepository;
    }
    mergeById(...groups) {
        const map = new Map();
        groups.forEach((menus) => {
            (menus || []).forEach((menu) => {
                map.set(Number(menu.props.id), menu);
            });
        });
        return Array.from(map.values());
    }
    pruneWithoutChildren(menus) {
        const byParent = new Map();
        (menus || []).forEach((menu) => {
            const id = Number(menu.props.id);
            const parentId = Number(menu.props.parentId || 0);
            if (!parentId)
                return;
            const current = byParent.get(parentId) || [];
            current.push(id);
            byParent.set(parentId, current);
        });
        const keep = new Set();
        (menus || []).forEach((menu) => {
            if (menu.props.tipo === "ITEM") {
                keep.add(Number(menu.props.id));
            }
        });
        let changed = true;
        while (changed) {
            changed = false;
            (menus || []).forEach((menu) => {
                if (menu.props.tipo !== "GRUPO")
                    return;
                const id = Number(menu.props.id);
                if (keep.has(id))
                    return;
                const children = byParent.get(id) || [];
                if (children.some((childId) => keep.has(childId))) {
                    keep.add(id);
                    changed = true;
                }
            });
        }
        return (menus || []).filter((menu) => keep.has(Number(menu.props.id)));
    }
    async getMenuForUser(perfis, permissoes, permissoesNegadas = []) {
        const perfisUp = normalizeUpperList(perfis);
        const permissoesUp = normalizeUpperList(permissoes);
        const permissoesNegadasUp = normalizeUpperList(permissoesNegadas);
        let menus = perfisUp.includes("ADMIN")
            ? await this.menuRepository.getAllAtivos()
            : await this.menuRepository.getMenuByPermissoes(permissoesUp);
        if (permissoesNegadasUp.length) {
            const denied = await this.menuRepository.getMenuByPermissoes(permissoesNegadasUp);
            const deniedIds = new Set(denied
                .filter((menu) => menu.props.tipo === "ITEM")
                .map((menu) => Number(menu.props.id)));
            menus = menus.filter((menu) => {
                if (menu.props.tipo !== "ITEM")
                    return true;
                return !deniedIds.has(Number(menu.props.id));
            });
        }
        return this.pruneWithoutChildren(this.mergeById(menus));
    }
    async getCatalogoAtivosComPermissoes() {
        return this.menuRepository.getCatalogoAtivosComPermissoes();
    }
}
exports.default = MenuService;
