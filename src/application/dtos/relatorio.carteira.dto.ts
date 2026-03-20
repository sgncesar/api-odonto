export interface RelatorioAgrupadoItemDTO {
  chave: string;
  label: string;
  total: number;
  valorMensalidade: number;
}

export interface RelatorioCarteiraResumoDTO {
  totalClientes: number;
  totalAtivos: number;
  totalSemVendedor: number;
  totalMensalidade: number;
  porStatus: RelatorioAgrupadoItemDTO[];
  porFormaPagamento: RelatorioAgrupadoItemDTO[];
  porVendedor: RelatorioAgrupadoItemDTO[];
  porEmpresa: RelatorioAgrupadoItemDTO[];
}

export interface RelatorioCarteiraFiltroDTO {
  q?: string;
  vendedorId?: number;
  empresaConvenioId?: number;
  reparticaoId?: number;
  formaPagamentoId?: number;
  situacao?: string;
  ativo?: boolean;
  semVendedor?: boolean;
}

export interface RelatorioCarteiraClienteDTO {
  id: number;
  nome: string;
  cpf: string | null;
  numeroCarteira: string | null;
  situacao: string;
  ativo: boolean;
  mensalidadeAtual: number;
  dataAdesao: string | null;
  empresaConvenioNome: string | null;
  reparticaoNome: string | null;
  vendedorNome: string | null;
  formaPagamentoDescricao: string | null;
  totalPago: number;
  totalUsufruido: number;
  saldoCarteira: number;
  ultimoPagamentoEm: string | null;
  ultimoTratamentoEm: string | null;
}
