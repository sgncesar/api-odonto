import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import PropostaMigracaoAprovacaoEntity from "../../domain/entity/proposta.migracao.aprovacao.entity";
import PropostaMigracaoEntity from "../../domain/entity/proposta.migracao.entity";
import ClienteCarteiraRepository from "../../domain/repository/cliente.carteira.repository";
import ClienteRepository from "../../domain/repository/cliente.repository";
import DependenteRepository from "../../domain/repository/dependente.repository";
import PlanoRepository from "../../domain/repository/plano.repository";
import PropostaMigracaoRepository from "../../domain/repository/proposta.migracao.repository";
import S4EAssociadoCacheRepository from "../../domain/repository/s4e.associado.cache.repository";
import SimulacaoMigracaoRepository from "../../domain/repository/simulacao.migracao.repository";
import {
  AcaoPropostaMigracaoInput,
  CriarPropostaMigracaoInput,
  EnviarPropostaMigracaoS4EInput
} from "../dtos/proposta.migracao.dto";
import S4EClient from "../../infrastructure/integrations/s4e/s4e.client";

function gerarNumeroProposta(simulacaoId: number): string {
  return `PMG-${simulacaoId}-${Date.now()}`;
}

function formatDate(value?: Date | null): string | null {
  return value ? new Date(value).toISOString().slice(0, 10) : null;
}

function onlyDigits(value?: string | null): string {
  return String(value || "").replace(/\D/g, "");
}

function getRequiredEnv(name: string): string {
  const value = String(process.env[name] || "").trim();
  if (!value) {
    throw new AppError(`Parametro ${name} nao configurado para envio S4E`, status.BAD_REQUEST);
  }
  return value;
}

function getRequiredEnvNumber(name: string): number {
  const value = Number(getRequiredEnv(name));
  if (!Number.isFinite(value)) {
    throw new AppError(`Parametro ${name} invalido para envio S4E`, status.BAD_REQUEST);
  }
  return value;
}

function getEnvNumber(name: string, fallback: number): number {
  const raw = String(process.env[name] || "").trim();
  if (!raw) {
    return fallback;
  }
  const value = Number(raw);
  return Number.isFinite(value) ? value : fallback;
}

function ensurePositive(name: string, value: number): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new AppError(`Parametro ${name} nao encontrado para envio S4E`, status.BAD_REQUEST);
  }
  return value;
}

function mapSexoToS4E(value?: string | null): number {
  const normalized = String(value || "").trim().toUpperCase();
  if (normalized === "FEMININO" || normalized === "F") return 2;
  if (normalized === "OUTRO") return 3;
  return 1;
}

function resolveContatoTipo(tipoCodigo: string): number | null {
  const normalized = tipoCodigo.toUpperCase();
  if (normalized === "EMAIL") {
    return getEnvNumber("S4E_TIPO_CONTATO_EMAIL", 4);
  }
  if (normalized === "CELULAR" || normalized === "WHATSAPP") {
    return getEnvNumber("S4E_TIPO_CONTATO_CELULAR", 2);
  }
  if (normalized === "FIXO" || normalized === "TRABALHO") {
    return getEnvNumber("S4E_TIPO_CONTATO_FIXO", 1);
  }
  return null;
}

export default class PropostaMigracaoService {
  constructor(
    private readonly propostaRepository: PropostaMigracaoRepository,
    private readonly simulacaoRepository: SimulacaoMigracaoRepository,
    private readonly clienteRepository: ClienteRepository,
    private readonly clienteCarteiraRepository: ClienteCarteiraRepository,
    private readonly dependenteRepository: DependenteRepository,
    private readonly planoRepository: PlanoRepository,
    private readonly associadoCacheRepository: S4EAssociadoCacheRepository,
    private readonly s4eClient: S4EClient
  ) {}

  async listar() {
    return this.propostaRepository.listar();
  }

  async buscarPorId(id: number) {
    const proposta = await this.propostaRepository.getById(id);
    if (!proposta) {
      throw new AppError("Proposta de migracao nao encontrada", status.NOT_FOUND);
    }

    const aprovacoes = await this.propostaRepository.listarAprovacoes(id);
    return { proposta, aprovacoes };
  }

  async criar(input: CriarPropostaMigracaoInput, usuarioId?: number) {
    const simulacao = await this.simulacaoRepository.getById(Number(input.simulacaoId));
    if (!simulacao) {
      throw new AppError("Simulacao nao encontrada", status.NOT_FOUND);
    }

    const propostaExistente = await this.propostaRepository.getBySimulacaoId(Number(input.simulacaoId));
    if (propostaExistente) {
      throw new AppError("Ja existe proposta para esta simulacao", status.CONFLICT);
    }

    const numeroProposta = String(
      input.numeroProposta?.trim() || gerarNumeroProposta(Number(input.simulacaoId))
    );

    const proposta = await this.propostaRepository.insert(
      new PropostaMigracaoEntity({
        simulacao_id: Number(input.simulacaoId),
        numero_proposta: numeroProposta,
        status: "EM_APROVACAO",
        documento_url: input.documentoUrl?.trim() || null
      })
    );

    await this.propostaRepository.insertAprovacao(
      new PropostaMigracaoAprovacaoEntity({
        proposta_migracao_id: Number(proposta.props.id),
        nivel: 1,
        status: "PENDENTE",
        usuario_responsavel_id: null,
        usuario_acao_id: null,
        observacao: input.observacaoAprovacao?.trim() || null,
        acao_em: null
      })
    );

    const aprovacoes = await this.propostaRepository.listarAprovacoes(Number(proposta.props.id));
    return { proposta, aprovacoes };
  }

  async aprovar(id: number, input: AcaoPropostaMigracaoInput, usuarioId?: number) {
    const proposta = await this.propostaRepository.getById(id);
    if (!proposta) {
      throw new AppError("Proposta de migracao nao encontrada", status.NOT_FOUND);
    }

    await this.propostaRepository.updateAprovacao(
      id,
      1,
      "APROVADA",
      usuarioId ?? null,
      input.observacao?.trim() || null
    );

    const atualizada = await this.propostaRepository.updateStatus(id, "APROVADA", {
      aprovadoPorUsuarioId: usuarioId ?? null,
      observacao: input.observacao?.trim() || null
    });

    const simulacaoId = Number(atualizada.props.simulacao_id);
    await this.simulacaoRepository.atualizarStatus(simulacaoId, "EM_APROVACAO", usuarioId ?? null);

    const aprovacoes = await this.propostaRepository.listarAprovacoes(id);
    return { proposta: atualizada, aprovacoes };
  }

  async reprovar(id: number, input: AcaoPropostaMigracaoInput, usuarioId?: number) {
    const proposta = await this.propostaRepository.getById(id);
    if (!proposta) {
      throw new AppError("Proposta de migracao nao encontrada", status.NOT_FOUND);
    }

    await this.propostaRepository.updateAprovacao(
      id,
      1,
      "REPROVADA",
      usuarioId ?? null,
      input.observacao?.trim() || null
    );

    const atualizada = await this.propostaRepository.updateStatus(id, "REPROVADA", {
      aprovadoPorUsuarioId: usuarioId ?? null,
      observacao: input.observacao?.trim() || null
    });

    const aprovacoes = await this.propostaRepository.listarAprovacoes(id);
    return { proposta: atualizada, aprovacoes };
  }

  async enviarParaS4E(id: number, _input: EnviarPropostaMigracaoS4EInput, usuarioId?: number) {
    const proposta = await this.propostaRepository.getById(id);
    if (!proposta) {
      throw new AppError("Proposta de migracao nao encontrada", status.NOT_FOUND);
    }

    if (String(proposta.props.status || "").toUpperCase() !== "APROVADA") {
      throw new AppError("A proposta precisa estar aprovada antes do envio para a S4E", status.BAD_REQUEST);
    }

    if (proposta.props.data_envio) {
      throw new AppError("A proposta ja foi enviada para a S4E", status.CONFLICT);
    }

    const simulacao = await this.simulacaoRepository.getById(Number(proposta.props.simulacao_id));
    if (!simulacao) {
      throw new AppError("Simulacao vinculada nao encontrada", status.NOT_FOUND);
    }

    const cliente = await this.clienteRepository.getById(Number(simulacao.props.cliente_id));
    if (!cliente) {
      throw new AppError("Cliente vinculado nao encontrado", status.NOT_FOUND);
    }

    const [dependentes, enderecoPrincipal, contatos, planoSugerido, associadoCache] = await Promise.all([
      this.dependenteRepository.listarPorClienteId(Number(cliente.props.id)),
      this.clienteCarteiraRepository.getEnderecoPrincipal(Number(cliente.props.id)),
      this.clienteCarteiraRepository.listarContatos(Number(cliente.props.id)),
      this.planoRepository.getById(Number(simulacao.props.plano_sugerido_id)),
      this.associadoCacheRepository.getByClienteId(Number(cliente.props.id))
    ]);

    if (!planoSugerido) {
      throw new AppError("Plano sugerido da proposta nao encontrado", status.NOT_FOUND);
    }

    const payloadAssociado = (associadoCache?.payload || {}) as Record<string, any>;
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
        ? payloadAssociado.Contato.map((item: Record<string, any>) => ({
          tipo_contato_id: 0,
          tipo_codigo: String(item.Tipo || "").toUpperCase(),
          valor: String(item.descricao || ""),
          principal: Number(item.situacao || 0) === 1
        }))
        : [];

    if (!cliente.props.nome || !cliente.props.cpf || !cliente.props.data_nascimento || !cliente.props.rg) {
      throw new AppError("Cliente sem dados minimos para envio S4E (nome, CPF, data de nascimento e RG)", status.BAD_REQUEST);
    }

    if (!enderecoPayload.logradouro || !enderecoPayload.municipio || !enderecoPayload.uf) {
      throw new AppError("Cliente sem endereco principal suficiente para envio S4E", status.BAD_REQUEST);
    }

    const payloadEnvio = {
      dados: {
        parcelaRetidaComissao: String(process.env.S4E_PARCELA_RETIDA_COMISSAO || "0"),
        incluirMensalidades: String(process.env.S4E_INCLUIR_MENSALIDADES || "1"),
        parceiro: {
          codigo: ensurePositive(
            "S4E_PARCEIRO_CODIGO/CodigoFuncionarioCadastro",
            getEnvNumber("S4E_PARCEIRO_CODIGO", Number(payloadAssociado.CodigoFuncionarioCadastro || 0))
          ),
          tipoCobranca: getEnvNumber("S4E_TIPO_COBRANCA", 0),
          adesionista: getEnvNumber("S4E_ADESIONISTA", 0)
        },
        responsavelFinanceiro: {
          codigoContrato: ensurePositive(
            "S4E_CODIGO_CONTRATO/CodigoEmpresa",
            getEnvNumber("S4E_CODIGO_CONTRATO", Number(payloadAssociado.CodigoEmpresa || 0))
          ),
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
              if (!tipo) return null;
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

    const response = await this.s4eClient.post(
      "/SYS/Services/Vendedor.aspx/NovoUsuario",
      payloadEnvio
    );

    const responsePayload = response.data as Record<string, any> | null;
    const topLevelCode = Number(responsePayload?.codigo ?? 0);
    const nestedCode = Number(responsePayload?.dados?.codigo ?? 0);
    const errorCodes = [2, 3, 4, 403];

    if (errorCodes.includes(topLevelCode) || errorCodes.includes(nestedCode)) {
      throw new AppError(
        String(responsePayload?.mensagem || responsePayload?.erros || "Erro de processamento S4E"),
        status.BAD_REQUEST
      );
    }

    const atualizada = await this.propostaRepository.registrarEnvioS4E(id, {
      status: "ENVIADA",
      payloadEnvio,
      payloadRetorno: response.data
    });

    await this.simulacaoRepository.atualizarStatus(Number(simulacao.props.id), "EFETIVADA", usuarioId ?? null);

    const aprovacoes = await this.propostaRepository.listarAprovacoes(id);
    return { proposta: atualizada, aprovacoes };
  }
}
