import { PermissaoListOutput } from "../dtos/permissao.list.dto";
import PermissaoEntity from "../../domain/entity/permissao.entity";

export default class PermissaoListMapper {
  static toOutput(item: PermissaoEntity): PermissaoListOutput {
    return {
      id: Number(item.props.id),
      codigo: String(item.props.codigo || ""),
      descricao: String(item.props.descricao || "")
    };
  }

  static toOutputList(items: PermissaoEntity[]): PermissaoListOutput[] {
    return (items || []).map((item) => this.toOutput(item));
  }
}
