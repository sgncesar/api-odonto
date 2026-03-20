import { PerfilOutput } from "../dtos/perfil.dto";
import PerfilEntity from "../../domain/entity/perfil.entity";
import PermissaoEntity from "../../domain/entity/permissao.entity";

export default class PerfilMapper {
  static toOutput(
    entity: PerfilEntity,
    permissoes: PermissaoEntity[] = []
  ): PerfilOutput {
    return {
      id: Number(entity.props.id),
      nome: String(entity.props.nome || ""),
      descricao: entity.props.descricao ?? null,
      ativo: entity.props.ativo !== false,
      createdAt: entity.props.created_at ? entity.props.created_at.toISOString() : null,
      permissaoIds: (permissoes || []).map((item) => Number(item.props.id)),
      permissoes: (permissoes || []).map((item) => ({
        id: Number(item.props.id),
        codigo: String(item.props.codigo || ""),
        descricao: String(item.props.descricao || "")
      }))
    };
  }

  static toOutputList(items: PerfilEntity[]): PerfilOutput[] {
    return (items || []).map((item) => this.toOutput(item, []));
  }
}
