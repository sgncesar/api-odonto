import PlanoEntity from "../entity/plano.entity";

export interface PlanoListFilters {
  q?: string;
  modalidade?: string;
  ativo?: boolean;
}

export default interface PlanoRepository {
  listar(filters?: PlanoListFilters): Promise<PlanoEntity[]>;
  getById(id: number): Promise<PlanoEntity | null>;
  getByCodigoExterno(codigoExterno: string): Promise<PlanoEntity | null>;
  insert(entity: PlanoEntity): Promise<PlanoEntity>;
  update(id: number, entity: PlanoEntity): Promise<PlanoEntity>;
  inativar(id: number): Promise<void>;
}
