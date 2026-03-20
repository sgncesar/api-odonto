export interface SalvarVendedorInput {
  codigoExterno?: string | null;
  nome: string;
  email?: string | null;
  telefone?: string | null;
  tipoVinculo?: string | null;
  ativo?: boolean;
}

export interface VendedorOutput {
  id: number;
  codigoExterno: string | null;
  nome: string;
  email: string | null;
  telefone: string | null;
  tipoVinculo: string;
  ativo: boolean;
}
