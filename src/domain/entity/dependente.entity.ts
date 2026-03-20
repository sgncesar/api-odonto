export interface DependenteProps {
  id?: number;
  cliente_id: number;
  s4e_dependente_id?: number | null;
  codigo_externo?: string | null;
  plano_id?: number | null;
  nome: string;
  cpf?: string | null;
  data_nascimento?: Date | null;
  sexo?: string | null;
  grau_parentesco?: string | null;
  numero_carteira?: string | null;
  valor_plano?: number;
  situacao?: string;
  observacao?: string | null;
  ativo?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export default class DependenteEntity {
  constructor(public readonly props: DependenteProps) {}
}
