import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import ClienteEntity from "../../domain/entity/cliente.entity";
import ClienteCarteiraRepository from "../../domain/repository/cliente.carteira.repository";
import ClienteRepository from "../../domain/repository/cliente.repository";
import DependenteRepository from "../../domain/repository/dependente.repository";
import PropostaMigracaoRepository from "../../domain/repository/proposta.migracao.repository";
import S4EMensalidadeCacheRepository from "../../domain/repository/s4e.mensalidade.cache.repository";
import SimulacaoMigracaoRepository from "../../domain/repository/simulacao.migracao.repository";
import { ListarClientesFiltro, SalvarClienteInput } from "../dtos/cliente.dto";
import ClienteMapper from "../mappers/cliente.mapper";
import {
  CriarClientePagamentoInput,
  CriarClienteTratamentoInput
} from "../dtos/cliente.carteira.movimento.dto";

function parseDate(value?: string | null): Date | null {
  if (!value) {
    return null;
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export default class ClienteService {
  constructor(
    private readonly clienteRepository: ClienteRepository,
    private readonly clienteCarteiraRepository: ClienteCarteiraRepository,
    private readonly dependenteRepository: DependenteRepository,
    private readonly mensalidadeCacheRepository: S4EMensalidadeCacheRepository,
    private readonly simulacaoMigracaoRepository: SimulacaoMigracaoRepository,
    private readonly propostaMigracaoRepository: PropostaMigracaoRepository
  ) {}

  private async validarCpfUnico(cpf: string | null | undefined, currentId?: number) {
    if (!cpf) {
      return;
    }

    const existente = await this.clienteRepository.getByCpf(cpf);
    if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
      throw new AppError("CPF ja cadastrado para outro cliente", status.CONFLICT);
    }
  }

  private validarEntity(entity: ClienteEntity) {
    if (!entity.props.nome || entity.props.nome.length < 3) {
      throw new AppError("Nome do cliente e obrigatorio", status.BAD_REQUEST);
    }
  }

  async listar(filters: ListarClientesFiltro) {
    return this.clienteRepository.listar(filters);
  }

  async buscarPorId(id: number) {
    const cliente = await this.clienteRepository.getById(id);

    if (!cliente) {
      throw new AppError("Cliente nao encontrado", status.NOT_FOUND);
    }

    return cliente;
  }

  async buscarDetalhePorId(id: number) {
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

  async criar(input: SalvarClienteInput) {
    const entity = ClienteMapper.toEntity(input);
    this.validarEntity(entity);
    await this.validarCpfUnico(entity.props.cpf);

    return this.clienteRepository.insert(entity);
  }

  async atualizar(id: number, input: SalvarClienteInput) {
    const atual = await this.clienteRepository.getById(id);
    if (!atual) {
      throw new AppError("Cliente nao encontrado", status.NOT_FOUND);
    }

    const entity = ClienteMapper.toEntity(input);
    this.validarEntity(entity);
    await this.validarCpfUnico(entity.props.cpf, id);

    return this.clienteRepository.update(id, entity);
  }

  async inativar(id: number) {
    const atual = await this.clienteRepository.getById(id);
    if (!atual) {
      throw new AppError("Cliente nao encontrado", status.NOT_FOUND);
    }

    await this.clienteRepository.inativar(id);
  }

  async criarPagamento(clienteId: number, input: CriarClientePagamentoInput) {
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

  async criarTratamento(clienteId: number, input: CriarClienteTratamentoInput) {
    const cliente = await this.buscarPorId(clienteId);
    const dataAtendimento = parseDate(input.dataAtendimento);

    if (!dataAtendimento) {
      throw new AppError("Data do tratamento invalida", status.BAD_REQUEST);
    }

    if (!String(input.descricao || "").trim()) {
      throw new AppError("Descricao do tratamento e obrigatoria", status.BAD_REQUEST);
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
