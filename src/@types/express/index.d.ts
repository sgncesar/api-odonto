import "express";

declare global {
  namespace Express {
    interface UserContext {
      id: number;
      email: string;
      nome: string;
      perfis: string[];
      permissoes: string[];
      permissoes_negadas: string[];
    }

    interface Request {
      user?: UserContext;
    }
  }
}

export {};
