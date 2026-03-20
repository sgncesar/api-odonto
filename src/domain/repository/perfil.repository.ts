import PerfilEntity from "../entity/perfil.entity";
import PermissaoEntity from "../entity/permissao.entity";

export default interface PerfilRepository {
  listar(): Promise<PerfilEntity[]>;
  getById(id: number): Promise<PerfilEntity | null>;
  getByNome(nome: string): Promise<PerfilEntity | null>;
  create(entity: PerfilEntity): Promise<PerfilEntity>;
  update(id: number, entity: PerfilEntity): Promise<PerfilEntity>;
  delete(id: number): Promise<void>;
  listarPermissoes(perfilId: number): Promise<PermissaoEntity[]>;
  substituirPermissoes(perfilId: number, permissaoIds: number[]): Promise<void>;
}
