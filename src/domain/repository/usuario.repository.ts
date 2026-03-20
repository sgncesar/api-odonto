import UsuarioEntity from "../entity/usuario.entity";

export default interface UsuarioRepository {
  getById(id: number): Promise<UsuarioEntity | null>;
  listar(): Promise<UsuarioEntity[]>;
  getByEmail(email: string): Promise<UsuarioEntity | null>;
  getByEmailComPerfis(email: string): Promise<(UsuarioEntity & { perfis: string[] }) | null>;
  existsByEmail(email: string, exceptId?: number | null): Promise<boolean>;
  insert(entity: UsuarioEntity): Promise<UsuarioEntity>;
  update(id: number, entity: UsuarioEntity): Promise<UsuarioEntity>;
  desativar(id: number): Promise<void>;
  updateUltimoLogin(id: number): Promise<void>;
}
