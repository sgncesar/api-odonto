export interface PropostaMigracaoAprovacaoProps {
  id?: number;
  proposta_migracao_id: number;
  nivel: number;
  status: string;
  usuario_responsavel_id?: number | null;
  usuario_responsavel_nome?: string | null;
  usuario_acao_id?: number | null;
  usuario_acao_nome?: string | null;
  observacao?: string | null;
  acao_em?: Date | null;
  created_at?: Date;
}

export default class PropostaMigracaoAprovacaoEntity {
  constructor(public readonly props: PropostaMigracaoAprovacaoProps) {}
}
