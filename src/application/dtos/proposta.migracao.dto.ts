export interface CriarPropostaMigracaoInput {
  simulacaoId: number;
  numeroProposta?: string | null;
  documentoUrl?: string | null;
  observacaoAprovacao?: string | null;
}

export interface AcaoPropostaMigracaoInput {
  observacao?: string | null;
  usuarioResponsavelValidacaoId?: number | null;
  motivoPendencia?: string | null;
  checklistValidacao?: Record<string, unknown> | null;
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
  usuarioResponsavelNome: string | null;
  usuarioAcaoId: number | null;
  usuarioAcaoNome: string | null;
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
  usuarioResponsavelValidacaoId: number | null;
  usuarioResponsavelValidacaoNome: string | null;
  dataInicioValidacao: string | null;
  dataConclusaoValidacao: string | null;
  motivoPendencia: string | null;
  observacaoValidacao: string | null;
  checklistValidacao: Record<string, unknown> | null;
  createdAt: string | null;
  updatedAt: string | null;
  aprovacoes?: PropostaMigracaoAprovacaoOutput[];
}
