import { UsuarioSegurancaOutput } from "../dtos/seguranca.usuario.dto";
import UsuarioEntity from "../../domain/entity/usuario.entity";

export default class SegurancaUsuarioMapper {
  static toOutput(
    entity: UsuarioEntity,
    perfis: string[] = [],
    perfilIds: number[] = []
  ): UsuarioSegurancaOutput {
    return {
      id: Number(entity.props.id),
      nome: String(entity.props.nome || ""),
      email: String(entity.props.email || ""),
      ativo: entity.props.ativo !== false,
      adesionista: entity.props.adesionista === true,
      ultimoLoginEm: entity.props.ultimo_login_em
        ? entity.props.ultimo_login_em.toISOString()
        : null,
      createdAt: entity.props.created_at ? entity.props.created_at.toISOString() : null,
      updatedAt: entity.props.updated_at ? entity.props.updated_at.toISOString() : null,
      perfis,
      perfilIds
    };
  }
}
