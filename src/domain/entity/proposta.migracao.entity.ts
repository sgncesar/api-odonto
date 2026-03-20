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
  created_at?: Date;
  updated_at?: Date;
}

export default class PropostaMigracaoEntity {
  constructor(public readonly props: PropostaMigracaoProps) {}
}
