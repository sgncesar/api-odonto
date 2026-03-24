"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AppError_1 = __importDefault(require("../errors/AppError"));
const status = __importStar(require("../../constraints/http.status"));
const simulacao_migracao_entity_1 = __importDefault(require("../../domain/entity/simulacao.migracao.entity"));
const simulacao_migracao_item_entity_1 = __importDefault(require("../../domain/entity/simulacao.migracao.item.entity"));
function safeFiniteNumber(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}
function roundMoney(value) {
    return Math.round((safeFiniteNumber(value) + Number.EPSILON) * 100) / 100;
}
class SimulacaoMigracaoService {
    constructor(simulacaoRepository, clienteRepository, planoRepository, indiceReajusteRepository, clienteCarteiraRepository) {
        this.simulacaoRepository = simulacaoRepository;
        this.clienteRepository = clienteRepository;
        this.planoRepository = planoRepository;
        this.indiceReajusteRepository = indiceReajusteRepository;
        this.clienteCarteiraRepository = clienteCarteiraRepository;
    }
    async listar() {
        return this.simulacaoRepository.listar();
    }
    async buscarPorId(id) {
        const simulacao = await this.simulacaoRepository.getById(id);
        if (!simulacao) {
            throw new AppError_1.default("Simulacao nao encontrada", status.NOT_FOUND);
        }
        const itens = await this.simulacaoRepository.listarItens(id);
        return { simulacao, itens };
    }
    async criar(input, usuarioId) {
        const cliente = await this.clienteRepository.getById(Number(input.clienteId));
        if (!cliente) {
            throw new AppError_1.default("Cliente nao encontrado", status.NOT_FOUND);
        }
        const planoSugerido = await this.planoRepository.getById(Number(input.planoSugeridoId));
        if (!planoSugerido) {
            throw new AppError_1.default("Plano sugerido nao encontrado", status.NOT_FOUND);
        }
        const planoAtualCarteira = await this.clienteCarteiraRepository.getPlanoAtual(Number(input.clienteId));
        let planoAtual = null;
        if (input.planoAtualId) {
            planoAtual = await this.planoRepository.getById(Number(input.planoAtualId));
            if (!planoAtual) {
                throw new AppError_1.default("Plano atual nao encontrado", status.NOT_FOUND);
            }
        }
        else if (planoAtualCarteira?.plano_id) {
            planoAtual = await this.planoRepository.getById(Number(planoAtualCarteira.plano_id));
        }
        const resumoCarteira = await this.clienteCarteiraRepository.getResumo(Number(input.clienteId));
        const indiceNome = String(input.indiceNome || "INPC").trim().toUpperCase();
        const valorAtual = safeFiniteNumber(planoAtualCarteira?.valor_mensal ?? cliente.props.mensalidade_atual ?? 0);
        const dataAdesao = cliente.props.data_adesao ?? cliente.props.created_at ?? new Date();
        const ultimoTratamento = resumoCarteira.ultimo_tratamento_em ?? null;
        const dataMarco = ultimoTratamento && ultimoTratamento > dataAdesao ? ultimoTratamento : dataAdesao;
        const todosIndices = await this.indiceReajusteRepository.listar({ indiceNome });
        const indicesAplicaveis = todosIndices.filter((item) => item.props.periodo_inicio >= new Date(new Date(dataMarco).toDateString()));
        let acumulado = valorAtual;
        const itens = [];
        indicesAplicaveis.forEach((indice, index) => {
            const base = acumulado;
            acumulado = roundMoney(base * (1 + Number(indice.props.percentual) / 100));
            itens.push(new simulacao_migracao_item_entity_1.default({
                simulacao_id: 0,
                tipo_item: "INDICE",
                referencia: `${indice.props.indice_nome}-${indice.props.ano}`,
                descricao: `${indice.props.indice_nome} ${indice.props.ano}`,
                valor_base: base,
                percentual: Number(indice.props.percentual),
                valor_resultante: acumulado,
                ordem: index + 1
            }));
        });
        const valorCorrigido = roundMoney(acumulado);
        const valorSugerido = roundMoney(safeFiniteNumber(planoSugerido.props.valor_titular, valorAtual));
        const diferencaAbsoluta = roundMoney(valorSugerido - valorAtual);
        const diferencaPercentual = valorAtual > 0 ? roundMoney((diferencaAbsoluta / valorAtual) * 100) : 0;
        const totalPago = roundMoney(Number(resumoCarteira.total_pago ?? 0));
        const totalTratamentos = roundMoney(Number(resumoCarteira.total_tratamentos ?? 0));
        const relacaoPagamentoUso = totalTratamentos > 0
            ? roundMoney((totalPago / totalTratamentos) * 100)
            : 0;
        let leituraCarteira = "SEM_USO";
        let recomendacaoCarteira = "Cliente sem historico de uso registrado. A migracao deve ser guiada principalmente pela defasagem da mensalidade e pela estrategia comercial.";
        if (totalTratamentos > 0 && relacaoPagamentoUso < 100) {
            leituraCarteira = "USO_ACIMA_DO_PAGO";
            recomendacaoCarteira = "O cliente usufruiu mais do que pagou historicamente. A recomendacao e priorizar regularizacao e migracao para um plano sustentavel.";
        }
        else if (totalTratamentos > 0 && relacaoPagamentoUso < 180) {
            leituraCarteira = "CARTEIRA_EQUILIBRADA";
            recomendacaoCarteira = "A carteira esta em faixa intermediaria entre pagamento e uso. Vale comparar o valor ideal reajustado com o ganho de beneficios do novo plano.";
        }
        else if (totalTratamentos > 0) {
            leituraCarteira = "PAGO_ACIMA_DO_USO";
            recomendacaoCarteira = "O historico mostra pagamento acima do uso acumulado. A abordagem pode enfatizar upgrade de beneficios, cashback e indicacao.";
        }
        const cashback = roundMoney(Number(input.cashbackEstimado ?? 0));
        const indicacao = roundMoney(Number(input.indicacaoEstimado ?? 0));
        const simulacao = await this.simulacaoRepository.insert(new simulacao_migracao_entity_1.default({
            cliente_id: Number(input.clienteId),
            regra_migracao_id: input.regraMigracaoId ?? null,
            plano_atual_id: planoAtual?.props.id ?? planoAtualCarteira?.plano_id ?? input.planoAtualId ?? null,
            plano_sugerido_id: Number(planoSugerido.props.id),
            indice_nome: indiceNome,
            valor_mensalidade_atual: valorAtual,
            valor_mensalidade_corrigida: valorCorrigido,
            valor_mensalidade_sugerida: valorSugerido,
            diferenca_absoluta: diferencaAbsoluta,
            diferenca_percentual: diferencaPercentual,
            cashback_estimado: cashback,
            indicacao_estimado: indicacao,
            status: "RASCUNHO",
            criado_por_usuario_id: usuarioId ?? null,
            payload_calculo: {
                cliente: {
                    id: cliente.props.id,
                    nome: cliente.props.nome,
                    dataAdesao: dataAdesao instanceof Date ? dataAdesao.toISOString().slice(0, 10) : null,
                    ultimoTratamentoEm: ultimoTratamento instanceof Date ? ultimoTratamento.toISOString().slice(0, 10) : null,
                    dataMarcoCalculo: dataMarco instanceof Date ? dataMarco.toISOString().slice(0, 10) : null,
                    totalPago,
                    totalTratamentos,
                    relacaoPagamentoUso
                },
                planoAtual: planoAtual ? {
                    id: planoAtual.props.id,
                    nome: planoAtual.props.nome,
                    modalidade: planoAtual.props.modalidade,
                    valorMensal: safeFiniteNumber(planoAtualCarteira?.valor_mensal, valorAtual),
                    origem: planoAtualCarteira?.origem ?? null,
                    status: planoAtualCarteira?.status ?? null,
                    dataInicio: planoAtualCarteira?.data_inicio instanceof Date ? planoAtualCarteira.data_inicio.toISOString().slice(0, 10) : null
                } : null,
                planoSugerido: {
                    id: planoSugerido.props.id,
                    nome: planoSugerido.props.nome,
                    modalidade: planoSugerido.props.modalidade,
                    valorMensal: safeFiniteNumber(planoSugerido.props.valor_titular, valorAtual)
                },
                leituraFinanceira: {
                    mensalidadeAtual: valorAtual,
                    mensalidadeIdealReajustada: valorCorrigido,
                    mensalidadeNovoPlano: valorSugerido,
                    diferencaNovoPlanoVsAtual: diferencaAbsoluta,
                    diferencaNovoPlanoVsAtualPercentual: diferencaPercentual,
                    leituraCarteira,
                    recomendacaoCarteira
                },
                quantidadeIndicesAplicados: indicesAplicaveis.length,
                valorFamiliarAtual: safeFiniteNumber(planoAtualCarteira?.valor_mensal ?? cliente.props.mensalidade_atual ?? 0)
            }
        }));
        const itensPersistencia = [
            ...itens.map((item) => new simulacao_migracao_item_entity_1.default({
                ...item.props,
                simulacao_id: Number(simulacao.props.id)
            })),
            new simulacao_migracao_item_entity_1.default({
                simulacao_id: Number(simulacao.props.id),
                tipo_item: "BENEFICIO",
                referencia: "PLANO_SUGERIDO",
                descricao: `Plano sugerido: ${planoSugerido.props.nome}`,
                valor_base: valorCorrigido,
                percentual: null,
                valor_resultante: valorSugerido,
                ordem: itens.length + 1
            })
        ];
        await this.simulacaoRepository.insertItens(itensPersistencia);
        return {
            simulacao,
            itens: await this.simulacaoRepository.listarItens(Number(simulacao.props.id))
        };
    }
    async excluir(id) {
        const atual = await this.simulacaoRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Simulacao nao encontrada", status.NOT_FOUND);
        }
        await this.simulacaoRepository.excluir(id);
    }
    async aprovar(id, usuarioId) {
        const atual = await this.simulacaoRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Simulacao nao encontrada", status.NOT_FOUND);
        }
        return this.simulacaoRepository.atualizarStatus(id, "APROVADA", usuarioId ?? null);
    }
}
exports.default = SimulacaoMigracaoService;
