import PermissaoRepository from "../../domain/repository/permissao.repository";

export default class PermissaoListService {
  constructor(private readonly permissaoRepository: PermissaoRepository) {}

  async listarTodas() {
    return this.permissaoRepository.listarTodas();
  }
}
