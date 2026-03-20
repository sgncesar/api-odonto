import PermissaoEntity from "../entity/permissao.entity";

export interface UsuarioPermissaoOverride {
  permissao_id: number;
  codigo: string;
  efeito: "ALLOW" | "DENY";
}

export default interface PermissaoRepository {
  listarTodas(): Promise<PermissaoEntity[]>;
  listarPorPerfis(perfis: string[]): Promise<PermissaoEntity[]>;
  listUsuarioOverrides(usuarioId: number): Promise<UsuarioPermissaoOverride[]>;
}
