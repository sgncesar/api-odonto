import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import { SalvarPerfilInput } from "../dtos/perfil.dto";
import PerfilEntity from "../../domain/entity/perfil.entity";
import PerfilRepository from "../../domain/repository/perfil.repository";

export default class PerfilService {
  constructor(private readonly perfilRepository: PerfilRepository) {}

  async listar() {
    return this.perfilRepository.listar();
  }

  async buscarPorId(id: number) {
    const perfil = await this.perfilRepository.getById(id);
    if (!perfil) {
      throw new AppError("Perfil nao encontrado", status.NOT_FOUND);
    }
    const permissoes = await this.perfilRepository.listarPermissoes(id);
    return { perfil, permissoes };
  }

  async criar(input: SalvarPerfilInput) {
    const nome = String(input.nome || "").trim();
    if (!nome) {
      throw new AppError("Nome do perfil e obrigatorio", status.BAD_REQUEST);
    }

    const existente = await this.perfilRepository.getByNome(nome);
    if (existente) {
      throw new AppError("Perfil ja cadastrado", status.CONFLICT);
    }

    const perfil = await this.perfilRepository.create(
      new PerfilEntity({
        nome,
        descricao: input.descricao?.trim() || null,
        ativo: input.ativo !== false
      })
    );

    await this.perfilRepository.substituirPermissoes(
      Number(perfil.props.id),
      (input.permissaoIds || []).map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0)
    );

    return this.buscarPorId(Number(perfil.props.id));
  }

  async atualizar(id: number, input: SalvarPerfilInput) {
    const atual = await this.perfilRepository.getById(id);
    if (!atual) {
      throw new AppError("Perfil nao encontrado", status.NOT_FOUND);
    }

    const nome = String(input.nome || atual.props.nome || "").trim();
    if (!nome) {
      throw new AppError("Nome do perfil e obrigatorio", status.BAD_REQUEST);
    }

    const existente = await this.perfilRepository.getByNome(nome);
    if (existente && Number(existente.props.id) !== id) {
      throw new AppError("Perfil ja cadastrado", status.CONFLICT);
    }

    await this.perfilRepository.update(
      id,
      new PerfilEntity({
        ...atual.props,
        nome,
        descricao: input.descricao?.trim() ?? atual.props.descricao ?? null,
        ativo: input.ativo ?? atual.props.ativo ?? true
      })
    );

    if (input.permissaoIds) {
      await this.perfilRepository.substituirPermissoes(
        id,
        input.permissaoIds.map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0)
      );
    }

    return this.buscarPorId(id);
  }

  async excluir(id: number) {
    const atual = await this.perfilRepository.getById(id);
    if (!atual) {
      throw new AppError("Perfil nao encontrado", status.NOT_FOUND);
    }
    await this.perfilRepository.delete(id);
  }
}
