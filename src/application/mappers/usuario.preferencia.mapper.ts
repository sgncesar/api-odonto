import { UsuarioPreferenciaDTO } from "../dtos/usuario.preferencia.dto";
import UsuarioPreferenciaEntity from "../../domain/entity/usuario.preferencia.entity";

function normalizeVariant(value: string | null | undefined): "PROFESSIONAL" | "OPERATIONAL" {
  return String(value || "").trim().toUpperCase() === "OPERATIONAL"
    ? "OPERATIONAL"
    : "PROFESSIONAL";
}

export default class UsuarioPreferenciaMapper {
  static toEntity(row: any): UsuarioPreferenciaEntity {
    return new UsuarioPreferenciaEntity({
      usuarioId: Number(row.usuario_id ?? row.usuarioId),
      detalheVariantPreferencia: normalizeVariant(
        row.detalhe_variant_preferencia ?? row.detalheVariantPreferencia
      ),
      createdAt: row.created_at ? new Date(row.created_at) : null,
      updatedAt: row.updated_at ? new Date(row.updated_at) : null
    });
  }

  static toDTO(entity: UsuarioPreferenciaEntity): UsuarioPreferenciaDTO {
    return {
      detalhe_variant_preferencia: normalizeVariant(entity.props.detalheVariantPreferencia)
    };
  }
}
