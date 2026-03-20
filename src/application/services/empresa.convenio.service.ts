import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import { SalvarEmpresaConvenioInput } from "../dtos/empresa.convenio.dto";
import EmpresaConvenioRepository from "../../domain/repository/empresa.convenio.repository";
import EmpresaConvenioMapper from "../mappers/empresa.convenio.mapper";

export default class EmpresaConvenioService {
  constructor(private readonly repository: EmpresaConvenioRepository) {}

  async listar() {
    return this.repository.listar();
  }

  async buscarPorId(id: number) {
    const item = await this.repository.getById(id);
    if (!item) throw new AppError("Empresa nao encontrada", status.NOT_FOUND);
    return item;
  }

  async criar(input: SalvarEmpresaConvenioInput) {
    const entity = EmpresaConvenioMapper.toEntity(input);
    if (!entity.props.nome_fantasia) throw new AppError("Nome fantasia e obrigatorio", status.BAD_REQUEST);
    return this.repository.insert(entity);
  }

  async atualizar(id: number, input: SalvarEmpresaConvenioInput) {
    await this.buscarPorId(id);
    const entity = EmpresaConvenioMapper.toEntity(input);
    if (!entity.props.nome_fantasia) throw new AppError("Nome fantasia e obrigatorio", status.BAD_REQUEST);
    return this.repository.update(id, entity);
  }

  async inativar(id: number) {
    await this.buscarPorId(id);
    await this.repository.inativar(id);
  }
}
