import IndiceReajusteEntity from "../entity/indice.reajuste.entity";

export interface IndiceReajusteListFilters {
  indiceNome?: string;
  ano?: number;
}

export default interface IndiceReajusteRepository {
  listar(filters?: IndiceReajusteListFilters): Promise<IndiceReajusteEntity[]>;
  getById(id: number): Promise<IndiceReajusteEntity | null>;
  getByPeriodo(indiceNome: string, periodoInicio: Date, periodoFim: Date): Promise<IndiceReajusteEntity | null>;
  insert(entity: IndiceReajusteEntity): Promise<IndiceReajusteEntity>;
  update(id: number, entity: IndiceReajusteEntity): Promise<IndiceReajusteEntity>;
}
