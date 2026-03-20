export interface CriarSimulacaoMigracaoInput {
  clienteId: number;
  regraMigracaoId?: number | null;
  planoAtualId?: number | null;
  planoSugeridoId: number;
  indiceNome?: string;
  cashbackEstimado?: number;
  indicacaoEstimado?: number;
}

export interface SimulacaoMigracaoItemOutput {
  id: number;
  simulacaoId: number;
  tipoItem: string;
  referencia: string | null;
  descricao: string;
  valorBase: number;
  percentual: number | null;
  valorResultante: number;
  ordem: number;
  createdAt: string | null;
}

export interface SimulacaoMigracaoOutput {
  id: number;
  clienteId: number;
  regraMigracaoId: number | null;
  planoAtualId: number | null;
  planoSugeridoId: number | null;
  indiceNome: string;
  valorMensalidadeAtual: number;
  valorMensalidadeCorrigida: number;
  valorMensalidadeSugerida: number;
  diferencaAbsoluta: number;
  diferencaPercentual: number;
  cashbackEstimado: number;
  indicacaoEstimado: number;
  status: string;
  payloadCalculo: unknown;
  criadoPorUsuarioId: number | null;
  aprovadoPorUsuarioId: number | null;
  aprovadoEm: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  itens?: SimulacaoMigracaoItemOutput[];
}
