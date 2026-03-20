export interface CriarPropostaMigracaoInput {
  simulacaoId: number;
  numeroProposta?: string | null;
  documentoUrl?: string | null;
  observacaoAprovacao?: string | null;
}

export interface AcaoPropostaMigracaoInput {
  observacao?: string | null;
}

export interface EnviarPropostaMigracaoS4EInput {
  observacao?: string | null;
}

export interface PropostaMigracaoAprovacaoOutput {
  id: number;
  propostaMigracaoId: number;
  nivel: number;
  status: string;
  usuarioResponsavelId: number | null;
  usuarioAcaoId: number | null;
  observacao: string | null;
  acaoEm: string | null;
  createdAt: string | null;
}

export interface PropostaMigracaoOutput {
  id: number;
  simulacaoId: number;
  numeroProposta: string | null;
  status: string;
  documentoUrl: string | null;
  payloadEnvio: unknown;
  payloadRetorno: unknown;
  aprovadoPorUsuarioId: number | null;
  aprovadoEm: string | null;
  dataEnvio: string | null;
  dataResposta: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  aprovacoes?: PropostaMigracaoAprovacaoOutput[];
}
