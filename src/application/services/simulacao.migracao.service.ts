import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import ClienteRepository from "../../domain/repository/cliente.repository";
import IndiceReajusteRepository from "../../domain/repository/indice.reajuste.repository";
import PlanoRepository from "../../domain/repository/plano.repository";
import SimulacaoMigracaoEntity from "../../domain/entity/simulacao.migracao.entity";
import SimulacaoMigracaoItemEntity from "../../domain/entity/simulacao.migracao.item.entity";
import SimulacaoMigracaoRepository from "../../domain/repository/simulacao.migracao.repository";
import { CriarSimulacaoMigracaoInput } from "../dtos/simulacao.migracao.dto";

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export default class SimulacaoMigracaoService {
  constructor(
    private readonly simulacaoRepository: SimulacaoMigracaoRepository,
    private readonly clienteRepository: ClienteRepository,
    private readonly planoRepository: PlanoRepository,
    private readonly indiceReajusteRepository: IndiceReajusteRepository
  ) {}

  async listar() {
    return this.simulacaoRepository.listar();
  }

  async buscarPorId(id: number) {
    const simulacao = await this.simulacaoRepository.getById(id);
    if (!simulacao) {
      throw new AppError("Simulacao nao encontrada", status.NOT_FOUND);
    }

    const itens = await this.simulacaoRepository.listarItens(id);
    return { simulacao, itens };
  }

  async criar(input: CriarSimulacaoMigracaoInput, usuarioId?: number) {
    const cliente = await this.clienteRepository.getById(Number(input.clienteId));
    if (!cliente) {
      throw new AppError("Cliente nao encontrado", status.NOT_FOUND);
    }

    const planoSugerido = await this.planoRepository.getById(Number(input.planoSugeridoId));
    if (!planoSugerido) {
      throw new AppError("Plano sugerido nao encontrado", status.NOT_FOUND);
    }

    let planoAtual = null;
    if (input.planoAtualId) {
      planoAtual = await this.planoRepository.getById(Number(input.planoAtualId));
      if (!planoAtual) {
        throw new AppError("Plano atual nao encontrado", status.NOT_FOUND);
      }
    }

    const indiceNome = String(input.indiceNome || "INPC").trim().toUpperCase();
    const valorAtual = Number(cliente.props.mensalidade_atual ?? 0);
    const dataAdesao = cliente.props.data_adesao ?? cliente.props.created_at ?? new Date();

    const todosIndices = await this.indiceReajusteRepository.listar({ indiceNome });
    const indicesAplicaveis = todosIndices.filter((item) => {
      const inicio = item.props.periodo_inicio;
      return inicio >= new Date(new Date(dataAdesao).toDateString());
    });

    let acumulado = valorAtual;
    const itens: SimulacaoMigracaoItemEntity[] = [];

    indicesAplicaveis.forEach((indice, index) => {
      const base = acumulado;
      acumulado = roundMoney(base * (1 + Number(indice.props.percentual) / 100));

      itens.push(
        new SimulacaoMigracaoItemEntity({
          simulacao_id: 0,
          tipo_item: "INDICE",
          referencia: `${indice.props.indice_nome}-${indice.props.ano}`,
          descricao: `${indice.props.indice_nome} ${indice.props.ano}`,
          valor_base: base,
          percentual: Number(indice.props.percentual),
          valor_resultante: acumulado,
          ordem: index + 1
        })
      );
    });

    const valorCorrigido = roundMoney(acumulado);
    const valorSugerido = roundMoney(
      planoSugerido.props.valor_titular ?? cliente.props.mensalidade_atual ?? 0
    );
    const diferencaAbsoluta = roundMoney(valorSugerido - valorAtual);
    const diferencaPercentual = valorAtual > 0
      ? roundMoney((diferencaAbsoluta / valorAtual) * 100)
      : 0;

    const cashback = roundMoney(Number(input.cashbackEstimado ?? 0));
    const indicacao = roundMoney(Number(input.indicacaoEstimado ?? 0));

    const simulacao = await this.simulacaoRepository.insert(
      new SimulacaoMigracaoEntity({
        cliente_id: Number(input.clienteId),
        regra_migracao_id: input.regraMigracaoId ?? null,
        plano_atual_id: planoAtual?.props.id ?? input.planoAtualId ?? null,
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
            dataAdesao: dataAdesao instanceof Date ? dataAdesao.toISOString().slice(0, 10) : null
          },
          planoAtual: planoAtual ? {
            id: planoAtual.props.id,
            nome: planoAtual.props.nome
          } : null,
          planoSugerido: {
            id: planoSugerido.props.id,
            nome: planoSugerido.props.nome
          },
          quantidadeIndicesAplicados: indicesAplicaveis.length
        }
      })
    );

    const itensPersistencia = [
      ...itens.map((item) => new SimulacaoMigracaoItemEntity({
        ...item.props,
        simulacao_id: Number(simulacao.props.id)
      })),
      new SimulacaoMigracaoItemEntity({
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

  async aprovar(id: number, usuarioId?: number) {
    const atual = await this.simulacaoRepository.getById(id);
    if (!atual) {
      throw new AppError("Simulacao nao encontrada", status.NOT_FOUND);
    }

    return this.simulacaoRepository.atualizarStatus(id, "APROVADA", usuarioId ?? null);
  }
}
