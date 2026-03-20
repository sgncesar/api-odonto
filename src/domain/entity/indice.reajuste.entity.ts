export interface IndiceReajusteProps {
  id?: number;
  indice_nome: string;
  ano: number;
  periodo_inicio: Date;
  periodo_fim: Date;
  percentual: number;
  origem: string;
  observacao?: string | null;
  created_at?: Date;
}

export default class IndiceReajusteEntity {
  constructor(public readonly props: IndiceReajusteProps) {}
}
