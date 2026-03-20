import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import { SalvarVendedorInput } from "../dtos/vendedor.dto";
import VendedorRepository from "../../domain/repository/vendedor.repository";
import VendedorMapper from "../mappers/vendedor.mapper";

export default class VendedorService {
  constructor(private readonly repository: VendedorRepository) {}

  async listar() {
    return this.repository.listar();
  }

  async buscarPorId(id: number) {
    const item = await this.repository.getById(id);
    if (!item) throw new AppError("Vendedor nao encontrado", status.NOT_FOUND);
    return item;
  }

  async criar(input: SalvarVendedorInput) {
    const entity = VendedorMapper.toEntity(input);
    if (!entity.props.nome) throw new AppError("Nome do vendedor e obrigatorio", status.BAD_REQUEST);
    return this.repository.insert(entity);
  }

  async atualizar(id: number, input: SalvarVendedorInput) {
    await this.buscarPorId(id);
    const entity = VendedorMapper.toEntity(input);
    if (!entity.props.nome) throw new AppError("Nome do vendedor e obrigatorio", status.BAD_REQUEST);
    return this.repository.update(id, entity);
  }

  async inativar(id: number) {
    await this.buscarPorId(id);
    await this.repository.inativar(id);
  }
}
