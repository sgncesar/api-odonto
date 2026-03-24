export interface UsuarioProps {
  id?: number;
  nome: string;
  email: string;
  senha_hash: string;
  ativo?: boolean;
  adesionista?: boolean;
  operador?: boolean;
  supervisor?: boolean;
  supervisor_usuario_id?: number | null;
  ultimo_login_em?: Date | null;
  created_at?: Date;
  updated_at?: Date;
}

export default class UsuarioEntity {
  constructor(public readonly props: UsuarioProps) {}
}
