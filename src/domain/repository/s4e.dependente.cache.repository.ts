export interface S4EDependenteCacheInput {
  dependente_id?: number | null;
  cliente_id?: number | null;
  s4e_dependente_id: number;
  cpf?: string | null;
  nome?: string | null;
  payload: unknown;
}

export default interface S4EDependenteCacheRepository {
  upsert(data: S4EDependenteCacheInput): Promise<void>;
}

