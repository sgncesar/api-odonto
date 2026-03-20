export interface SalvarIndiceReajusteInput {
  indiceNome: string;
  ano: number;
  periodoInicio: string;
  periodoFim: string;
  percentual: number;
  origem: string;
  observacao?: string | null;
}

export interface ListarIndicesReajusteFiltro {
  indiceNome?: string;
  ano?: number;
}

export interface IndiceReajusteOutput {
  id: number;
  indiceNome: string;
  ano: number;
  periodoInicio: string;
  periodoFim: string;
  percentual: number;
  origem: string;
  observacao: string | null;
  createdAt: string | null;
}
