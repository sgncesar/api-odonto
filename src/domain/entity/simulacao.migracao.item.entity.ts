export interface SimulacaoMigracaoItemProps {
  id?: number;
  simulacao_id: number;
  tipo_item: string;
  referencia?: string | null;
  descricao: string;
  valor_base?: number;
  percentual?: number | null;
  valor_resultante?: number;
  ordem?: number;
  created_at?: Date;
}

export default class SimulacaoMigracaoItemEntity {
  constructor(public readonly props: SimulacaoMigracaoItemProps) {}
}
