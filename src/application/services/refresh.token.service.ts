import crypto from "crypto";
import jwt, { SignOptions } from "jsonwebtoken";
import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import RefreshTokenEntity from "../../domain/entity/refresh.token.entity";
import RefreshTokenRepository from "../../domain/repository/refresh.token.repository";
import UsuarioRepository from "../../domain/repository/usuario.repository";
import { AuthJwtPayload } from "../types/jwt-payload";
import RbacService from "./rbac.service";

export default class RefreshTokenService {
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly usuarioRepository: UsuarioRepository,
    private readonly rbacService: RbacService
  ) {}

  async gerar(usuarioId: number) {
    const token = crypto.randomBytes(64).toString("hex");
    const expiresAt = new Date();
    const expiresInDays = Number(String(process.env.REFRESH_TOKEN_EXPIRES_IN || "7d").replace(/\D/g, "")) || 7;
    expiresAt.setDate(expiresAt.getDate() + expiresInDays);

    await this.refreshTokenRepository.insert(
      new RefreshTokenEntity({
        usuario_id: usuarioId,
        token,
        expires_at: expiresAt
      })
    );

    return token;
  }

  async refresh(refreshToken: string) {
    const tokenSalvo = await this.refreshTokenRepository.getByToken(refreshToken);

    if (!tokenSalvo) {
      throw new AppError("Refresh token invalido", status.UNAUTHORIZED);
    }

    if (tokenSalvo.props.expires_at < new Date()) {
      await this.refreshTokenRepository.deleteByToken(refreshToken);
      throw new AppError("Refresh token expirado", status.UNAUTHORIZED);
    }

    const usuario = await this.usuarioRepository.getById(tokenSalvo.props.usuario_id);
    if (!usuario || !usuario.props.ativo) {
      throw new AppError("Usuario invalido", status.UNAUTHORIZED);
    }

    const usuarioComPerfis = await this.usuarioRepository.getByEmailComPerfis(usuario.props.email);
    const perfis = usuarioComPerfis?.perfis ?? [];
    const contexto = await this.rbacService.obterContextoPermissoesDoUsuario(
      perfis,
      Number(usuario.props.id)
    );

    const payload: AuthJwtPayload = {
      sub: Number(usuario.props.id),
      email: usuario.props.email,
      nome: String(usuario.props.nome || "").trim(),
      perfis,
      permissoes: contexto.permissoes,
      permissoes_negadas: contexto.permissoesNegadas
    };

    await this.refreshTokenRepository.deleteByToken(refreshToken);

    const access_token = jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: (process.env.JWT_EXPIRES_IN || "15m") as SignOptions["expiresIn"]
    } as SignOptions);

    const newRefreshToken = await this.gerar(Number(usuario.props.id));

    return {
      access_token,
      refresh_token: newRefreshToken
    };
  }

  async logout(refreshToken: string) {
    await this.refreshTokenRepository.deleteByToken(refreshToken);
  }
}
