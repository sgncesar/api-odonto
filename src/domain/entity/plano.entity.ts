export interface PlanoProps {
  id?: number;
  codigo_externo?: string | null;
  s4e_plano_id?: number | null;
  s4e_empresa_id?: number | null;
  nome: string;
  modalidade: string;
  registro_ans?: string | null;
  descricao?: string | null;
  valor_titular?: number;
  valor_dependente?: number;
  valor_agregado?: number;
  s4e_data_inicio?: Date | null;
  s4e_data_fim_comercializacao?: Date | null;
  s4e_data_suspensao?: Date | null;
  permite_cashback?: boolean;
  permite_indicacao?: boolean;
  ativo?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export default class PlanoEntity {
  constructor(public readonly props: PlanoProps) {}
}
