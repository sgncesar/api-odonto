export type MenuTipo = "GRUPO" | "ITEM";

export interface MenuProps {
  id: number;
  parentId: number | null;
  titulo: string;
  rota?: string | null;
  icon?: string | null;
  tipo: MenuTipo;
  ordem: number;
}

export default class MenuEntity {
  constructor(public readonly props: MenuProps) {}
}
