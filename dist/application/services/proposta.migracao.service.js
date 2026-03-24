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
const proposta_migracao_aprovacao_entity_1 = __importDefault(require("../../domain/entity/proposta.migracao.aprovacao.entity"));
const proposta_migracao_entity_1 = __importDefault(require("../../domain/entity/proposta.migracao.entity"));
function gerarNumeroProposta(simulacaoId) {
    return `PMG-${simulacaoId}-${Date.now()}`;
}
function formatDate(value) {
    return value ? new Date(value).toISOString().slice(0, 10) : null;
}
function onlyDigits(value) {
    return String(value || "").replace(/\D/g, "");
}
function getEnvNumber(name, fallback) {
    const raw = String(process.env[name] || "").trim();
    if (!raw)
        return fallback;
    const value = Number(raw);
    return Number.isFinite(value) ? value : fallback;
}
function ensurePositive(name, value) {
    if (!Number.isFinite(value) || value <= 0) {
        throw new AppError_1.default(`Parametro ${name} nao encontrado para envio S4E`, status.BAD_REQUEST);
    }
    return value;
}
function mapSexoToS4E(value) {
    const normalized = String(value || "").trim().toUpperCase();
    if (normalized === "FEMININO" || normalized === "F")
        return 2;
    if (normalized === "OUTRO")
        return 3;
    return 1;
}
function resolveContatoTipo(tipoCodigo) {
    const normalized = tipoCodigo.toUpperCase();
    if (normalized === "EMAIL")
        return getEnvNumber("S4E_TIPO_CONTATO_EMAIL", 4);
    if (normalized === "CELULAR" || normalized === "WHATSAPP")
        return getEnvNumber("S4E_TIPO_CONTATO_CELULAR", 2);
    if (normalized === "FIXO" || normalized === "TRABALHO")
        return getEnvNumber("S4E_TIPO_CONTATO_FIXO", 1);
    return null;
}
const CHECKLIST_KEYS = [
    "dadosCadastraisConferidos",
    "dependentesConferidos",
    "planoAtualConferido",
    "planoNovoConferido",
    "valoresConferidos",
    "empresaVendedorPagamentoConferidos",
    "conformidadeAnsConferida",
    "dadosS4EConferidos"
];
function normalizeChecklist(value) {
    const source = value && typeof value === "object" ? value : {};
    return CHECKLIST_KEYS.reduce((acc, key) => {
        const raw = source[key];
        if (typeof raw === "boolean") {
            acc[key] = {
                conferido: raw,
                observacao: null,
                atualizadoEm: null,
                atualizadoPorUsuarioId: null,
                atualizadoPorNome: null
            };
            return acc;
        }
        const item = raw && typeof raw === "object" ? raw : {};
        acc[key] = {
            conferido: item.conferido === true,
            observacao: typeof item.observacao === "string" && item.observacao.trim() ? item.observacao.trim() : null,
            atualizadoEm: typeof item.atualizadoEm === "string" && item.atualizadoEm ? item.atualizadoEm : null,
            atualizadoPorUsuarioId: Number.isFinite(Number(item.atualizadoPorUsuarioId)) ? Number(item.atualizadoPorUsuarioId) : null,
            atualizadoPorNome: typeof item.atualizadoPorNome === "string" && item.atualizadoPorNome.trim() ? item.atualizadoPorNome.trim() : null
        };
        return acc;
    }, {});
}
function getChecklistPendencias(checklist) {
    const normalized = normalizeChecklist(checklist);
    return CHECKLIST_KEYS.filter((key) => normalized[key].conferido !== true);
}
class PropostaMigracaoService {
    constructor(propostaRepository, simulacaoRepository, clienteRepository, clienteCarteiraRepository, dependenteRepository, planoRepository, associadoCacheRepository, s4eClient, usuarioRepository) {
        this.propostaRepository = propostaRepository;
        this.simulacaoRepository = simulacaoRepository;
        this.clienteRepository = clienteRepository;
        this.clienteCarteiraRepository = clienteCarteiraRepository;
        this.dependenteRepository = dependenteRepository;
        this.planoRepository = planoRepository;
        this.associadoCacheRepository = associadoCacheRepository;
        this.s4eClient = s4eClient;
        this.usuarioRepository = usuarioRepository;
    }
    async listar() {
        return this.propostaRepository.listar();
    }
    async listarValidadores(usuarioAtualId) {
        const usuarios = await this.usuarioRepository.listar();
        return usuarios
            .filter((usuario) => usuario.props.ativo !== false && (usuario.props.operador === true ||
            usuario.props.supervisor === true ||
            Number(usuario.props.id) === Number(usuarioAtualId || 0)))
            .map((usuario) => ({
            id: Number(usuario.props.id),
            nome: String(usuario.props.nome || ""),
            email: String(usuario.props.email || ""),
            operador: usuario.props.operador === true,
            supervisor: usuario.props.supervisor === true,
            supervisorUsuarioId: usuario.props.supervisor_usuario_id ? Number(usuario.props.supervisor_usuario_id) : null,
            ativo: usuario.props.ativo !== false
        }))
            .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    }
    async buscarPorId(id) {
        const proposta = await this.propostaRepository.getById(id);
        if (!proposta) {
            throw new AppError_1.default("Proposta de migracao nao encontrada", status.NOT_FOUND);
        }
        const aprovacoes = await this.propostaRepository.listarAprovacoes(id);
        return { proposta, aprovacoes };
    }
    async getPropostaOrFail(id) {
        const proposta = await this.propostaRepository.getById(id);
        if (!proposta) {
            throw new AppError_1.default("Proposta de migracao nao encontrada", status.NOT_FOUND);
        }
        return proposta;
    }
    async getOutput(id) {
        const proposta = await this.getPropostaOrFail(id);
        const aprovacoes = await this.propostaRepository.listarAprovacoes(id);
        return { proposta, aprovacoes };
    }
    async getChecklistActor(usuarioId) {
        if (!Number.isFinite(Number(usuarioId)) || Number(usuarioId) <= 0) {
            return {
                id: null,
                nome: null
            };
        }
        const usuario = await this.usuarioRepository.getById(Number(usuarioId));
        return {
            id: usuario?.props.id ? Number(usuario.props.id) : Number(usuarioId),
            nome: usuario?.props.nome ? String(usuario.props.nome) : null
        };
    }
    async resolveChecklistForPersist(previousValue, nextValue, usuarioId) {
        const previous = normalizeChecklist(previousValue);
        if (nextValue === undefined) {
            return previous;
        }
        const source = nextValue && typeof nextValue === "object" ? nextValue : {};
        const actor = await this.getChecklistActor(usuarioId ?? null);
        const now = new Date().toISOString();
        return CHECKLIST_KEYS.reduce((acc, key) => {
            if (!(key in source)) {
                acc[key] = previous[key];
                return acc;
            }
            const incoming = normalizeChecklist({ [key]: source[key] })[key];
            const changed = previous[key].conferido !== incoming.conferido ||
                (previous[key].observacao || "") !== (incoming.observacao || "");
            acc[key] = changed
                ? {
                    ...incoming,
                    atualizadoEm: now,
                    atualizadoPorUsuarioId: actor.id,
                    atualizadoPorNome: actor.nome
                }
                : {
                    ...previous[key],
                    conferido: incoming.conferido,
                    observacao: incoming.observacao
                };
            return acc;
        }, {});
    }
    async criar(input, usuarioId) {
        const simulacao = await this.simulacaoRepository.getById(Number(input.simulacaoId));
        if (!simulacao) {
            throw new AppError_1.default("Simulacao nao encontrada", status.NOT_FOUND);
        }
        const propostaExistente = await this.propostaRepository.getBySimulacaoId(Number(input.simulacaoId));
        if (propostaExistente) {
            throw new AppError_1.default("Ja existe proposta para esta simulacao", status.CONFLICT);
        }
        const numeroProposta = String(input.numeroProposta?.trim() || gerarNumeroProposta(Number(input.simulacaoId)));
        const proposta = await this.propostaRepository.insert(new proposta_migracao_entity_1.default({
            simulacao_id: Number(input.simulacaoId),
            numero_proposta: numeroProposta,
            status: "PENDENTE_VALIDACAO",
            documento_url: input.documentoUrl?.trim() || null,
            usuario_responsavel_validacao_id: usuarioId ?? null,
            observacao_validacao: input.observacaoAprovacao?.trim() || null
        }));
        await this.propostaRepository.insertAprovacao(new proposta_migracao_aprovacao_entity_1.default({
            proposta_migracao_id: Number(proposta.props.id),
            nivel: 1,
            status: "PENDENTE",
            usuario_responsavel_id: usuarioId ?? null,
            usuario_acao_id: null,
            observacao: input.observacaoAprovacao?.trim() || "Proposta criada e aguardando fila de validacao.",
            acao_em: null
        }));
        await this.simulacaoRepository.atualizarStatus(Number(simulacao.props.id), "EM_APROVACAO", usuarioId ?? null);
        return this.getOutput(Number(proposta.props.id));
    }
    async salvarValidacao(id, input, usuarioId) {
        const proposta = await this.getPropostaOrFail(id);
        const statusAtual = String(proposta.props.status || "").toUpperCase();
        if (!["PENDENTE_VALIDACAO", "EM_VALIDACAO", "AJUSTE_SOLICITADO", "EM_APROVACAO"].includes(statusAtual)) {
            throw new AppError_1.default("A proposta nao permite atualizar a conferencia neste status", status.BAD_REQUEST);
        }
        const atualizada = await this.propostaRepository.updateStatus(id, proposta.props.status || statusAtual, {
            usuarioResponsavelValidacaoId: input.usuarioResponsavelValidacaoId ?? proposta.props.usuario_responsavel_validacao_id ?? usuarioId ?? null,
            observacaoValidacao: input.observacao?.trim() || proposta.props.observacao_validacao || null,
            checklistValidacao: await this.resolveChecklistForPersist(proposta.props.checklist_validacao ?? null, input.checklistValidacao, usuarioId)
        });
        return this.getOutput(Number(atualizada.props.id));
    }
    async iniciarValidacao(id, input, usuarioId) {
        const proposta = await this.getPropostaOrFail(id);
        const statusAtual = String(proposta.props.status || "").toUpperCase();
        if (!["PENDENTE_VALIDACAO", "AJUSTE_SOLICITADO", "EM_APROVACAO"].includes(statusAtual)) {
            throw new AppError_1.default("A proposta nao pode entrar em validacao neste status", status.BAD_REQUEST);
        }
        const atualizada = await this.propostaRepository.updateStatus(id, "EM_VALIDACAO", {
            usuarioResponsavelValidacaoId: input.usuarioResponsavelValidacaoId ?? usuarioId ?? null,
            observacaoValidacao: input.observacao?.trim() || "Proposta assumida pela fila de validacao.",
            iniciarValidacao: true,
            limparPendencia: true,
            checklistValidacao: await this.resolveChecklistForPersist(proposta.props.checklist_validacao ?? null, input.checklistValidacao, usuarioId)
        });
        await this.propostaRepository.updateAprovacao(id, 1, "EM_ANALISE", usuarioId ?? null, input.observacao?.trim() || "Validacao iniciada.");
        return this.getOutput(Number(atualizada.props.id));
    }
    async registrarPendencia(id, input, usuarioId) {
        const proposta = await this.getPropostaOrFail(id);
        const statusAtual = String(proposta.props.status || "").toUpperCase();
        if (!["EM_VALIDACAO", "PENDENTE_VALIDACAO", "AJUSTE_SOLICITADO"].includes(statusAtual)) {
            throw new AppError_1.default("A proposta nao pode receber pendencia neste status", status.BAD_REQUEST);
        }
        const motivo = String(input.motivoPendencia || input.observacao || "").trim();
        if (!motivo) {
            throw new AppError_1.default("Informe o motivo da pendencia", status.BAD_REQUEST);
        }
        const atualizada = await this.propostaRepository.updateStatus(id, "AJUSTE_SOLICITADO", {
            usuarioResponsavelValidacaoId: input.usuarioResponsavelValidacaoId ?? proposta.props.usuario_responsavel_validacao_id ?? usuarioId ?? null,
            motivoPendencia: motivo,
            observacaoValidacao: motivo,
            iniciarValidacao: statusAtual !== "EM_VALIDACAO",
            checklistValidacao: await this.resolveChecklistForPersist(proposta.props.checklist_validacao ?? null, input.checklistValidacao, usuarioId)
        });
        await this.propostaRepository.updateAprovacao(id, 1, "PENDENTE_AJUSTE", usuarioId ?? null, motivo);
        return this.getOutput(Number(atualizada.props.id));
    }
    async aprovar(id, input, usuarioId) {
        const proposta = await this.getPropostaOrFail(id);
        const statusAtual = String(proposta.props.status || "").toUpperCase();
        if (!["EM_VALIDACAO", "PENDENTE_VALIDACAO", "AJUSTE_SOLICITADO", "EM_APROVACAO"].includes(statusAtual)) {
            throw new AppError_1.default("A proposta nao pode ser aprovada neste status", status.BAD_REQUEST);
        }
        const checklistValidacao = await this.resolveChecklistForPersist(proposta.props.checklist_validacao ?? null, input.checklistValidacao, usuarioId);
        const pendenciasChecklist = getChecklistPendencias(checklistValidacao);
        if (pendenciasChecklist.length) {
            throw new AppError_1.default("Conclua o checklist de validacao antes de aprovar a proposta", status.BAD_REQUEST);
        }
        await this.propostaRepository.updateAprovacao(id, 1, "APROVADA", usuarioId ?? null, input.observacao?.trim() || null);
        const atualizada = await this.propostaRepository.updateStatus(id, "APROVADA", {
            aprovadoPorUsuarioId: usuarioId ?? null,
            usuarioResponsavelValidacaoId: proposta.props.usuario_responsavel_validacao_id ?? usuarioId ?? null,
            observacaoValidacao: input.observacao?.trim() || null,
            concluirValidacao: true,
            limparPendencia: true,
            checklistValidacao
        });
        await this.simulacaoRepository.atualizarStatus(Number(atualizada.props.simulacao_id), "EM_APROVACAO", usuarioId ?? null);
        return this.getOutput(Number(atualizada.props.id));
    }
    async reprovar(id, input, usuarioId) {
        const proposta = await this.getPropostaOrFail(id);
        const statusAtual = String(proposta.props.status || "").toUpperCase();
        if (!["EM_VALIDACAO", "PENDENTE_VALIDACAO", "AJUSTE_SOLICITADO", "EM_APROVACAO"].includes(statusAtual)) {
            throw new AppError_1.default("A proposta nao pode ser reprovada neste status", status.BAD_REQUEST);
        }
        const observacao = input.observacao?.trim() || "Proposta reprovada na validacao.";
        await this.propostaRepository.updateAprovacao(id, 1, "REPROVADA", usuarioId ?? null, observacao);
        const atualizada = await this.propostaRepository.updateStatus(id, "REPROVADA", {
            aprovadoPorUsuarioId: usuarioId ?? null,
            usuarioResponsavelValidacaoId: proposta.props.usuario_responsavel_validacao_id ?? usuarioId ?? null,
            observacaoValidacao: observacao,
            concluirValidacao: true,
            checklistValidacao: await this.resolveChecklistForPersist(proposta.props.checklist_validacao ?? null, input.checklistValidacao, usuarioId)
        });
        return this.getOutput(Number(atualizada.props.id));
    }
    async excluir(id) {
        const proposta = await this.getPropostaOrFail(id);
        await this.propostaRepository.excluir(id);
        await this.simulacaoRepository.atualizarStatus(Number(proposta.props.simulacao_id), "RASCUNHO", null);
    }
    async enviarParaS4E(id, _input, usuarioId) {
        const proposta = await this.getPropostaOrFail(id);
        if (String(proposta.props.status || "").toUpperCase() !== "APROVADA") {
            throw new AppError_1.default("A proposta precisa estar aprovada antes do envio para a S4E", status.BAD_REQUEST);
        }
        if (proposta.props.data_envio) {
            throw new AppError_1.default("A proposta ja foi enviada para a S4E", status.CONFLICT);
        }
        const simulacao = await this.simulacaoRepository.getById(Number(proposta.props.simulacao_id));
        if (!simulacao) {
            throw new AppError_1.default("Simulacao vinculada nao encontrada", status.NOT_FOUND);
        }
        const cliente = await this.clienteRepository.getById(Number(simulacao.props.cliente_id));
        if (!cliente) {
            throw new AppError_1.default("Cliente vinculado nao encontrado", status.NOT_FOUND);
        }
        const [dependentes, enderecoPrincipal, contatos, planoSugerido, associadoCache] = await Promise.all([
            this.dependenteRepository.listarPorClienteId(Number(cliente.props.id)),
            this.clienteCarteiraRepository.getEnderecoPrincipal(Number(cliente.props.id)),
            this.clienteCarteiraRepository.listarContatos(Number(cliente.props.id)),
            this.planoRepository.getById(Number(simulacao.props.plano_sugerido_id)),
            this.associadoCacheRepository.getByClienteId(Number(cliente.props.id))
        ]);
        if (!planoSugerido) {
            throw new AppError_1.default("Plano sugerido da proposta nao encontrado", status.NOT_FOUND);
        }
        const payloadAssociado = (associadoCache?.payload || {});
        const enderecoPayload = {
            cep: onlyDigits(enderecoPrincipal?.cep || payloadAssociado.Cep),
            logradouro: enderecoPrincipal?.logradouro || [payloadAssociado.TipoLogradouroNome, payloadAssociado.Logradouro].filter(Boolean).join(" "),
            numero: enderecoPrincipal?.numero || String(payloadAssociado.Numero || ""),
            complemento: enderecoPrincipal?.complemento || payloadAssociado.Complemento || "",
            bairro: enderecoPrincipal?.bairro || payloadAssociado.BairroNome || "",
            municipio: enderecoPrincipal?.municipio || payloadAssociado.MunicipioNome || "",
            uf: enderecoPrincipal?.uf || String(payloadAssociado.UfNome || "").slice(0, 2).toUpperCase() || ""
        };
        const contatosPayload = contatos.length
            ? contatos
            : Array.isArray(payloadAssociado.Contato)
                ? payloadAssociado.Contato.map((item) => ({
                    tipo_contato_id: 0,
                    tipo_codigo: String(item.Tipo || "").toUpperCase(),
                    valor: String(item.descricao || ""),
                    principal: Number(item.situacao || 0) === 1
                }))
                : [];
        if (!cliente.props.nome || !cliente.props.cpf || !cliente.props.data_nascimento || !cliente.props.rg) {
            throw new AppError_1.default("Cliente sem dados minimos para envio S4E (nome, CPF, data de nascimento e RG)", status.BAD_REQUEST);
        }
        if (!enderecoPayload.logradouro || !enderecoPayload.municipio || !enderecoPayload.uf) {
            throw new AppError_1.default("Cliente sem endereco principal suficiente para envio S4E", status.BAD_REQUEST);
        }
        const payloadEnvio = {
            dados: {
                parcelaRetidaComissao: String(process.env.S4E_PARCELA_RETIDA_COMISSAO || "0"),
                incluirMensalidades: String(process.env.S4E_INCLUIR_MENSALIDADES || "1"),
                parceiro: {
                    codigo: ensurePositive("S4E_PARCEIRO_CODIGO/CodigoFuncionarioCadastro", getEnvNumber("S4E_PARCEIRO_CODIGO", Number(payloadAssociado.CodigoFuncionarioCadastro || 0))),
                    tipoCobranca: getEnvNumber("S4E_TIPO_COBRANCA", 0),
                    adesionista: getEnvNumber("S4E_ADESIONISTA", 0)
                },
                responsavelFinanceiro: {
                    codigoContrato: ensurePositive("S4E_CODIGO_CONTRATO/CodigoEmpresa", getEnvNumber("S4E_CODIGO_CONTRATO", Number(payloadAssociado.CodigoEmpresa || 0))),
                    nome: cliente.props.nome,
                    dataNascimento: formatDate(cliente.props.data_nascimento),
                    cpf: onlyDigits(cliente.props.cpf),
                    identidadeNumero: String(cliente.props.rg),
                    identidadeOrgaoExpeditor: String(payloadAssociado.OrgaoExpedidor || process.env.S4E_RG_ORGAO_PADRAO || "SSP"),
                    sexo: mapSexoToS4E(payloadAssociado.Sexo),
                    enderecoBoleto: String(process.env.S4E_ENDERECO_BOLETO || "RESIDENCIAL"),
                    matricula: Number(onlyDigits(cliente.props.matricula) || 0),
                    dataApresentacao: formatDate(cliente.props.data_adesao ?? cliente.props.created_at ?? null),
                    diaVencimento: String(process.env.S4E_DIA_VENCIMENTO || "10"),
                    tipoPagamento: getEnvNumber("S4E_TIPO_PAGAMENTO_PADRAO", Number(cliente.props.forma_pagamento_id ?? 1)),
                    origemVenda: getEnvNumber("S4E_ORIGEM_VENDA_PADRAO", 1),
                    departamento: getEnvNumber("S4E_DEPARTAMENTO_PADRAO", 1),
                    observacaoAssociado: `Migracao de carteira ${proposta.props.numero_proposta || id}`,
                    codSistemaExterno: cliente.props.codigo_externo ?? proposta.props.numero_proposta ?? String(id),
                    dataAssinaturaContrato: formatDate(new Date()),
                    numeroProposta: Number(String(proposta.props.numero_proposta || proposta.props.id).replace(/\D/g, "") || proposta.props.id),
                    endereco: {
                        cep: enderecoPayload.cep,
                        tipoLogradouro: getEnvNumber("S4E_TIPO_LOGRADOURO_PADRAO", 1),
                        logradouro: enderecoPayload.logradouro,
                        numero: Number(onlyDigits(enderecoPayload.numero) || 0),
                        complemento: enderecoPayload.complemento ?? "",
                        bairro: enderecoPayload.bairro ?? "",
                        municipio: enderecoPayload.municipio ?? "",
                        uf: enderecoPayload.uf ?? "",
                        descricaoUf: enderecoPayload.uf ?? ""
                    },
                    contatoResponsavelFinanceiro: contatosPayload
                        .map((item) => {
                        const tipo = resolveContatoTipo(item.tipo_codigo);
                        if (!tipo)
                            return null;
                        return {
                            tipo,
                            dado: item.valor
                        };
                    })
                        .filter(Boolean)
                },
                dependente: dependentes
                    .filter((item) => item.props.ativo !== false)
                    .map((item) => ({
                    tipo: 1,
                    nome: item.props.nome,
                    dataNascimento: formatDate(item.props.data_nascimento),
                    cpf: onlyDigits(item.props.cpf),
                    sexo: mapSexoToS4E(item.props.sexo),
                    plano: Number(String(planoSugerido.props.codigo_externo || planoSugerido.props.id).replace(/\D/g, "") || planoSugerido.props.id),
                    planoValor: Number(item.props.valor_plano ?? planoSugerido.props.valor_dependente ?? 0).toFixed(2),
                    numeroCarteira: item.props.numero_carteira ?? "",
                    numeroProposta: Number(String(proposta.props.numero_proposta || proposta.props.id).replace(/\D/g, "") || proposta.props.id),
                    idExterno: item.props.codigo_externo ?? String(item.props.id || "")
                }))
            }
        };
        const response = await this.s4eClient.post("/SYS/Services/Vendedor.aspx/NovoUsuario", payloadEnvio);
        const responsePayload = response.data;
        const topLevelCode = Number(responsePayload?.codigo ?? 0);
        const nestedCode = Number(responsePayload?.dados?.codigo ?? 0);
        const errorCodes = [2, 3, 4, 403];
        if (errorCodes.includes(topLevelCode) || errorCodes.includes(nestedCode)) {
            throw new AppError_1.default(String(responsePayload?.mensagem || responsePayload?.erros || "Erro de processamento S4E"), status.BAD_REQUEST);
        }
        const atualizada = await this.propostaRepository.registrarEnvioS4E(id, {
            status: "ENVIADA",
            payloadEnvio,
            payloadRetorno: response.data
        });
        await this.simulacaoRepository.atualizarStatus(Number(simulacao.props.id), "EFETIVADA", usuarioId ?? null);
        return this.getOutput(Number(atualizada.props.id));
    }
}
exports.default = PropostaMigracaoService;
