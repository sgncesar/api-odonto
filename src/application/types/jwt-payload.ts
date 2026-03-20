export interface AuthJwtPayload {
  sub: number;
  email: string;
  nome: string;
  perfis: string[];
  permissoes: string[];
  permissoes_negadas?: string[];
  iat?: number;
  exp?: number;
}

export function isAuthJwtPayload(value: unknown): value is AuthJwtPayload {
  const payload = value as AuthJwtPayload | undefined;

  return Boolean(
    payload &&
    typeof payload.sub === "number" &&
    typeof payload.email === "string" &&
    typeof payload.nome === "string" &&
    Array.isArray(payload.perfis) &&
    Array.isArray(payload.permissoes)
  );
}
