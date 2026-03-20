"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RbacService {
    constructor(permissaoRepository) {
        this.permissaoRepository = permissaoRepository;
    }
    normalize(value) {
        return String(value || "").trim().toUpperCase();
    }
    async obterContextoPermissoesDoUsuario(perfis, usuarioId) {
        const base = await this.permissaoRepository.listarPorPerfis(perfis || []);
        const permissoes = new Set(base.map((item) => this.normalize(item.props.codigo)).filter(Boolean));
        const negadas = new Set();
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
exports.default = RbacService;
