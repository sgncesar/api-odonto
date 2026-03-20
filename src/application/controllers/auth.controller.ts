import { Request, Response } from "express";
import AuthService from "../services/auth.service";
import RefreshTokenService from "../services/refresh.token.service";

export default class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly refreshTokenService: RefreshTokenService
  ) {}

  login = async (req: Request, res: Response) => {
    const { email, senha } = req.body;
    const result = await this.authService.login(email, senha);
    res.json(result);
  };

  refresh = async (req: Request, res: Response) => {
    const { refresh_token } = req.body;
    const result = await this.refreshTokenService.refresh(refresh_token);
    res.json(result);
  };

  logout = async (req: Request, res: Response) => {
    const { refresh_token } = req.body;
    await this.refreshTokenService.logout(refresh_token);
    res.status(204).send();
  };
}
