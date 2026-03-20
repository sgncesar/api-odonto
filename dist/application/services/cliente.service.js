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
const cliente_mapper_1 = __importDefault(require("../mappers/cliente.mapper"));
function parseDate(value) {
    if (!value) {
        return null;
    }
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
}
class ClienteService {
    constructor(clienteRepository, clienteCarteiraRepository, dependenteRepository, mensalidadeCacheRepository, simulacaoMigracaoRepository, propostaMigracaoRepository) {
        this.clienteRepository = clienteRepository;
        this.clienteCarteiraRepository = clienteCarteiraRepository;
        this.dependenteRepository = dependenteRepository;
        this.mensalidadeCacheRepository = mensalidadeCacheRepository;
        this.simulacaoMigracaoRepository = simulacaoMigracaoRepository;
        this.propostaMigracaoRepository = propostaMigracaoRepository;
    }
    async validarCpfUnico(cpf, currentId) {
        if (!cpf) {
            return;
        }
        const existente = await this.clienteRepository.getByCpf(cpf);
        if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
            throw new AppError_1.default("CPF ja cadastrado para outro cliente", status.CONFLICT);
        }
    }
    validarEntity(entity) {
        if (!entity.props.nome || entity.props.nome.length < 3) {
            throw new AppError_1.default("Nome do cliente e obrigatorio", status.BAD_REQUEST);
        }
    }
    async listar(filters) {
        return this.clienteRepository.listar(filters);
    }
    async buscarPorId(id) {
        const cliente = await this.clienteRepository.getById(id);
        if (!cliente) {
            throw new AppError_1.default("Cliente nao encontrado", status.NOT_FOUND);
        }
        return cliente;
    }
    async buscarDetalhePorId(id) {
        const cliente = await this.buscarPorId(id);
        const [planoAtual, contatos, resumoBase, historicoFinanceiro, pagamentos, tratamentos, dependentes, mensalidades, simulacoes, propostas] = await Promise.all([
            this.clienteCarteiraRepository.getPlanoAtual(id),
            this.clienteCarteiraRepository.listarContatos(id),
            this.clienteCarteiraRepository.getResumo(id),
            this.clienteCarteiraRepository.listarHistorico(id),
            this.clienteCarteiraRepository.listarPagamentos(id),
            this.clienteCarteiraRepository.listarTratamentos(id),
            this.dependenteRepository.listarPorClienteId(id),
            this.mensalidadeCacheRepository.listarPorCliente(id),
            this.simulacaoMigracaoRepository.listarPorClienteId(id),
            this.propostaMigracaoRepository.listarPorClienteId(id)
        ]);
        const valorDependentes = dependentes.reduce((acc, item) => acc + Number(item.props.valor_plano ?? 0), 0);
        const totalTratamentos = Number(resumoBase.total_tratamentos ?? 0);
        const totalPago = Number(resumoBase.total_pago ?? 0);
        return {
            cliente,
            planoAtual,
            contatos,
            resumo: {
                totalPago,
                totalTratamentos,
                relacaoPagamentoUso: totalTratamentos > 0
                    ? Math.round(((totalPago / totalTratamentos) * 100 + Number.EPSILON) * 100) / 100
                    : 0,
                quantidadePagamentos: Number(resumoBase.quantidade_pagamentos ?? 0),
                quantidadeTratamentos: Number(resumoBase.quantidade_tratamentos ?? 0),
                ultimoPagamentoEm: resumoBase.ultimo_pagamento_em ?? null,
                ultimoTratamentoEm: resumoBase.ultimo_tratamento_em ?? null,
                valorFamiliarAtual: Math.round(((Number(cliente.props.mensalidade_atual ?? 0) + valorDependentes) + Number.EPSILON) * 100) / 100
            },
            historicoFinanceiro,
            pagamentos,
            tratamentos,
            dependentes,
            mensalidades,
            simulacoes,
            propostas
        };
    }
    async criar(input) {
        const entity = cliente_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCpfUnico(entity.props.cpf);
        return this.clienteRepository.insert(entity);
    }
    async atualizar(id, input) {
        const atual = await this.clienteRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Cliente nao encontrado", status.NOT_FOUND);
        }
        const entity = cliente_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCpfUnico(entity.props.cpf, id);
        return this.clienteRepository.update(id, entity);
    }
    async inativar(id) {
        const atual = await this.clienteRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Cliente nao encontrado", status.NOT_FOUND);
        }
        await this.clienteRepository.inativar(id);
    }
    async criarPagamento(clienteId, input) {
        const cliente = await this.buscarPorId(clienteId);
        const competencia = parseDate(input.competencia);
        const dataPagamento = parseDate(input.dataPagamento);
        return this.clienteCarteiraRepository.insertPagamento({
            cliente_id: Number(cliente.props.id),
            competencia,
            data_pagamento: dataPagamento,
            valor_cobrado: Number(input.valorCobrado ?? 0),
            valor_pago: Number(input.valorPago ?? input.valorCobrado ?? 0),
            status: String(input.status || "PAGO").trim().toUpperCase(),
            origem: String(input.origem || "MANUAL").trim().toUpperCase(),
            referencia_externa: input.referenciaExterna?.trim() || null,
            observacao: input.observacao?.trim() || null
        });
    }
    async criarTratamento(clienteId, input) {
        const cliente = await this.buscarPorId(clienteId);
        const dataAtendimento = parseDate(input.dataAtendimento);
        if (!dataAtendimento) {
            throw new AppError_1.default("Data do tratamento invalida", status.BAD_REQUEST);
        }
        if (!String(input.descricao || "").trim()) {
            throw new AppError_1.default("Descricao do tratamento e obrigatoria", status.BAD_REQUEST);
        }
        return this.clienteCarteiraRepository.insertTratamento({
            cliente_id: Number(cliente.props.id),
            dependente_id: input.dependenteId ?? null,
            data_atendimento: dataAtendimento,
            descricao: String(input.descricao).trim(),
            categoria: input.categoria?.trim() || null,
            valor_tabela: Number(input.valorTabela ?? 0),
            valor_coberto: Number(input.valorCoberto ?? 0),
            valor_coparticipacao: Number(input.valorCoparticipacao ?? 0),
            origem: String(input.origem || "MANUAL").trim().toUpperCase()
        });
    }
}
exports.default = ClienteService;
