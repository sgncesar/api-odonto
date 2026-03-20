import { ClienteOutput } from "./cliente.dto";
import { DependenteOutput } from "./dependente.dto";
import { PropostaMigracaoOutput } from "./proposta.migracao.dto";
import { SimulacaoMigracaoOutput } from "./simulacao.migracao.dto";

export interface MensalidadeCacheOutput {
  clienteId: number | null;
  s4eAssociadoId: number | null;
  competencia: string | null;
  vencimento: string | null;
  valor: number;
  status: string | null;
  linhaDigitavel: string | null;
  payload: unknown;
}

export interface ClientePlanoAtualOutput {
  clienteId: number;
  planoId: number;
  nomePlano: string;
  origem: string | null;
  status: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  valorMensal: number;
  adesionistaUsuarioId: number | null;
  adesionistaNome: string | null;
}

export interface ClienteContatoOutput {
  tipoCodigo: string;
  valor: string;
  principal: boolean;
}

export interface ClienteResumoCarteiraOutput {
  totalPago: number;
  totalTratamentos: number;
  relacaoPagamentoUso: number;
  quantidadePagamentos: number;
  quantidadeTratamentos: number;
  ultimoPagamentoEm: string | null;
  ultimoTratamentoEm: string | null;
  valorFamiliarAtual: number;
}

export interface ClienteHistoricoCarteiraOutput {
  referencia: string;
  totalPago: number;
  totalTratamentos: number;
}

export interface ClientePagamentoOutput {
  id: number;
  competencia: string | null;
  dataPagamento: string | null;
  valorCobrado: number;
  valorPago: number;
  status: string;
  origem: string;
  referenciaExterna: string | null;
  observacao: string | null;
}

export interface ClienteTratamentoOutput {
  id: number;
  dependenteId: number | null;
  dependenteNome: string | null;
  dataAtendimento: string | null;
  descricao: string;
  categoria: string | null;
  valorTabela: number;
  valorCoberto: number;
  valorCoparticipacao: number;
  origem: string;
}

export interface ClienteDetalheOutput {
  cliente: ClienteOutput;
  planoAtual: ClientePlanoAtualOutput | null;
  contatos: ClienteContatoOutput[];
  resumo: ClienteResumoCarteiraOutput;
  historicoFinanceiro: ClienteHistoricoCarteiraOutput[];
  pagamentos: ClientePagamentoOutput[];
  tratamentos: ClienteTratamentoOutput[];
  dependentes: DependenteOutput[];
  mensalidades: MensalidadeCacheOutput[];
  simulacoes: SimulacaoMigracaoOutput[];
  propostas: PropostaMigracaoOutput[];
}
