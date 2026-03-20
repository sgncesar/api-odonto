import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import UsuarioRepository from "../../domain/repository/usuario.repository";
import { AuthJwtPayload } from "../types/jwt-payload";
import RbacService from "./rbac.service";
import RefreshTokenService from "./refresh.token.service";

export default class AuthService {
  constructor(
    private readonly usuarioRepository: UsuarioRepository,
    private readonly refreshTokenService: RefreshTokenService,
    private readonly rbacService: RbacService
  ) {}

  async login(email: string, senha: string) {
    const usuarioComPerfis = await this.usuarioRepository.getByEmailComPerfis(email);

    if (!usuarioComPerfis || !usuarioComPerfis.props.ativo) {
      throw new AppError("Usuario ou senha invalidos", status.UNAUTHORIZED);
    }

    const senhaValida = await bcrypt.compare(
      senha,
      usuarioComPerfis.props.senha_hash
    );

    if (!senhaValida) {
      throw new AppError("Usuario ou senha invalidos", status.UNAUTHORIZED);
    }

    const contexto = await this.rbacService.obterContextoPermissoesDoUsuario(
      usuarioComPerfis.perfis,
      Number(usuarioComPerfis.props.id)
    );

    const payload: AuthJwtPayload = {
      sub: Number(usuarioComPerfis.props.id),
      email: usuarioComPerfis.props.email,
      nome: String(usuarioComPerfis.props.nome || "").trim(),
      perfis: usuarioComPerfis.perfis,
      permissoes: contexto.permissoes,
      permissoes_negadas: contexto.permissoesNegadas
    };

    const access_token = jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: (process.env.JWT_EXPIRES_IN || "15m") as SignOptions["expiresIn"]
    } as SignOptions);

    const refresh_token = await this.refreshTokenService.gerar(
      Number(usuarioComPerfis.props.id)
    );

    await this.usuarioRepository.updateUltimoLogin(Number(usuarioComPerfis.props.id));

    return {
      access_token,
      refresh_token,
      user: {
        id: Number(usuarioComPerfis.props.id),
        nome: usuarioComPerfis.props.nome,
        email: usuarioComPerfis.props.email,
        perfis: usuarioComPerfis.perfis
      }
    };
  }
}
