"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AuthController {
    constructor(authService, refreshTokenService) {
        this.authService = authService;
        this.refreshTokenService = refreshTokenService;
        this.login = async (req, res) => {
            const { email, senha } = req.body;
            const result = await this.authService.login(email, senha);
            res.json(result);
        };
        this.refresh = async (req, res) => {
            const { refresh_token } = req.body;
            const result = await this.refreshTokenService.refresh(refresh_token);
            res.json(result);
        };
        this.logout = async (req, res) => {
            const { refresh_token } = req.body;
            await this.refreshTokenService.logout(refresh_token);
            res.status(204).send();
        };
    }
}
exports.default = AuthController;
