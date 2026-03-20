export interface SimulacaoMigracaoProps {
  id?: number;
  cliente_id: number;
  regra_migracao_id?: number | null;
  plano_atual_id?: number | null;
  plano_sugerido_id?: number | null;
  indice_nome: string;
  valor_mensalidade_atual: number;
  valor_mensalidade_corrigida: number;
  valor_mensalidade_sugerida: number;
  diferenca_absoluta: number;
  diferenca_percentual: number;
  cashback_estimado?: number;
  indicacao_estimado?: number;
  status?: string;
  payload_calculo?: unknown;
  criado_por_usuario_id?: number | null;
  aprovado_por_usuario_id?: number | null;
  aprovado_em?: Date | null;
  created_at?: Date;
  updated_at?: Date;
}

export default class SimulacaoMigracaoEntity {
  constructor(public readonly props: SimulacaoMigracaoProps) {}
}
