import { Request, Response } from "express";
import { MenuDTO } from "../dtos/menu.dto";
import MenuMapper from "../mappers/menu.mapper";
import MenuService from "../services/menu.service";

export default class MenuController {
  constructor(private readonly menuService: MenuService) {}

  getMe = async (req: Request, res: Response) => {
    const entities = await this.menuService.getMenuForUser(
      req.user?.perfis ?? [],
      req.user?.permissoes ?? [],
      req.user?.permissoes_negadas ?? []
    );

    return res.json(this.buildTree(MenuMapper.toDTOList(entities)));
  };

  getCatalogo = async (_req: Request, res: Response) => {
    const itens = await this.menuService.getCatalogoAtivosComPermissoes();
    return res.json(itens);
  };

  getBadges = async (_req: Request, res: Response) => {
    return res.json({ porMenuId: {} });
  };

  getNaoVisualizados = async (_req: Request, res: Response) => {
    return res.json({ referenciaIds: [] });
  };

  visualizarBadge = async (_req: Request, res: Response) => {
    return res.status(204).send();
  };

  private buildTree(menus: MenuDTO[]): MenuDTO[] {
    const map = new Map<number, MenuDTO>();
    const roots: MenuDTO[] = [];

    menus.forEach((item) => map.set(item.id, { ...item, children: [] }));
    menus.forEach((item) => {
      if (item.parentId) {
        map.get(item.parentId)?.children?.push(map.get(item.id)!);
      } else {
        roots.push(map.get(item.id)!);
      }
    });

    return roots;
  }
}
