import MenuEntity from "../entity/menu.entity";

export interface MenuCatalogoItem {
  id: number;
  parentId: number | null;
  titulo: string;
  rota: string | null;
  icon: string | null;
  tipo: "GRUPO" | "ITEM";
  ordem: number;
  permissoes: string[];
}

export default interface MenuRepository {
  getAllAtivos(): Promise<MenuEntity[]>;
  getMenuByPermissoes(permissoes: string[]): Promise<MenuEntity[]>;
  getCatalogoAtivosComPermissoes(): Promise<MenuCatalogoItem[]>;
}
