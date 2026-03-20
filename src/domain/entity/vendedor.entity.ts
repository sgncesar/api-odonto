export interface VendedorProps {
  id?: number;
  usuario_id?: number | null;
  codigo_externo?: string | null;
  nome: string;
  email?: string | null;
  telefone?: string | null;
  tipo_vinculo?: string;
  ativo?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export default class VendedorEntity {
  constructor(public readonly props: VendedorProps) {}
}
