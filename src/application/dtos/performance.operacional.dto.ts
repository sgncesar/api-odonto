export interface PerformanceOperacionalFiltroInput {
  competencia?: string;
}

export interface SalvarMetaOperacionalInput {
  usuarioId: number;
  competencia: string;
  metaSimulacoes?: number;
  metaValidacoes?: number;
  metaAprovacoes?: number;
  metaEnvios?: number;
  metaReceita?: number;
  observacao?: string | null;
  ativo?: boolean;
}

export interface SalvarComissaoVendedorInput {
  vendedorId: number;
  propostaMigracaoId?: number | null;
  clienteId?: number | null;
  competencia: string;
  descricao: string;
  baseCalculo?: number;
  percentual?: number;
  valor?: number;
  status?: string;
  observacao?: string | null;
}

export interface SalvarPremiacaoVendedorInput {
  vendedorId: number;
  competencia: string;
  titulo: string;
  criterio?: string | null;
  valor?: number;
  status?: string;
  observacao?: string | null;
}

export interface MetaOperacionalOutput {
  id: number;
  usuarioId: number;
  usuarioNome: string;
  competencia: string;
  metaSimulacoes: number;
  metaValidacoes: number;
  metaAprovacoes: number;
  metaEnvios: number;
  metaReceita: number;
  observacao: string | null;
  ativo: boolean;
}

export interface ComissaoVendedorOutput {
  id: number;
  vendedorId: number;
  vendedorNome: string;
  competencia: string;
  descricao: string;
  baseCalculo: number;
  percentual: number;
  valor: number;
  status: string;
  observacao: string | null;
  propostaMigracaoId: number | null;
  clienteId: number | null;
}

export interface PremiacaoVendedorOutput {
  id: number;
  vendedorId: number;
  vendedorNome: string;
  competencia: string;
  titulo: string;
  criterio: string | null;
  valor: number;
  status: string;
  observacao: string | null;
}

export interface ProdutividadeUsuarioOutput {
  usuarioId: number;
  usuarioNome: string;
  supervisorUsuarioId: number | null;
  supervisorNome: string | null;
  operador: boolean;
  supervisor: boolean;
  simulacoes: number;
  validacoes: number;
  aprovacoes: number;
  envios: number;
  receita: number;
  metaSimulacoes: number;
  metaValidacoes: number;
  metaAprovacoes: number;
  metaEnvios: number;
  metaReceita: number;
}

export interface SupervisorResumoOutput {
  supervisorUsuarioId: number;
  supervisorNome: string;
  totalOperadores: number;
  simulacoes: number;
  validacoes: number;
  aprovacoes: number;
  envios: number;
  receita: number;
  metaReceita: number;
}

export interface PerformanceVendedorResumoOutput {
  vendedorId: number;
  vendedorNome: string;
  clientes: number;
  propostasEnviadas: number;
  receita: number;
  totalComissao: number;
  totalPremiacao: number;
}

export interface PerformanceOperacionalResumoOutput {
  competencia: string;
  totais: {
    simulacoes: number;
    validacoes: number;
    aprovacoes: number;
    envios: number;
    receita: number;
    totalComissao: number;
    totalPremiacao: number;
  };
  produtividadeUsuarios: ProdutividadeUsuarioOutput[];
  supervisores: SupervisorResumoOutput[];
  vendedores: PerformanceVendedorResumoOutput[];
  metas: MetaOperacionalOutput[];
  comissoes: ComissaoVendedorOutput[];
  premiacoes: PremiacaoVendedorOutput[];
}
