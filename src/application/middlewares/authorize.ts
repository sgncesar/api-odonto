import { NextFunction, Request, Response } from "express";
import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";

function normalize(list: string[] | undefined): string[] {
  return (list || []).map((item) => String(item || "").trim().toUpperCase()).filter(Boolean);
}

export default function authorize(permission: string) {
  const expected = String(permission || "").trim().toUpperCase();

  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError("Usuario nao autenticado", status.UNAUTHORIZED);
    }

    const perfis = normalize(req.user.perfis);
    const permissoes = normalize(req.user.permissoes);
    const permissoesNegadas = normalize(req.user.permissoes_negadas);

    if (permissoesNegadas.includes(expected)) {
      throw new AppError("Acesso negado", status.FORBIDDEN);
    }

    if (perfis.includes("ADMIN") || permissoes.includes("ADMIN_ACESSO_TOTAL")) {
      next();
      return;
    }

    if (!permissoes.includes(expected)) {
      throw new AppError("Acesso negado", status.FORBIDDEN);
    }

    next();
  };
}
