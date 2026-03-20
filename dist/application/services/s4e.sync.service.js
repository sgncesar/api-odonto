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
const cliente_entity_1 = __importDefault(require("../../domain/entity/cliente.entity"));
const dependente_entity_1 = __importDefault(require("../../domain/entity/dependente.entity"));
function normalizeCpf(value) {
    const cleaned = String(value || "").replace(/\D/g, "");
    return cleaned || null;
}
function onlyDigits(value) {
    const cleaned = String(value || "").replace(/\D/g, "");
    return cleaned || null;
}
function normalizeText(value) {
    const normalized = String(value || "").trim();
    return normalized || null;
}
function toDate(value) {
    if (!value)
        return null;
    const normalized = String(value).trim();
    const brMatch = normalized.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (brMatch) {
        const [, dd, mm, yyyy] = brMatch;
        const date = new Date(`${yyyy}-${mm}-${dd}T00:00:00`);
        return Number.isNaN(date.getTime()) ? null : date;
    }
    const date = new Date(normalized);
    return Number.isNaN(date.getTime()) ? null : date;
}
class S4ESyncService {
    constructor(s4eClient, clienteRepository, dependenteRepository, associadoCacheRepository, dependenteCacheRepository, mensalidadeCacheRepository, execucaoRepository, importSupportRepository) {
        this.s4eClient = s4eClient;
        this.clienteRepository = clienteRepository;
        this.dependenteRepository = dependenteRepository;
        this.associadoCacheRepository = associadoCacheRepository;
        this.dependenteCacheRepository = dependenteCacheRepository;
        this.mensalidadeCacheRepository = mensalidadeCacheRepository;
        this.execucaoRepository = execucaoRepository;
        this.importSupportRepository = importSupportRepository;
    }
    inferFormaPagamentoCodigo(raw) {
        const source = String(raw.NomeFantasiaEmpresa || raw.RazaoSocialEmpresa || "").toUpperCase();
        if (source.includes("CARTAO"))
            return "CARTAO";
        if (source.includes("BOLETO"))
            return "BOLETO";
        if (source.includes("DEBITO"))
            return "DEBITO";
        if (source.includes("CONSIGN"))
            return "CONSIGNADO";
        if (source.includes("PIX"))
            return "PIX";
        return null;
    }
    buildClienteFromAssociado(raw, current) {
        const contatos = Array.isArray(raw.Contato) ? raw.Contato : [];
        const email = contatos.find((item) => String(item.Tipo || "").toUpperCase().includes("MAIL"));
        const celular = contatos.find((item) => String(item.Tipo || "").toUpperCase().includes("CEL"));
        const formaPagamentoCodigo = this.inferFormaPagamentoCodigo(raw);
        return new cliente_entity_1.default({
            id: current?.props.id,
            s4e_associado_id: Number(raw.Id || current?.props.s4e_associado_id || 0) || null,
            codigo_externo: String(raw.CodigoSistemaExterno || current?.props.codigo_externo || "").trim() || null,
            nome: String(raw.Nome || current?.props.nome || "").trim(),
            cpf: normalizeCpf(String(raw.CPF || current?.props.cpf || "")),
            rg: String(raw.Identidade || current?.props.rg || "").trim() || null,
            matricula: String(raw.Matricula || current?.props.matricula || "").trim() || null,
            numero_carteira: String(raw.Contrato || raw.NumCarteira || current?.props.numero_carteira || "").trim() || null,
            data_nascimento: toDate(raw.DataNascimento) ?? current?.props.data_nascimento ?? null,
            data_adesao: toDate(raw.DataApresentacao) ?? current?.props.data_adesao ?? null,
            email_principal: String(email?.descricao || current?.props.email_principal || "").trim() || null,
            telefone_principal: String(celular?.descricao || current?.props.telefone_principal || "").trim() || null,
            forma_pagamento_id: current?.props.forma_pagamento_id ?? null,
            mensalidade_atual: Number(current?.props.mensalidade_atual ?? 0),
            situacao: String(raw.NomeSituacao || current?.props.situacao || "ATIVO").trim().toUpperCase(),
            observacoes: current?.props.observacoes ?? null,
            ativo: current?.props.ativo ?? true
        });
    }
    buildDependenteFromAssociado(clienteId, raw, current) {
        const sexoRaw = String(raw.Sexo || current?.props.sexo || "").trim().toUpperCase();
        let sexo = current?.props.sexo ?? null;
        if (sexoRaw === "M" || sexoRaw === "MASCULINO")
            sexo = "MASCULINO";
        if (sexoRaw === "F" || sexoRaw === "FEMININO")
            sexo = "FEMININO";
        if (sexoRaw === "O" || sexoRaw === "OUTRO")
            sexo = "OUTRO";
        return new dependente_entity_1.default({
            id: current?.props.id,
            cliente_id: clienteId,
            s4e_dependente_id: Number(raw.Id || current?.props.s4e_dependente_id || 0) || null,
            codigo_externo: normalizeText(raw.CodigoSistemaExterno) || current?.props.codigo_externo || null,
            plano_id: current?.props.plano_id ?? null,
            nome: normalizeText(raw.Nome) || current?.props.nome || "Dependente S4E",
            cpf: normalizeCpf(String(raw.CPF || current?.props.cpf || "")),
            data_nascimento: toDate(raw.DataNascimento) ?? current?.props.data_nascimento ?? null,
            sexo,
            grau_parentesco: normalizeText(raw.GrauParentesco) || normalizeText(raw.Parentesco) || current?.props.grau_parentesco || null,
            numero_carteira: normalizeText(raw.Contrato) || normalizeText(raw.NumCarteira) || current?.props.numero_carteira || null,
            valor_plano: Number(raw.PlanoValor ?? raw.ValorPlano ?? current?.props.valor_plano ?? 0),
            situacao: normalizeText(raw.NomeSituacao)?.toUpperCase() || current?.props.situacao || "ATIVO",
            observacao: current?.props.observacao ?? null,
            ativo: current?.props.ativo ?? true
        });
    }
    extractDependentes(raw) {
        if (Array.isArray(raw.Dependente)) {
            return raw.Dependente;
        }
        if (raw.Dependente && typeof raw.Dependente === "object") {
            return [raw.Dependente];
        }
        return [];
    }
    async buscarAssociado(input, usuarioId) {
        const requestPayload = {
            dados: {
                incluirDependentes: input.incluirDependentes ?? 1,
                tipo: input.tipo ?? 0,
                id: input.id ?? null,
                nome: input.nome ?? null,
                cpf: normalizeCpf(input.cpf) ?? null,
                empresa: input.empresa ?? null,
                carteira: input.carteira ?? null
            },
            pageRequest: {
                Size: input.size ?? 10,
                Page: input.page ?? 1
            }
        };
        try {
            const response = await this.s4eClient.getBuscaAssociado({
                incluirDependentes: input.incluirDependentes ?? 1,
                tipo: input.tipo ?? 1,
                id: input.id ?? undefined,
                nome: input.nome ?? undefined,
                cpf: normalizeCpf(input.cpf) ?? undefined,
                empresa: input.empresa ?? undefined,
                carteira: input.carteira ?? undefined,
                size: input.size ?? 10,
                page: input.page ?? 1
            });
            const payload = response.data;
            const data = Array.isArray(payload?.dados?.Data) ? payload.dados.Data : [];
            const associadosPersistidos = [];
            for (const associado of data) {
                const cpf = normalizeCpf(associado?.CPF);
                const atual = cpf ? await this.clienteRepository.getByCpf(cpf) : null;
                const formaPagamentoCodigo = this.inferFormaPagamentoCodigo(associado);
                const formaPagamentoId = formaPagamentoCodigo
                    ? await this.importSupportRepository.getFormaPagamentoIdByCodigo(formaPagamentoCodigo)
                    : null;
                const empresaId = associado?.CodigoEmpresa
                    ? await this.importSupportRepository.upsertEmpresa({
                        codigoExterno: String(associado.CodigoEmpresa),
                        nomeFantasia: normalizeText(associado.NomeFantasiaEmpresa) || `EMPRESA ${associado.CodigoEmpresa}`,
                        razaoSocial: normalizeText(associado.RazaoSocialEmpresa)
                    })
                    : atual?.props.empresa_convenio_id ?? null;
                const vendedorId = associado?.CodigoFuncionarioCadastro
                    ? await this.importSupportRepository.upsertVendedor({
                        codigoExterno: String(associado.CodigoFuncionarioCadastro),
                        nome: normalizeText(associado.NomeFuncionarioCadastro) || `VENDEDOR ${associado.CodigoFuncionarioCadastro}`
                    })
                    : atual?.props.vendedor_id ?? null;
                const entity = this.buildClienteFromAssociado(associado, atual);
                entity.props.empresa_convenio_id = empresaId;
                entity.props.vendedor_id = vendedorId;
                entity.props.forma_pagamento_id = formaPagamentoId ?? atual?.props.forma_pagamento_id ?? null;
                let persisted;
                if (atual?.props.id) {
                    persisted = await this.clienteRepository.update(Number(atual.props.id), entity);
                }
                else {
                    persisted = await this.clienteRepository.insert(entity);
                }
                const associadoId = Number(associado?.Id || persisted.props.s4e_associado_id || 0);
                if (associadoId > 0) {
                    const clienteId = Number(persisted.props.id);
                    associadosPersistidos.push({
                        clienteId,
                        s4eAssociadoId: associadoId
                    });
                    const logradouro = [normalizeText(associado?.TipoLogradouroNome), normalizeText(associado?.Logradouro)]
                        .filter(Boolean)
                        .join(" ")
                        .trim();
                    if (logradouro) {
                        await this.importSupportRepository.replaceEnderecoPrincipal({
                            clienteId,
                            cep: onlyDigits(associado?.Cep),
                            logradouro,
                            numero: normalizeText(associado?.Numero),
                            complemento: normalizeText(associado?.Complemento),
                            bairro: normalizeText(associado?.BairroNome),
                            municipio: normalizeText(associado?.MunicipioNome),
                            uf: normalizeText(associado?.UfNome)?.slice(0, 2).toUpperCase() || null
                        });
                    }
                    const contatosImportados = (Array.isArray(associado?.Contato) ? associado.Contato : [])
                        .map((item) => {
                        const tipo = String(item.Tipo || "").trim().toUpperCase();
                        if (!tipo || !normalizeText(item.descricao)) {
                            return null;
                        }
                        let tipoCodigo = tipo;
                        if (tipo.includes("MAIL"))
                            tipoCodigo = "EMAIL";
                        else if (tipo.includes("WHATS"))
                            tipoCodigo = "WHATSAPP";
                        else if (tipo.includes("CEL"))
                            tipoCodigo = "CELULAR";
                        else if (tipo.includes("FIX"))
                            tipoCodigo = "FIXO";
                        return {
                            clienteId,
                            tipoCodigo,
                            valor: String(item.descricao).trim(),
                            principal: Number(item.situacao || 0) === 1
                        };
                    })
                        .filter(Boolean);
                    if (contatosImportados.length) {
                        await this.importSupportRepository.replaceContatos(clienteId, contatosImportados);
                    }
                    await this.associadoCacheRepository.upsert({
                        cliente_id: clienteId,
                        s4e_associado_id: associadoId,
                        cpf: persisted.props.cpf ?? null,
                        nome: persisted.props.nome,
                        payload: associado
                    });
                    const dependentesAssociado = this.extractDependentes(associado);
                    for (const dependenteRaw of dependentesAssociado) {
                        const s4eDependenteId = Number(dependenteRaw.Id || 0);
                        const dependenteCpf = normalizeCpf(String(dependenteRaw.CPF || ""));
                        const dependenteAtual = s4eDependenteId
                            ? await this.dependenteRepository.getByS4EDependenteId(s4eDependenteId)
                            : dependenteCpf
                                ? await this.dependenteRepository.getByCpf(dependenteCpf)
                                : null;
                        const dependenteEntity = this.buildDependenteFromAssociado(clienteId, dependenteRaw, dependenteAtual);
                        let dependentePersistido;
                        if (dependenteAtual?.props.id) {
                            dependentePersistido = await this.dependenteRepository.update(Number(dependenteAtual.props.id), dependenteEntity);
                        }
                        else {
                            dependentePersistido = await this.dependenteRepository.insert(dependenteEntity);
                        }
                        if (s4eDependenteId > 0) {
                            await this.dependenteCacheRepository.upsert({
                                dependente_id: Number(dependentePersistido.props.id),
                                cliente_id: clienteId,
                                s4e_dependente_id: s4eDependenteId,
                                cpf: dependentePersistido.props.cpf ?? null,
                                nome: dependentePersistido.props.nome,
                                payload: dependenteRaw
                            });
                        }
                    }
                }
            }
            await this.execucaoRepository.insert({
                tipo: "BUSCA_ASSOCIADO",
                chave_busca: normalizeCpf(input.cpf) ?? input.nome ?? input.carteira ?? null,
                status: "SUCESSO",
                request_payload: requestPayload,
                response_payload: response.data,
                http_status: response.httpStatus,
                usuario_id: usuarioId ?? null
            });
            return {
                total: data.length,
                associadosPersistidos,
                response: response.data
            };
        }
        catch (error) {
            await this.execucaoRepository.insert({
                tipo: "BUSCA_ASSOCIADO",
                chave_busca: normalizeCpf(input.cpf) ?? input.nome ?? input.carteira ?? null,
                status: "ERRO",
                request_payload: requestPayload,
                erro: error instanceof Error ? error.message : "Erro desconhecido",
                usuario_id: usuarioId ?? null
            });
            throw error;
        }
    }
    async sincronizarMensalidades(clienteId, usuarioId) {
        const cliente = await this.clienteRepository.getById(clienteId);
        if (!cliente) {
            throw new AppError_1.default("Cliente nao encontrado", status.NOT_FOUND);
        }
        const codigo = Number(cliente.props.s4e_associado_id || 0);
        if (!codigo) {
            throw new AppError_1.default("Cliente sem codigo S4E vinculado", status.BAD_REQUEST);
        }
        const requestPayload = {
            dados: {
                codigo
            }
        };
        try {
            const response = await this.s4eClient.post("/SYS/Services/Vendedor.aspx/Mensalidades", requestPayload);
            const payload = response.data;
            const data = Array.isArray(payload?.dados) ? payload.dados : [];
            await this.mensalidadeCacheRepository.replaceByCliente(clienteId, data.map((item) => ({
                cliente_id: clienteId,
                s4e_associado_id: codigo,
                competencia: toDate(item?.Competencia),
                vencimento: toDate(item?.DataVencimento || item?.Vencimento),
                valor: Number(item?.Valor ?? item?.ValorMensalidade ?? 0),
                status: String(item?.Situacao || item?.Status || "").trim() || null,
                linha_digitavel: String(item?.LinhaDigitavel || "").trim() || null,
                payload: item
            })));
            await this.execucaoRepository.insert({
                tipo: "MENSALIDADES",
                chave_busca: String(codigo),
                status: "SUCESSO",
                request_payload: requestPayload,
                response_payload: response.data,
                http_status: response.httpStatus,
                usuario_id: usuarioId ?? null
            });
            return {
                total: data.length,
                response: response.data
            };
        }
        catch (error) {
            await this.execucaoRepository.insert({
                tipo: "MENSALIDADES",
                chave_busca: String(codigo),
                status: "ERRO",
                request_payload: requestPayload,
                erro: error instanceof Error ? error.message : "Erro desconhecido",
                usuario_id: usuarioId ?? null
            });
            throw error;
        }
    }
}
exports.default = S4ESyncService;
