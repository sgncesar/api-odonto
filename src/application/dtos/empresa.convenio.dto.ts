export interface SalvarEmpresaConvenioInput {
  reparticaoId?: number | null;
  codigoExterno?: string | null;
  nomeFantasia: string;
  razaoSocial?: string | null;
  cnpj?: string | null;
  ativo?: boolean;
}

export interface EmpresaConvenioOutput {
  id: number;
  reparticaoId: number | null;
  codigoExterno: string | null;
  nomeFantasia: string;
  razaoSocial: string | null;
  cnpj: string | null;
  ativo: boolean;
}
