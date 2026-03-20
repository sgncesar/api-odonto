export interface SalvarUsuarioInput {
  nome: string;
  email: string;
  senha?: string | null;
  ativo?: boolean;
  adesionista?: boolean;
  perfilIds?: number[];
}

export interface UsuarioSegurancaOutput {
  id: number;
  nome: string;
  email: string;
  ativo: boolean;
  adesionista: boolean;
  ultimoLoginEm: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  perfis: string[];
  perfilIds: number[];
}
