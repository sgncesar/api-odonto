export interface PermissaoProps {
  id?: number;
  codigo: string;
  descricao: string;
}

export default class PermissaoEntity {
  constructor(public readonly props: PermissaoProps) {}
}
