"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cliente_mapper_1 = __importDefault(require("./cliente.mapper"));
const dependente_mapper_1 = __importDefault(require("./dependente.mapper"));
const proposta_migracao_mapper_1 = __importDefault(require("./proposta.migracao.mapper"));
const simulacao_migracao_mapper_1 = __importDefault(require("./simulacao.migracao.mapper"));
function toIsoDate(value) {
    return value ? new Date(value).toISOString().slice(0, 10) : null;
}
class ClienteDetalheMapper {
    static mensalidadeToOutput(item) {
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
    static toOutput(data) {
        const planoAtual = data.planoAtual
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
        const contatos = (data.contatos || []).map((item) => ({
            tipoCodigo: item.tipo_codigo,
            valor: item.valor,
            principal: Boolean(item.principal)
        }));
        const resumo = {
            totalPago: Number(data.resumo.totalPago ?? 0),
            totalTratamentos: Number(data.resumo.totalTratamentos ?? 0),
            relacaoPagamentoUso: Number(data.resumo.relacaoPagamentoUso ?? 0),
            quantidadePagamentos: Number(data.resumo.quantidadePagamentos ?? 0),
            quantidadeTratamentos: Number(data.resumo.quantidadeTratamentos ?? 0),
            ultimoPagamentoEm: toIsoDate(data.resumo.ultimoPagamentoEm),
            ultimoTratamentoEm: toIsoDate(data.resumo.ultimoTratamentoEm),
            valorFamiliarAtual: Number(data.resumo.valorFamiliarAtual ?? 0)
        };
        const historicoFinanceiro = (data.historicoFinanceiro || []).map((item) => ({
            referencia: item.referencia,
            totalPago: Number(item.total_pago ?? 0),
            totalTratamentos: Number(item.total_tratamentos ?? 0)
        }));
        const pagamentos = (data.pagamentos || []).map((item) => ({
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
        const tratamentos = (data.tratamentos || []).map((item) => ({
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
            cliente: cliente_mapper_1.default.toOutput(data.cliente),
            planoAtual,
            contatos,
            resumo,
            historicoFinanceiro,
            pagamentos,
            tratamentos,
            dependentes: dependente_mapper_1.default.toOutputList(data.dependentes),
            mensalidades: (data.mensalidades || []).map((item) => this.mensalidadeToOutput(item)),
            simulacoes: simulacao_migracao_mapper_1.default.toOutputList(data.simulacoes),
            propostas: proposta_migracao_mapper_1.default.toOutputList(data.propostas)
        };
    }
}
exports.default = ClienteDetalheMapper;
