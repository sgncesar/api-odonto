import bcrypt from "bcryptjs";
import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import { SalvarUsuarioInput } from "../dtos/seguranca.usuario.dto";
import UsuarioEntity from "../../domain/entity/usuario.entity";
import UsuarioPerfilRepository from "../../domain/repository/usuario.perfil.repository";
import UsuarioRepository from "../../domain/repository/usuario.repository";

export default class SegurancaUsuarioService {
  constructor(
    private readonly usuarioRepository: UsuarioRepository,
    private readonly usuarioPerfilRepository: UsuarioPerfilRepository
  ) {}

  async listar() {
    const usuarios = await this.usuarioRepository.listar();
    const enriched = [];
    for (const usuario of usuarios) {
      const usuarioId = Number(usuario.props.id);
      enriched.push({
        usuario,
        perfis: await this.usuarioPerfilRepository.listarPerfisDoUsuario(usuarioId),
        perfilIds: await this.usuarioPerfilRepository.listarPerfilIdsDoUsuario(usuarioId)
      });
    }
    return enriched;
  }

  async buscarPorId(id: number) {
    const usuario = await this.usuarioRepository.getById(id);
    if (!usuario) {
      throw new AppError("Usuario nao encontrado", status.NOT_FOUND);
    }

    return {
      usuario,
      perfis: await this.usuarioPerfilRepository.listarPerfisDoUsuario(id),
      perfilIds: await this.usuarioPerfilRepository.listarPerfilIdsDoUsuario(id)
    };
  }

  private normalizeSupervisor(input: SalvarUsuarioInput, atual?: UsuarioEntity | null) {
    const supervisorUsuarioId = input.supervisorUsuarioId === undefined
      ? atual?.props.supervisor_usuario_id ?? null
      : input.supervisorUsuarioId
        ? Number(input.supervisorUsuarioId)
        : null;

    if (supervisorUsuarioId && atual?.props.id && Number(atual.props.id) === supervisorUsuarioId) {
      throw new AppError("O usuario nao pode ser supervisor dele mesmo", status.BAD_REQUEST);
    }

    return supervisorUsuarioId;
  }

  async criar(input: SalvarUsuarioInput) {
    const nome = String(input.nome || "").trim();
    const email = String(input.email || "").trim().toLowerCase();
    const senha = String(input.senha || "").trim();

    if (!nome || !email || !senha) {
      throw new AppError("Nome, email e senha sao obrigatorios", status.BAD_REQUEST);
    }

    if (await this.usuarioRepository.existsByEmail(email)) {
      throw new AppError("Email ja cadastrado", status.CONFLICT);
    }

    const supervisorUsuarioId = this.normalizeSupervisor(input, null);

    const usuario = await this.usuarioRepository.insert(
      new UsuarioEntity({
        nome,
        email,
        senha_hash: await bcrypt.hash(senha, 10),
        ativo: input.ativo !== false,
        adesionista: input.adesionista === true,
        operador: input.operador === true,
        supervisor: input.supervisor === true,
        supervisor_usuario_id: supervisorUsuarioId
      })
    );

    await this.usuarioPerfilRepository.substituirPerfis(
      Number(usuario.props.id),
      (input.perfilIds || []).map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0)
    );

    return this.buscarPorId(Number(usuario.props.id));
  }

  async atualizar(id: number, input: SalvarUsuarioInput) {
    const atual = await this.usuarioRepository.getById(id);
    if (!atual) {
      throw new AppError("Usuario nao encontrado", status.NOT_FOUND);
    }

    const nome = String(input.nome || atual.props.nome || "").trim();
    const email = String(input.email || atual.props.email || "").trim().toLowerCase();

    if (!nome || !email) {
      throw new AppError("Nome e email sao obrigatorios", status.BAD_REQUEST);
    }

    if (await this.usuarioRepository.existsByEmail(email, id)) {
      throw new AppError("Email ja cadastrado", status.CONFLICT);
    }

    let senhaHash = atual.props.senha_hash;
    if (String(input.senha || "").trim()) {
      senhaHash = await bcrypt.hash(String(input.senha).trim(), 10);
    }

    const supervisorUsuarioId = this.normalizeSupervisor(input, atual);

    await this.usuarioRepository.update(
      id,
      new UsuarioEntity({
        ...atual.props,
        nome,
        email,
        senha_hash: senhaHash,
        ativo: input.ativo ?? atual.props.ativo ?? true,
        adesionista: input.adesionista ?? atual.props.adesionista ?? false,
        operador: input.operador ?? atual.props.operador ?? false,
        supervisor: input.supervisor ?? atual.props.supervisor ?? false,
        supervisor_usuario_id: supervisorUsuarioId
      })
    );

    if (input.perfilIds) {
      await this.usuarioPerfilRepository.substituirPerfis(
        id,
        input.perfilIds.map((item) => Number(item)).filter((item) => Number.isInteger(item) && item > 0)
      );
    }

    return this.buscarPorId(id);
  }

  async desativar(id: number) {
    const atual = await this.usuarioRepository.getById(id);
    if (!atual) {
      throw new AppError("Usuario nao encontrado", status.NOT_FOUND);
    }
    await this.usuarioRepository.desativar(id);
  }
}
