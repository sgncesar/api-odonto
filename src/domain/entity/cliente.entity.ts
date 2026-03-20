export interface ClienteProps {
  id?: number;
  s4e_associado_id?: number | null;
  codigo_externo?: string | null;
  empresa_convenio_id?: number | null;
  empresa_convenio_nome?: string | null;
  reparticao_id?: number | null;
  reparticao_nome?: string | null;
  vendedor_id?: number | null;
  vendedor_nome?: string | null;
  forma_pagamento_id?: number | null;
  forma_pagamento_descricao?: string | null;
  nome: string;
  cpf?: string | null;
  rg?: string | null;
  matricula?: string | null;
  numero_carteira?: string | null;
  data_nascimento?: Date | null;
  data_adesao?: Date | null;
  email_principal?: string | null;
  telefone_principal?: string | null;
  mensalidade_atual?: number;
  situacao?: string;
  observacoes?: string | null;
  ativo?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export default class ClienteEntity {
  constructor(public readonly props: ClienteProps) {}
}
