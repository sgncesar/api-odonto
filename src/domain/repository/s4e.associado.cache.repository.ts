export interface S4EAssociadoCacheInput {
  cliente_id?: number | null;
  s4e_associado_id: number;
  cpf?: string | null;
  nome?: string | null;
  payload: unknown;
}

export interface S4EAssociadoCacheRecord {
  cliente_id: number | null;
  s4e_associado_id: number;
  cpf: string | null;
  nome: string | null;
  payload: unknown;
}

export default interface S4EAssociadoCacheRepository {
  upsert(data: S4EAssociadoCacheInput): Promise<void>;
  getByClienteId(clienteId: number): Promise<S4EAssociadoCacheRecord | null>;
}
