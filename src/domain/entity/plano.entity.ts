export interface PlanoProps {
  id?: number;
  codigo_externo?: string | null;
  nome: string;
  modalidade: string;
  registro_ans?: string | null;
  descricao?: string | null;
  valor_titular?: number;
  valor_dependente?: number;
  permite_cashback?: boolean;
  permite_indicacao?: boolean;
  ativo?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export default class PlanoEntity {
  constructor(public readonly props: PlanoProps) {}
}
