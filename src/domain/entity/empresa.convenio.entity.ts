export interface EmpresaConvenioProps {
  id?: number;
  reparticao_id?: number | null;
  codigo_externo?: string | null;
  nome_fantasia: string;
  razao_social?: string | null;
  cnpj?: string | null;
  ativo?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export default class EmpresaConvenioEntity {
  constructor(public readonly props: EmpresaConvenioProps) {}
}
