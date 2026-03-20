export interface BuscarAssociadoS4EInput {
  incluirDependentes?: number;
  tipo?: number;
  id?: number;
  nome?: string;
  cpf?: string;
  empresa?: string;
  carteira?: string;
  size?: number;
  page?: number;
}

export interface BuscarMensalidadesS4EInput {
  clienteId: number;
}
