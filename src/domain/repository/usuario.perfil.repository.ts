export default interface UsuarioPerfilRepository {
  listarPerfisDoUsuario(usuarioId: number): Promise<string[]>;
  listarPerfilIdsDoUsuario(usuarioId: number): Promise<number[]>;
  substituirPerfis(usuarioId: number, perfilIds: number[]): Promise<void>;
}
