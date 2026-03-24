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
const fs_1 = require("fs");
const os_1 = __importDefault(require("os"));
const path_1 = __importDefault(require("path"));
const AppError_1 = __importDefault(require("../errors/AppError"));
const status = __importStar(require("../../constraints/http.status"));
function normalizeText(value) {
    return String(value || "").trim();
}
function normalizeKey(value) {
    return normalizeText(value)
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/\s+/g, " ")
        .toUpperCase();
}
function onlyDigits(value) {
    return String(value || "").replace(/\D/g, "");
}
function parseMoney(value) {
    const normalized = normalizeText(value).replace(/\./g, "").replace(",", ".");
    const amount = Number(normalized);
    return Number.isFinite(amount) ? amount : 0;
}
function parseDate(value) {
    const normalized = normalizeText(value);
    if (!normalized)
        return null;
    const brDate = normalized.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+\d{2}:\d{2})?$/);
    if (brDate) {
        const [, dd, mm, yyyy] = brDate;
        const date = new Date(`${yyyy}-${mm}-${dd}T00:00:00`);
        return Number.isNaN(date.getTime()) ? null : date;
    }
    if (/^\d+$/.test(normalized)) {
        const serial = Number(normalized);
        const utcDays = Math.floor(serial - 25569);
        return new Date(utcDays * 86400 * 1000);
    }
    const date = new Date(normalized);
    return Number.isNaN(date.getTime()) ? null : date;
}
class ClienteImportacaoProcedimentosService {
    constructor(clienteRepository, dependenteRepository, clienteCarteiraRepository) {
        this.clienteRepository = clienteRepository;
        this.dependenteRepository = dependenteRepository;
        this.clienteCarteiraRepository = clienteCarteiraRepository;
    }
    extractRegistros(rows, limiteRegistros) {
        const headerRow = rows[0] || [];
        const dataRows = rows.slice(1, 1 + limiteRegistros);
        const indexOf = (label) => headerRow.findIndex((item) => normalizeKey(item) === normalizeKey(label));
        return dataRows.map((row) => ({
            gto: normalizeText(row[indexOf("GTO")]),
            dataGTO: normalizeText(row[indexOf("dataGTO")]),
            situacaoProcedimentoS4E: normalizeText(row[indexOf("situacaoProcedimentoS4E")]),
            codigoProcedimento: normalizeText(row[indexOf("codigoProcedimento")]),
            nomeProcedimento: normalizeText(row[indexOf("nomeProcedimento")]),
            nomeEspecialidade: normalizeText(row[indexOf("nomeEspecialidade")]),
            valorProcedimento: normalizeText(row[indexOf("valorProcedimento")]),
            valorProcedimentoPago: normalizeText(row[indexOf("valorProcedimentoPago")]),
            valorParticular: normalizeText(row[indexOf("valorParticular")]),
            dataRealizacao: normalizeText(row[indexOf("dataRealizacao")]),
            codigoResponsavelFinanceiro: normalizeText(row[indexOf("codigoResponsavelFinanceiro")]),
            codigoUsuario: normalizeText(row[indexOf("codigoUsuario")]),
            nomeUsuario: normalizeText(row[indexOf("nomeUsuario")]),
            dataNascimentoUsuario: normalizeText(row[indexOf("dataNascimentoUsuario")]),
            planoUsuario: normalizeText(row[indexOf("planoUsuario")]),
            codigoEmpresa: normalizeText(row[indexOf("codigoEmpresa")]),
            razaoSocial: normalizeText(row[indexOf("razaoSocial")])
        })).filter((item) => item.gto && item.nomeUsuario && item.dataRealizacao);
    }
    async carregarRegistros(input) {
        if (!input.nomeArquivo || !input.arquivoBase64) {
            throw new AppError_1.default("Arquivo CSV obrigatorio", status.BAD_REQUEST);
        }
        const limiteRegistros = Math.max(1, Math.min(Number(input.limiteRegistros || 100), 10000));
        const tempDir = await fs_1.promises.mkdtemp(path_1.default.join(os_1.default.tmpdir(), "odonto-proced-"));
        const originalPath = path_1.default.join(tempDir, input.nomeArquivo);
        const fileBuffer = Buffer.from(input.arquivoBase64.includes(",") ? input.arquivoBase64.split(",").pop() || "" : input.arquivoBase64, "base64");
        try {
            await fs_1.promises.writeFile(originalPath, fileBuffer);
            const raw = await fs_1.promises.readFile(originalPath, "latin1");
            const rows = raw.split(/\r?\n/).filter(Boolean).map((line) => line.split(";"));
            const registros = this.extractRegistros(rows, limiteRegistros);
            return { registros, limiteRegistros };
        }
        finally {
            await fs_1.promises.rm(tempDir, { recursive: true, force: true }).catch(() => undefined);
        }
    }
    async localizarCliente(item) {
        const codigoFamilia = onlyDigits(item.codigoResponsavelFinanceiro);
        const codigoUsuario = onlyDigits(item.codigoUsuario);
        const dataNascimento = parseDate(item.dataNascimentoUsuario);
        if (codigoFamilia) {
            const clienteFamilia = await this.clienteRepository.getByNumeroCarteira(codigoFamilia);
            if (clienteFamilia) {
                const sameTitularName = normalizeKey(clienteFamilia.props.nome) === normalizeKey(item.nomeUsuario);
                const sameTitularBirth = !dataNascimento || !clienteFamilia.props.data_nascimento
                    ? true
                    : clienteFamilia.props.data_nascimento.toISOString().slice(0, 10) === dataNascimento.toISOString().slice(0, 10);
                if (sameTitularName && sameTitularBirth) {
                    return { cliente: clienteFamilia, dependenteId: null };
                }
                const dependentesFamilia = await this.dependenteRepository.listarPorClienteId(Number(clienteFamilia.props.id));
                const dependenteFamilia = dependentesFamilia.find((dep) => {
                    const sameName = normalizeKey(dep.props.nome) === normalizeKey(item.nomeUsuario);
                    const sameBirth = !dataNascimento || !dep.props.data_nascimento
                        ? true
                        : dep.props.data_nascimento.toISOString().slice(0, 10) === dataNascimento.toISOString().slice(0, 10);
                    return sameName && sameBirth;
                });
                if (dependenteFamilia) {
                    return { cliente: clienteFamilia, dependenteId: Number(dependenteFamilia.props.id) };
                }
                return { cliente: clienteFamilia, dependenteId: null };
            }
        }
        if (codigoUsuario) {
            const byCarteira = await this.clienteRepository.getByNumeroCarteira(codigoUsuario);
            if (byCarteira) {
                return { cliente: byCarteira, dependenteId: null };
            }
        }
        const cliente = await this.clienteRepository.buscarPorNomeENascimento(item.nomeUsuario, dataNascimento);
        if (cliente) {
            return { cliente, dependenteId: null };
        }
        const clientesAtivos = await this.clienteRepository.listar({ q: item.nomeUsuario, ativo: true });
        for (const candidato of clientesAtivos) {
            const dependentes = await this.dependenteRepository.listarPorClienteId(Number(candidato.props.id));
            const dependente = dependentes.find((dep) => {
                const sameName = normalizeKey(dep.props.nome) === normalizeKey(item.nomeUsuario);
                const sameBirth = !dataNascimento || !dep.props.data_nascimento
                    ? true
                    : dep.props.data_nascimento.toISOString().slice(0, 10) === dataNascimento.toISOString().slice(0, 10);
                return sameName && sameBirth;
            });
            if (dependente) {
                return { cliente: candidato, dependenteId: Number(dependente.props.id) };
            }
        }
        return null;
    }
    buildReferencia(item) {
        return [item.gto, onlyDigits(item.codigoResponsavelFinanceiro || item.codigoUsuario), onlyDigits(item.codigoUsuario), item.codigoProcedimento, normalizeText(item.dataRealizacao)].join(":");
    }
    async preview(input) {
        const { registros, limiteRegistros } = await this.carregarRegistros(input);
        const dedupe = new Set();
        const itens = [];
        let importar = 0;
        let ignorar = 0;
        for (const item of registros) {
            const referencia = this.buildReferencia(item);
            if (dedupe.has(referencia)) {
                ignorar += 1;
                itens.push({
                    gto: item.gto,
                    codigoUsuario: item.codigoUsuario,
                    usuario: item.nomeUsuario,
                    dataRealizacao: item.dataRealizacao,
                    procedimento: item.nomeProcedimento,
                    valorPago: parseMoney(item.valorProcedimentoPago || item.valorProcedimento),
                    acao: "IGNORAR",
                    motivo: "Duplicado dentro do arquivo"
                });
                continue;
            }
            dedupe.add(referencia);
            const match = await this.localizarCliente(item);
            if (!match) {
                ignorar += 1;
                itens.push({
                    gto: item.gto,
                    codigoUsuario: item.codigoUsuario,
                    usuario: item.nomeUsuario,
                    dataRealizacao: item.dataRealizacao,
                    procedimento: item.nomeProcedimento,
                    valorPago: parseMoney(item.valorProcedimentoPago || item.valorProcedimento),
                    acao: "IGNORAR",
                    motivo: "Cliente ainda nao localizado. Importe antes a base XLS da carteira"
                });
                continue;
            }
            const exists = await this.clienteCarteiraRepository.hasTratamentoByReferenciaExterna(Number(match.cliente.props.id), referencia);
            if (exists) {
                ignorar += 1;
                itens.push({
                    gto: item.gto,
                    codigoUsuario: item.codigoUsuario,
                    usuario: item.nomeUsuario,
                    dataRealizacao: item.dataRealizacao,
                    procedimento: item.nomeProcedimento,
                    valorPago: parseMoney(item.valorProcedimentoPago || item.valorProcedimento),
                    acao: "IGNORAR",
                    motivo: "Procedimento ja importado anteriormente"
                });
                continue;
            }
            importar += 1;
            itens.push({
                gto: item.gto,
                codigoUsuario: item.codigoUsuario,
                usuario: item.nomeUsuario,
                dataRealizacao: item.dataRealizacao,
                procedimento: item.nomeProcedimento,
                valorPago: parseMoney(item.valorProcedimentoPago || item.valorProcedimento),
                acao: "IMPORTAR",
                motivo: match.dependenteId ? "Vinculado ao dependente da familia" : "Vinculado ao cliente titular"
            });
        }
        return {
            nomeArquivo: input.nomeArquivo,
            registrosLidos: registros.length,
            linhasConsideradas: limiteRegistros,
            importar,
            ignorar,
            itens: itens.slice(0, 300)
        };
    }
    async importar(input) {
        const { registros } = await this.carregarRegistros(input);
        const resultado = {
            nomeArquivo: input.nomeArquivo,
            registrosLidos: registros.length,
            registrosProcessados: 0,
            tratamentosImportados: 0,
            duplicadosIgnorados: 0,
            semClienteIgnorados: 0,
            erros: []
        };
        const dedupe = new Set();
        for (const item of registros) {
            const referencia = this.buildReferencia(item);
            if (dedupe.has(referencia)) {
                resultado.duplicadosIgnorados += 1;
                continue;
            }
            dedupe.add(referencia);
            try {
                const match = await this.localizarCliente(item);
                if (!match) {
                    resultado.semClienteIgnorados += 1;
                    continue;
                }
                const exists = await this.clienteCarteiraRepository.hasTratamentoByReferenciaExterna(Number(match.cliente.props.id), referencia);
                if (exists) {
                    resultado.duplicadosIgnorados += 1;
                    continue;
                }
                const dataAtendimento = parseDate(item.dataRealizacao);
                if (!dataAtendimento) {
                    resultado.erros.push(`${item.gto}: data de realizacao invalida`);
                    continue;
                }
                const valorTabela = parseMoney(item.valorProcedimento || item.valorProcedimentoPago);
                const valorCoberto = parseMoney(item.valorProcedimentoPago || item.valorProcedimento);
                const valorCoparticipacao = parseMoney(item.valorParticular);
                await this.clienteCarteiraRepository.insertTratamento({
                    cliente_id: Number(match.cliente.props.id),
                    dependente_id: match.dependenteId,
                    data_atendimento: dataAtendimento,
                    descricao: item.nomeProcedimento || 'Procedimento importado',
                    categoria: item.nomeEspecialidade || null,
                    valor_tabela: valorTabela,
                    valor_coberto: valorCoberto,
                    valor_coparticipacao: valorCoparticipacao,
                    origem: 'IMPORTACAO',
                    referencia_externa: referencia,
                    payload: {
                        gto: item.gto,
                        codigoResponsavelFinanceiro: item.codigoResponsavelFinanceiro,
                        codigoUsuario: item.codigoUsuario,
                        nomeUsuario: item.nomeUsuario,
                        codigoProcedimento: item.codigoProcedimento,
                        situacaoProcedimentoS4E: item.situacaoProcedimentoS4E,
                        planoUsuario: item.planoUsuario,
                        codigoEmpresa: item.codigoEmpresa,
                        razaoSocial: item.razaoSocial,
                        dataGTO: item.dataGTO
                    }
                });
                resultado.tratamentosImportados += 1;
                resultado.registrosProcessados += 1;
            }
            catch (error) {
                resultado.erros.push(`${item.gto}: ${error instanceof Error ? error.message : 'erro desconhecido'}`);
            }
        }
        return resultado;
    }
}
exports.default = ClienteImportacaoProcedimentosService;
