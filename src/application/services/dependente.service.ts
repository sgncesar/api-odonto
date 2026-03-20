import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import ClienteRepository from "../../domain/repository/cliente.repository";
import DependenteEntity from "../../domain/entity/dependente.entity";
import DependenteRepository from "../../domain/repository/dependente.repository";
import { SalvarDependenteInput } from "../dtos/dependente.dto";
import DependenteMapper from "../mappers/dependente.mapper";

export default class DependenteService {
  constructor(
    private readonly dependenteRepository: DependenteRepository,
    private readonly clienteRepository: ClienteRepository
  ) {}

  private async validarCpfUnico(cpf: string | null | undefined, currentId?: number) {
    if (!cpf) {
      return;
    }

    const existente = await this.dependenteRepository.getByCpf(cpf);
    if (existente && Number(existente.props.id) !== Number(currentId || 0)) {
      throw new AppError("CPF ja cadastrado para outro dependente", status.CONFLICT);
    }
  }

  private validarEntity(entity: DependenteEntity) {
    if (!entity.props.nome || entity.props.nome.length < 3) {
      throw new AppError("Nome do dependente e obrigatorio", status.BAD_REQUEST);
    }
  }

  private async validarCliente(clienteId: number) {
    const cliente = await this.clienteRepository.getById(clienteId);
    if (!cliente) {
      throw new AppError("Cliente nao encontrado", status.NOT_FOUND);
    }
  }

  async listarPorClienteId(clienteId: number) {
    await this.validarCliente(clienteId);
    return this.dependenteRepository.listarPorClienteId(clienteId);
  }

  async buscarPorId(id: number) {
    const dependente = await this.dependenteRepository.getById(id);
    if (!dependente) {
      throw new AppError("Dependente nao encontrado", status.NOT_FOUND);
    }

    return dependente;
  }

  async criar(input: SalvarDependenteInput) {
    await this.validarCliente(Number(input.clienteId));
    const entity = DependenteMapper.toEntity(input);
    this.validarEntity(entity);
    await this.validarCpfUnico(entity.props.cpf);

    return this.dependenteRepository.insert(entity);
  }

  async atualizar(id: number, input: SalvarDependenteInput) {
    const atual = await this.dependenteRepository.getById(id);
    if (!atual) {
      throw new AppError("Dependente nao encontrado", status.NOT_FOUND);
    }

    await this.validarCliente(Number(input.clienteId));
    const entity = DependenteMapper.toEntity(input);
    this.validarEntity(entity);
    await this.validarCpfUnico(entity.props.cpf, id);

    return this.dependenteRepository.update(id, entity);
  }

  async inativar(id: number) {
    const atual = await this.dependenteRepository.getById(id);
    if (!atual) {
      throw new AppError("Dependente nao encontrado", status.NOT_FOUND);
    }

    await this.dependenteRepository.inativar(id);
  }
}
