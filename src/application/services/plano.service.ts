import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import PlanoEntity from "../../domain/entity/plano.entity";
import PlanoRepository from "../../domain/repository/plano.repository";
import { ListarPlanosFiltro, SalvarPlanoInput } from "../dtos/plano.dto";
import PlanoMapper from "../mappers/plano.mapper";

export default class PlanoService {
  constructor(private readonly planoRepository: PlanoRepository) {}

  private validarEntity(entity: PlanoEntity) {
    if (!entity.props.nome || entity.props.nome.length < 3) {
      throw new AppError("Nome do plano e obrigatorio", status.BAD_REQUEST);
    }

    if (!["LEGADO", "NOVO"].includes(entity.props.modalidade)) {
      throw new AppError("Modalidade do plano invalida", status.BAD_REQUEST);
    }
  }

  private async validarCodigoExternoUnico(codigoExterno?: string | null, currentId?: number) {
    if (!codigoExterno) {
      return;
    }

    const existente = await this.planoRepository.getByCodigoExterno(codigoExterno);
    if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
      throw new AppError("Codigo externo ja cadastrado para outro plano", status.CONFLICT);
    }
  }

  async listar(filters: ListarPlanosFiltro) {
    return this.planoRepository.listar(filters);
  }

  async buscarPorId(id: number) {
    const plano = await this.planoRepository.getById(id);
    if (!plano) {
      throw new AppError("Plano nao encontrado", status.NOT_FOUND);
    }

    return plano;
  }

  async criar(input: SalvarPlanoInput) {
    const entity = PlanoMapper.toEntity(input);
    this.validarEntity(entity);
    await this.validarCodigoExternoUnico(entity.props.codigo_externo);

    return this.planoRepository.insert(entity);
  }

  async atualizar(id: number, input: SalvarPlanoInput) {
    const atual = await this.planoRepository.getById(id);
    if (!atual) {
      throw new AppError("Plano nao encontrado", status.NOT_FOUND);
    }

    const entity = PlanoMapper.toEntity(input);
    this.validarEntity(entity);
    await this.validarCodigoExternoUnico(entity.props.codigo_externo, id);

    return this.planoRepository.update(id, entity);
  }

  async inativar(id: number) {
    const atual = await this.planoRepository.getById(id);
    if (!atual) {
      throw new AppError("Plano nao encontrado", status.NOT_FOUND);
    }

    await this.planoRepository.inativar(id);
  }
}
