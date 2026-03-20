import { NextFunction, Request, Response } from "express";
import jwt, { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import { AuthJwtPayload, isAuthJwtPayload } from "../types/jwt-payload";

export default function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError("TOKEN_MISSING", status.UNAUTHORIZED);
  }

  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new AppError("TOKEN_MALFORMED", status.UNAUTHORIZED);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);

    if (!isAuthJwtPayload(decoded)) {
      throw new AppError("TOKEN_INVALID", status.UNAUTHORIZED);
    }

    const payload = decoded as AuthJwtPayload;

    req.user = {
      id: Number(payload.sub),
      email: payload.email,
      nome: payload.nome,
      perfis: payload.perfis,
      permissoes: payload.permissoes,
      permissoes_negadas: payload.permissoes_negadas ?? []
    };

    next();
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      throw new AppError("TOKEN_EXPIRED", status.UNAUTHORIZED);
    }

    if (error instanceof JsonWebTokenError) {
      throw new AppError("TOKEN_INVALID", status.UNAUTHORIZED);
    }

    throw new AppError("AUTH_ERROR", status.UNAUTHORIZED);
  }
}
