export interface SalvarDependenteInput {
  clienteId: number;
  s4eDependenteId?: number | null;
  codigoExterno?: string | null;
  planoId?: number | null;
  nome: string;
  cpf?: string | null;
  dataNascimento?: string | null;
  sexo?: "MASCULINO" | "FEMININO" | "OUTRO" | null;
  grauParentesco?: string | null;
  numeroCarteira?: string | null;
  valorPlano?: number;
  situacao?: "ATIVO" | "INATIVO" | "CANCELADO" | "SUSPENSO";
  observacao?: string | null;
  ativo?: boolean;
}

export interface DependenteOutput {
  id: number;
  clienteId: number;
  s4eDependenteId: number | null;
  codigoExterno: string | null;
  planoId: number | null;
  nome: string;
  cpf: string | null;
  dataNascimento: string | null;
  sexo: string | null;
  grauParentesco: string | null;
  numeroCarteira: string | null;
  valorPlano: number;
  situacao: string;
  observacao: string | null;
  ativo: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}
