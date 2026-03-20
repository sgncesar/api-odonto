export interface PerfilProps {
  id?: number;
  nome: string;
  descricao?: string | null;
  ativo?: boolean;
  created_at?: Date | null;
}

export default class PerfilEntity {
  constructor(public readonly props: PerfilProps) {}
}
