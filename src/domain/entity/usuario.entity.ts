export interface UsuarioProps {
  id?: number;
  nome: string;
  email: string;
  senha_hash: string;
  ativo?: boolean;
  adesionista?: boolean;
  ultimo_login_em?: Date | null;
  created_at?: Date;
  updated_at?: Date;
}

export default class UsuarioEntity {
  constructor(public readonly props: UsuarioProps) {}
}
