export interface SalvarClienteInput {
  s4eAssociadoId?: number | null;
  codigoExterno?: string | null;
  empresaConvenioId?: number | null;
  reparticaoId?: number | null;
  vendedorId?: number | null;
  formaPagamentoId?: number | null;
  nome: string;
  cpf?: string | null;
  rg?: string | null;
  matricula?: string | null;
  numeroCarteira?: string | null;
  dataNascimento?: string | null;
  dataAdesao?: string | null;
  emailPrincipal?: string | null;
  telefonePrincipal?: string | null;
  mensalidadeAtual?: number;
  situacao?: "ATIVO" | "INADIMPLENTE" | "CANCELADO" | "SUSPENSO" | "PENDENTE";
  observacoes?: string | null;
  ativo?: boolean;
}

export interface ListarClientesFiltro {
  q?: string;
  vendedorId?: number;
  empresaConvenioId?: number;
  reparticaoId?: number;
  formaPagamentoId?: number;
  semVendedor?: boolean;
  situacao?: string;
  ativo?: boolean;
}

export interface ClienteOutput {
  id: number;
  s4eAssociadoId: number | null;
  codigoExterno: string | null;
  empresaConvenioId: number | null;
  empresaConvenioNome: string | null;
  reparticaoId: number | null;
  reparticaoNome: string | null;
  vendedorId: number | null;
  vendedorNome: string | null;
  formaPagamentoId: number | null;
  formaPagamentoDescricao: string | null;
  nome: string;
  cpf: string | null;
  rg: string | null;
  matricula: string | null;
  numeroCarteira: string | null;
  dataNascimento: string | null;
  dataAdesao: string | null;
  emailPrincipal: string | null;
  telefonePrincipal: string | null;
  mensalidadeAtual: number;
  situacao: string;
  observacoes: string | null;
  ativo: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}
