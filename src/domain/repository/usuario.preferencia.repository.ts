import UsuarioPreferenciaEntity from "../entity/usuario.preferencia.entity";

export default interface UsuarioPreferenciaRepository {
  getByUsuarioId(usuarioId: number): Promise<UsuarioPreferenciaEntity | null>;
  upsert(entity: UsuarioPreferenciaEntity): Promise<UsuarioPreferenciaEntity>;
}
