import PermissaoRepository from "../../domain/repository/permissao.repository";

export default class RbacService {
  constructor(private readonly permissaoRepository: PermissaoRepository) {}

  private normalize(value: unknown): string {
    return String(value || "").trim().toUpperCase();
  }

  async obterContextoPermissoesDoUsuario(
    perfis: string[],
    usuarioId?: number
  ): Promise<{ permissoes: string[]; permissoesNegadas: string[] }> {
    const base = await this.permissaoRepository.listarPorPerfis(perfis || []);
    const permissoes = new Set(
      base.map((item) => this.normalize(item.props.codigo)).filter(Boolean)
    );
    const negadas = new Set<string>();

    if (usuarioId) {
      const overrides = await this.permissaoRepository.listUsuarioOverrides(usuarioId);

      overrides.forEach((item) => {
        const codigo = this.normalize(item.codigo);
        if (!codigo) {
          return;
        }

        if (item.efeito === "DENY") {
          permissoes.delete(codigo);
          negadas.add(codigo);
          return;
        }

        permissoes.add(codigo);
        negadas.delete(codigo);
      });
    }

    return {
      permissoes: [...permissoes],
      permissoesNegadas: [...negadas]
    };
  }
}
