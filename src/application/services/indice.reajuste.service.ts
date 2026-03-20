import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import IndiceReajusteEntity from "../../domain/entity/indice.reajuste.entity";
import IndiceReajusteRepository from "../../domain/repository/indice.reajuste.repository";
import { ListarIndicesReajusteFiltro, SalvarIndiceReajusteInput } from "../dtos/indice.reajuste.dto";
import IndiceReajusteMapper from "../mappers/indice.reajuste.mapper";

export default class IndiceReajusteService {
  constructor(private readonly indiceReajusteRepository: IndiceReajusteRepository) {}

  private validarEntity(entity: IndiceReajusteEntity) {
    const p = entity.props;

    if (!p.indice_nome) {
      throw new AppError("Indice e obrigatorio", status.BAD_REQUEST);
    }

    if (Number.isNaN(p.periodo_inicio.getTime()) || Number.isNaN(p.periodo_fim.getTime())) {
      throw new AppError("Periodo invalido", status.BAD_REQUEST);
    }

    if (p.periodo_fim < p.periodo_inicio) {
      throw new AppError("Periodo final menor que periodo inicial", status.BAD_REQUEST);
    }
  }

  async listar(filters: ListarIndicesReajusteFiltro) {
    return this.indiceReajusteRepository.listar(filters);
  }

  async buscarPorId(id: number) {
    const item = await this.indiceReajusteRepository.getById(id);
    if (!item) {
      throw new AppError("Indice de reajuste nao encontrado", status.NOT_FOUND);
    }
    return item;
  }

  async criar(input: SalvarIndiceReajusteInput) {
    const entity = IndiceReajusteMapper.toEntity(input);
    this.validarEntity(entity);

    const existente = await this.indiceReajusteRepository.getByPeriodo(
      entity.props.indice_nome,
      entity.props.periodo_inicio,
      entity.props.periodo_fim
    );

    if (existente) {
      throw new AppError("Ja existe indice para esse periodo", status.CONFLICT);
    }

    return this.indiceReajusteRepository.insert(entity);
  }

  async atualizar(id: number, input: SalvarIndiceReajusteInput) {
    const atual = await this.indiceReajusteRepository.getById(id);
    if (!atual) {
      throw new AppError("Indice de reajuste nao encontrado", status.NOT_FOUND);
    }

    const entity = IndiceReajusteMapper.toEntity(input);
    this.validarEntity(entity);

    const existente = await this.indiceReajusteRepository.getByPeriodo(
      entity.props.indice_nome,
      entity.props.periodo_inicio,
      entity.props.periodo_fim
    );

    if (existente && Number(existente.props.id) !== id) {
      throw new AppError("Ja existe indice para esse periodo", status.CONFLICT);
    }

    return this.indiceReajusteRepository.update(id, entity);
  }
}
