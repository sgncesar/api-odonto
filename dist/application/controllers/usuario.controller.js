"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UsuarioController {
    constructor(usuarioPreferenciaService) {
        this.usuarioPreferenciaService = usuarioPreferenciaService;
        this.me = async (req, res) => {
            res.json({
                user: req.user ?? null
            });
        };
        this.getPreferencias = async (req, res) => {
            const usuarioId = Number(req.user?.id || 0);
            const preferencias = await this.usuarioPreferenciaService.getByUsuarioId(usuarioId);
            return res.json(preferencias);
        };
        this.updatePreferencias = async (req, res) => {
            const usuarioId = Number(req.user?.id || 0);
            const preferencias = await this.usuarioPreferenciaService.salvar(usuarioId, req.body || {});
            return res.json(preferencias);
        };
    }
}
exports.default = UsuarioController;
