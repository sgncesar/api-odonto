export interface SalvarPlanoInput {
  codigoExterno?: string | null;
  s4ePlanoId?: number | null;
  s4eEmpresaId?: number | null;
  nome: string;
  modalidade: "LEGADO" | "NOVO";
  registroAns?: string | null;
  descricao?: string | null;
  valorTitular?: number;
  valorDependente?: number;
  valorAgregado?: number;
  s4eDataInicio?: string | null;
  s4eDataFimComercializacao?: string | null;
  s4eDataSuspensao?: string | null;
  permiteCashback?: boolean;
  permiteIndicacao?: boolean;
  ativo?: boolean;
}

export interface ListarPlanosFiltro {
  q?: string;
  modalidade?: string;
  ativo?: boolean;
  s4eEmpresaId?: number;
}

export interface ImportarPlanosS4EInput {
  empresaId: number;
}

export interface PreviewImportacaoPlanoS4EItem {
  s4ePlanoId: number;
  empresaId: number;
  nome: string;
  dataInicio: string | null;
  valorTitular: number;
  valorDependente: number;
  valorAgregado: number;
  acao: "CRIAR" | "ATUALIZAR" | "VINCULAR";
  motivo: string;
  planoLocalId: number | null;
  planoLocalNome: string | null;
}

export interface PreviewImportacaoPlanosS4EOutput {
  empresaId: number;
  registrosLidos: number;
  criar: number;
  atualizar: number;
  vincular: number;
  itens: PreviewImportacaoPlanoS4EItem[];
}

export interface ImportarPlanosS4EOutput {
  empresaId: number;
  registrosLidos: number;
  planosCriados: number;
  planosAtualizados: number;
  planosVinculados: number;
  erros: string[];
}

export interface PlanoOutput {
  id: number;
  codigoExterno: string | null;
  s4ePlanoId: number | null;
  s4eEmpresaId: number | null;
  nome: string;
  modalidade: string;
  registroAns: string | null;
  descricao: string | null;
  valorTitular: number;
  valorDependente: number;
  valorAgregado: number;
  s4eDataInicio: string | null;
  s4eDataFimComercializacao: string | null;
  s4eDataSuspensao: string | null;
  permiteCashback: boolean;
  permiteIndicacao: boolean;
  ativo: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}
