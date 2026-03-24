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
const plano_entity_1 = __importDefault(require("../../domain/entity/plano.entity"));
const plano_mapper_1 = __importDefault(require("../mappers/plano.mapper"));
function normalizeName(value) {
    return String(value || "")
        .trim()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/\s+/g, " ")
        .toUpperCase();
}
function parseMoney(value) {
    const normalized = String(value ?? 0).replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
    const amount = Number(normalized);
    return Number.isFinite(amount) ? amount : 0;
}
function parseS4EDate(value) {
    const normalized = String(value || "").trim();
    if (!normalized) {
        return null;
    }
    const match = normalized.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (match) {
        const [, dd, mm, yyyy, hh = "00", mi = "00", ss = "00"] = match;
        const parsed = new Date(`${yyyy}-${mm}-${dd}T${hh}:${mi}:${ss}`);
        return Number.isNaN(parsed.getTime()) ? null : parsed;
    }
    const parsed = new Date(normalized);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
}
class PlanoService {
    constructor(planoRepository, s4eClient) {
        this.planoRepository = planoRepository;
        this.s4eClient = s4eClient;
    }
    validarEntity(entity) {
        if (!entity.props.nome || entity.props.nome.length < 3) {
            throw new AppError_1.default("Nome do plano e obrigatorio", status.BAD_REQUEST);
        }
        if (!["LEGADO", "NOVO"].includes(entity.props.modalidade)) {
            throw new AppError_1.default("Modalidade do plano invalida", status.BAD_REQUEST);
        }
    }
    async validarCodigoExternoUnico(codigoExterno, currentId) {
        if (!codigoExterno) {
            return;
        }
        const existente = await this.planoRepository.getByCodigoExterno(codigoExterno);
        if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
            throw new AppError_1.default("Codigo externo ja cadastrado para outro plano", status.CONFLICT);
        }
    }
    async validarS4EPlanoUnico(s4ePlanoId, currentId) {
        if (!s4ePlanoId) {
            return;
        }
        const existente = await this.planoRepository.getByS4EPlanoId(Number(s4ePlanoId));
        if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
            throw new AppError_1.default("Plano S4E ja vinculado a outro plano local", status.CONFLICT);
        }
    }
    ensureS4EClient() {
        if (!this.s4eClient) {
            throw new AppError_1.default("Cliente S4E nao configurado na aplicacao", status.BAD_REQUEST);
        }
        return this.s4eClient;
    }
    async carregarPlanosS4E(input) {
        if (!input.empresaId) {
            throw new AppError_1.default("Empresa S4E obrigatoria para importar planos", status.BAD_REQUEST);
        }
        const client = this.ensureS4EClient();
        const response = await client.getPlanos({ empresaId: Number(input.empresaId) });
        const payload = response.data;
        if (!payload || Number(payload.codigo) !== 1 || !Array.isArray(payload.dados)) {
            throw new AppError_1.default(payload?.mensagem || "Resposta invalida da S4E para planos", status.BAD_REQUEST);
        }
        return payload.dados;
    }
    async localizarPlanoLocal(raw, locais) {
        const byS4E = await this.planoRepository.getByS4EPlanoId(Number(raw.Id));
        if (byS4E) {
            return { plano: byS4E, acao: "ATUALIZAR", motivo: "Plano ja vinculado ao identificador oficial da S4E" };
        }
        const nomeNormalizado = normalizeName(raw.Nome);
        const byNome = locais.find((item) => normalizeName(item.props.nome) === nomeNormalizado);
        if (byNome) {
            return { plano: byNome, acao: "VINCULAR", motivo: "Plano local identificado por nome e sera complementado com dados oficiais da S4E" };
        }
        return { plano: null, acao: "CRIAR", motivo: "Plano inexistente localmente e sera criado com base oficial da S4E" };
    }
    montarEntityImportacao(raw, atual) {
        const modalidadeAtual = atual?.props.modalidade;
        const modalidade = modalidadeAtual && ["LEGADO", "NOVO"].includes(modalidadeAtual)
            ? modalidadeAtual
            : "LEGADO";
        return new plano_entity_1.default({
            id: atual?.props.id,
            codigo_externo: atual?.props.codigo_externo ?? `XLS:${normalizeName(raw.Nome).replace(/[^A-Z0-9]+/g, "_").replace(/^_+|_+$/g, "")}`,
            s4e_plano_id: Number(raw.Id),
            s4e_empresa_id: atual?.props.s4e_empresa_id ?? null,
            nome: String(raw.Nome || atual?.props.nome || "").trim(),
            modalidade,
            registro_ans: atual?.props.registro_ans ?? null,
            descricao: atual?.props.descricao ?? null,
            valor_titular: parseMoney(raw.ValorTitular || atual?.props.valor_titular || 0),
            valor_dependente: parseMoney(raw.ValorDependente || atual?.props.valor_dependente || 0),
            valor_agregado: parseMoney(raw.ValorAgregado || atual?.props.valor_agregado || 0),
            s4e_data_inicio: parseS4EDate(raw.DataInicio) ?? atual?.props.s4e_data_inicio ?? null,
            s4e_data_fim_comercializacao: parseS4EDate(raw.DataFimComercializacao) ?? atual?.props.s4e_data_fim_comercializacao ?? null,
            s4e_data_suspensao: parseS4EDate(raw.DataSuspencao) ?? atual?.props.s4e_data_suspensao ?? null,
            permite_cashback: atual?.props.permite_cashback ?? false,
            permite_indicacao: atual?.props.permite_indicacao ?? false,
            ativo: parseS4EDate(raw.DataSuspencao) ? false : (atual?.props.ativo ?? true)
        });
    }
    async listar(filters) {
        return this.planoRepository.listar(filters);
    }
    async buscarPorId(id) {
        const plano = await this.planoRepository.getById(id);
        if (!plano) {
            throw new AppError_1.default("Plano nao encontrado", status.NOT_FOUND);
        }
        return plano;
    }
    async criar(input) {
        const entity = plano_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCodigoExternoUnico(entity.props.codigo_externo);
        await this.validarS4EPlanoUnico(entity.props.s4e_plano_id);
        return this.planoRepository.insert(entity);
    }
    async atualizar(id, input) {
        const atual = await this.planoRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Plano nao encontrado", status.NOT_FOUND);
        }
        const entity = plano_mapper_1.default.toEntity(input);
        this.validarEntity(entity);
        await this.validarCodigoExternoUnico(entity.props.codigo_externo, id);
        await this.validarS4EPlanoUnico(entity.props.s4e_plano_id, id);
        return this.planoRepository.update(id, entity);
    }
    async inativar(id) {
        const atual = await this.planoRepository.getById(id);
        if (!atual) {
            throw new AppError_1.default("Plano nao encontrado", status.NOT_FOUND);
        }
        await this.planoRepository.inativar(id);
    }
    async previewImportacaoS4E(input) {
        const [remotos, locais] = await Promise.all([
            this.carregarPlanosS4E(input),
            this.planoRepository.listar({})
        ]);
        let criar = 0;
        let atualizar = 0;
        let vincular = 0;
        const itens = [];
        for (const raw of remotos) {
            const match = await this.localizarPlanoLocal(raw, locais);
            if (match.acao === "CRIAR")
                criar += 1;
            if (match.acao === "ATUALIZAR")
                atualizar += 1;
            if (match.acao === "VINCULAR")
                vincular += 1;
            itens.push({
                s4ePlanoId: Number(raw.Id),
                empresaId: Number(input.empresaId),
                nome: String(raw.Nome || "").trim(),
                dataInicio: parseS4EDate(raw.DataInicio)?.toISOString() ?? null,
                valorTitular: parseMoney(raw.ValorTitular),
                valorDependente: parseMoney(raw.ValorDependente),
                valorAgregado: parseMoney(raw.ValorAgregado),
                acao: match.acao,
                motivo: match.motivo,
                planoLocalId: match.plano ? Number(match.plano.props.id) : null,
                planoLocalNome: match.plano?.props.nome ?? null
            });
        }
        return {
            empresaId: Number(input.empresaId),
            registrosLidos: remotos.length,
            criar,
            atualizar,
            vincular,
            itens: itens.slice(0, 200)
        };
    }
    async importarS4E(input) {
        const [remotos, locais] = await Promise.all([
            this.carregarPlanosS4E(input),
            this.planoRepository.listar({})
        ]);
        const resultado = {
            empresaId: Number(input.empresaId),
            registrosLidos: remotos.length,
            planosCriados: 0,
            planosAtualizados: 0,
            planosVinculados: 0,
            erros: []
        };
        for (const raw of remotos) {
            try {
                const match = await this.localizarPlanoLocal(raw, locais);
                const entity = this.montarEntityImportacao({
                    ...raw,
                    Id: Number(raw.Id),
                    ValorTitular: parseMoney(raw.ValorTitular),
                    ValorDependente: parseMoney(raw.ValorDependente),
                    ValorAgregado: parseMoney(raw.ValorAgregado),
                    DataInicio: raw.DataInicio ?? null,
                    DataFimComercializacao: raw.DataFimComercializacao ?? null,
                    DataSuspencao: raw.DataSuspencao ?? null
                }, match.plano
                    ? new plano_entity_1.default({
                        ...match.plano.props,
                        s4e_empresa_id: Number(input.empresaId)
                    })
                    : new plano_entity_1.default({
                        nome: String(raw.Nome || "").trim(),
                        modalidade: "LEGADO",
                        s4e_empresa_id: Number(input.empresaId)
                    }));
                this.validarEntity(entity);
                await this.validarS4EPlanoUnico(entity.props.s4e_plano_id, match.plano?.props.id);
                if (match.plano?.props.id) {
                    await this.planoRepository.update(Number(match.plano.props.id), entity);
                    if (match.acao === "ATUALIZAR") {
                        resultado.planosAtualizados += 1;
                    }
                    else {
                        resultado.planosVinculados += 1;
                    }
                }
                else {
                    await this.validarCodigoExternoUnico(entity.props.codigo_externo);
                    await this.planoRepository.insert(entity);
                    resultado.planosCriados += 1;
                }
            }
            catch (error) {
                resultado.erros.push(`${raw.Id} - ${raw.Nome}: ${error instanceof Error ? error.message : "erro desconhecido"}`);
            }
        }
        return resultado;
    }
}
exports.default = PlanoService;
