import { UsuarioPreferenciaDTO } from "../dtos/usuario.preferencia.dto";
import UsuarioPreferenciaMapper from "../mappers/usuario.preferencia.mapper";
import UsuarioPreferenciaEntity from "../../domain/entity/usuario.preferencia.entity";
import UsuarioPreferenciaRepository from "../../domain/repository/usuario.preferencia.repository";

function normalizeVariant(value: string | null | undefined): "PROFESSIONAL" | "OPERATIONAL" {
  return String(value || "").trim().toUpperCase() === "OPERATIONAL"
    ? "OPERATIONAL"
    : "PROFESSIONAL";
}

export default class UsuarioPreferenciaService {
  constructor(
    private readonly usuarioPreferenciaRepository: UsuarioPreferenciaRepository
  ) {}

  async getByUsuarioId(usuarioId: number): Promise<UsuarioPreferenciaDTO> {
    const existente = await this.usuarioPreferenciaRepository.getByUsuarioId(usuarioId);

    if (!existente) {
      return {
        detalhe_variant_preferencia: "PROFESSIONAL"
      };
    }

    return UsuarioPreferenciaMapper.toDTO(existente);
  }

  async salvar(
    usuarioId: number,
    payload: Partial<UsuarioPreferenciaDTO>
  ): Promise<UsuarioPreferenciaDTO> {
    const entity = new UsuarioPreferenciaEntity({
      usuarioId,
      detalheVariantPreferencia: normalizeVariant(payload.detalhe_variant_preferencia)
    });

    const persisted = await this.usuarioPreferenciaRepository.upsert(entity);
    return UsuarioPreferenciaMapper.toDTO(persisted);
  }
}
