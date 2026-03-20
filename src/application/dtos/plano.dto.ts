export interface SalvarPlanoInput {
  codigoExterno?: string | null;
  nome: string;
  modalidade: "LEGADO" | "NOVO";
  registroAns?: string | null;
  descricao?: string | null;
  valorTitular?: number;
  valorDependente?: number;
  permiteCashback?: boolean;
  permiteIndicacao?: boolean;
  ativo?: boolean;
}

export interface ListarPlanosFiltro {
  q?: string;
  modalidade?: string;
  ativo?: boolean;
}

export interface PlanoOutput {
  id: number;
  codigoExterno: string | null;
  nome: string;
  modalidade: string;
  registroAns: string | null;
  descricao: string | null;
  valorTitular: number;
  valorDependente: number;
  permiteCashback: boolean;
  permiteIndicacao: boolean;
  ativo: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}
