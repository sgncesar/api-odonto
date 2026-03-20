export interface S4EMensalidadeCacheInput {
  cliente_id?: number | null;
  s4e_associado_id?: number | null;
  competencia?: Date | null;
  vencimento?: Date | null;
  valor: number;
  status?: string | null;
  linha_digitavel?: string | null;
  payload: unknown;
}

export default interface S4EMensalidadeCacheRepository {
  replaceByCliente(clienteId: number, items: S4EMensalidadeCacheInput[]): Promise<void>;
  listarPorCliente(clienteId: number): Promise<S4EMensalidadeCacheInput[]>;
}
