export interface PropostaMigracaoProps {
  id?: number;
  simulacao_id: number;
  numero_proposta?: string | null;
  status?: string;
  documento_url?: string | null;
  payload_envio?: unknown;
  payload_retorno?: unknown;
  aprovado_por_usuario_id?: number | null;
  aprovado_em?: Date | null;
  data_envio?: Date | null;
  data_resposta?: Date | null;
  usuario_responsavel_validacao_id?: number | null;
  usuario_responsavel_validacao_nome?: string | null;
  data_inicio_validacao?: Date | null;
  data_conclusao_validacao?: Date | null;
  motivo_pendencia?: string | null;
  observacao_validacao?: string | null;
  checklist_validacao?: Record<string, unknown> | null;
  created_at?: Date;
  updated_at?: Date;
}

export default class PropostaMigracaoEntity {
  constructor(public readonly props: PropostaMigracaoProps) {}
}
