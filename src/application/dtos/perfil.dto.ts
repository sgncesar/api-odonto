export interface SalvarPerfilInput {
  nome: string;
  descricao?: string | null;
  ativo?: boolean;
  permissaoIds?: number[];
}

export interface PerfilOutput {
  id: number;
  nome: string;
  descricao: string | null;
  ativo: boolean;
  createdAt: string | null;
  permissaoIds: number[];
  permissoes: Array<{
    id: number;
    codigo: string;
    descricao: string;
  }>;
}
