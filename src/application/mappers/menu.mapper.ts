import { MenuDTO } from "../dtos/menu.dto";
import MenuEntity from "../../domain/entity/menu.entity";

export default class MenuMapper {
  static toEntity(row: any): MenuEntity {
    return new MenuEntity({
      id: Number(row.id),
      parentId: row.parent_id == null ? null : Number(row.parent_id),
      titulo: String(row.titulo || ""),
      rota: row.rota == null ? null : String(row.rota),
      icon: row.icon == null ? null : String(row.icon),
      tipo: row.tipo === "GRUPO" ? "GRUPO" : "ITEM",
      ordem: Number(row.ordem || 0)
    });
  }

  static toEntityList(rows: any[]): MenuEntity[] {
    return (rows || []).map((row) => this.toEntity(row));
  }

  static toDTO(entity: MenuEntity): MenuDTO {
    return {
      id: entity.props.id,
      parentId: entity.props.parentId,
      titulo: entity.props.titulo,
      rota: entity.props.rota ?? null,
      icon: entity.props.icon ?? null,
      tipo: entity.props.tipo,
      ordem: entity.props.ordem
    };
  }

  static toDTOList(entities: MenuEntity[]): MenuDTO[] {
    return (entities || []).map((entity) => this.toDTO(entity));
  }
}
