import {
  ClienteContatoOutput,
  ClienteDetalheOutput,
  ClienteHistoricoCarteiraOutput,
  ClientePagamentoOutput,
  ClientePlanoAtualOutput,
  ClienteResumoCarteiraOutput,
  ClienteTratamentoOutput,
  MensalidadeCacheOutput
} from "../dtos/cliente.detalhe.dto";
import ClienteMapper from "./cliente.mapper";
import DependenteMapper from "./dependente.mapper";
import PropostaMigracaoMapper from "./proposta.migracao.mapper";
import SimulacaoMigracaoMapper from "./simulacao.migracao.mapper";

function toIsoDate(value?: Date | null): string | null {
  return value ? new Date(value).toISOString().slice(0, 10) : null;
}

export default class ClienteDetalheMapper {
  static mensalidadeToOutput(item: {
    cliente_id?: number | null;
    s4e_associado_id?: number | null;
    competencia?: Date | null;
    vencimento?: Date | null;
    valor: number;
    status?: string | null;
    linha_digitavel?: string | null;
    payload: unknown;
  }): MensalidadeCacheOutput {
    return {
      clienteId: item.cliente_id ?? null,
      s4eAssociadoId: item.s4e_associado_id ?? null,
      competencia: item.competencia ? new Date(item.competencia).toISOString().slice(0, 10) : null,
      vencimento: item.vencimento ? new Date(item.vencimento).toISOString().slice(0, 10) : null,
      valor: Number(item.valor ?? 0),
      status: item.status ?? null,
      linhaDigitavel: item.linha_digitavel ?? null,
      payload: item.payload ?? null
    };
  }

  static toOutput(data: {
    cliente: any;
    planoAtual: {
      cliente_id: number;
      plano_id: number;
      nome_plano: string;
      origem: string | null;
      status: string | null;
      data_inicio: Date | null;
      data_fim: Date | null;
      valor_mensal: number;
      adesionista_usuario_id: number | null;
      adesionista_nome: string | null;
    } | null;
    contatos: Array<{
      tipo_codigo: string;
      valor: string;
      principal: boolean;
    }>;
    resumo: {
      totalPago: number;
      totalTratamentos: number;
      relacaoPagamentoUso: number;
      quantidadePagamentos: number;
      quantidadeTratamentos: number;
      ultimoPagamentoEm: Date | null;
      ultimoTratamentoEm: Date | null;
      valorFamiliarAtual: number;
    };
    historicoFinanceiro: Array<{
      referencia: string;
      total_pago: number;
      total_tratamentos: number;
    }>;
    pagamentos: Array<{
      id: number;
      competencia: Date | null;
      data_pagamento: Date | null;
      valor_cobrado: number;
      valor_pago: number;
      status: string;
      origem: string;
      referencia_externa: string | null;
      observacao: string | null;
    }>;
    tratamentos: Array<{
      id: number;
      dependente_id: number | null;
      dependente_nome: string | null;
      data_atendimento: Date | null;
      descricao: string;
      categoria: string | null;
      valor_tabela: number;
      valor_coberto: number;
      valor_coparticipacao: number;
      origem: string;
    }>;
    dependentes: any[];
    mensalidades: Array<{
      cliente_id?: number | null;
      s4e_associado_id?: number | null;
      competencia?: Date | null;
      vencimento?: Date | null;
      valor: number;
      status?: string | null;
      linha_digitavel?: string | null;
      payload: unknown;
    }>;
    simulacoes: any[];
    propostas: any[];
  }): ClienteDetalheOutput {
    const planoAtual: ClientePlanoAtualOutput | null = data.planoAtual
      ? {
        clienteId: Number(data.planoAtual.cliente_id),
        planoId: Number(data.planoAtual.plano_id),
        nomePlano: data.planoAtual.nome_plano,
        origem: data.planoAtual.origem ?? null,
        status: data.planoAtual.status ?? null,
        dataInicio: toIsoDate(data.planoAtual.data_inicio),
        dataFim: toIsoDate(data.planoAtual.data_fim),
        valorMensal: Number(data.planoAtual.valor_mensal ?? 0),
        adesionistaUsuarioId: data.planoAtual.adesionista_usuario_id ? Number(data.planoAtual.adesionista_usuario_id) : null,
        adesionistaNome: data.planoAtual.adesionista_nome ?? null
      }
      : null;

    const contatos: ClienteContatoOutput[] = (data.contatos || []).map((item) => ({
      tipoCodigo: item.tipo_codigo,
      valor: item.valor,
      principal: Boolean(item.principal)
    }));

    const resumo: ClienteResumoCarteiraOutput = {
      totalPago: Number(data.resumo.totalPago ?? 0),
      totalTratamentos: Number(data.resumo.totalTratamentos ?? 0),
      relacaoPagamentoUso: Number(data.resumo.relacaoPagamentoUso ?? 0),
      quantidadePagamentos: Number(data.resumo.quantidadePagamentos ?? 0),
      quantidadeTratamentos: Number(data.resumo.quantidadeTratamentos ?? 0),
      ultimoPagamentoEm: toIsoDate(data.resumo.ultimoPagamentoEm),
      ultimoTratamentoEm: toIsoDate(data.resumo.ultimoTratamentoEm),
      valorFamiliarAtual: Number(data.resumo.valorFamiliarAtual ?? 0)
    };

    const historicoFinanceiro: ClienteHistoricoCarteiraOutput[] = (data.historicoFinanceiro || []).map((item) => ({
      referencia: item.referencia,
      totalPago: Number(item.total_pago ?? 0),
      totalTratamentos: Number(item.total_tratamentos ?? 0)
    }));

    const pagamentos: ClientePagamentoOutput[] = (data.pagamentos || []).map((item) => ({
      id: Number(item.id),
      competencia: toIsoDate(item.competencia),
      dataPagamento: toIsoDate(item.data_pagamento),
      valorCobrado: Number(item.valor_cobrado ?? 0),
      valorPago: Number(item.valor_pago ?? 0),
      status: item.status,
      origem: item.origem,
      referenciaExterna: item.referencia_externa ?? null,
      observacao: item.observacao ?? null
    }));

    const tratamentos: ClienteTratamentoOutput[] = (data.tratamentos || []).map((item) => ({
      id: Number(item.id),
      dependenteId: item.dependente_id ? Number(item.dependente_id) : null,
      dependenteNome: item.dependente_nome ?? null,
      dataAtendimento: toIsoDate(item.data_atendimento),
      descricao: item.descricao,
      categoria: item.categoria ?? null,
      valorTabela: Number(item.valor_tabela ?? 0),
      valorCoberto: Number(item.valor_coberto ?? 0),
      valorCoparticipacao: Number(item.valor_coparticipacao ?? 0),
      origem: item.origem
    }));

    return {
      cliente: ClienteMapper.toOutput(data.cliente),
      planoAtual,
      contatos,
      resumo,
      historicoFinanceiro,
      pagamentos,
      tratamentos,
      dependentes: DependenteMapper.toOutputList(data.dependentes),
      mensalidades: (data.mensalidades || []).map((item) => this.mensalidadeToOutput(item)),
      simulacoes: SimulacaoMigracaoMapper.toOutputList(data.simulacoes),
      propostas: PropostaMigracaoMapper.toOutputList(data.propostas)
    };
  }
}
