export interface MenuDTO {
  id: number;
  parentId: number | null;
  titulo: string;
  rota: string | null;
  icon: string | null;
  tipo: "GRUPO" | "ITEM";
  ordem: number;
  children?: MenuDTO[];
}
