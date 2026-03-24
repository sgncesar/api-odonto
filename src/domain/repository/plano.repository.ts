import PlanoEntity from "../entity/plano.entity";

export interface PlanoListFilters {
  q?: string;
  modalidade?: string;
  ativo?: boolean;
  s4eEmpresaId?: number;
}

export default interface PlanoRepository {
  listar(filters?: PlanoListFilters): Promise<PlanoEntity[]>;
  getById(id: number): Promise<PlanoEntity | null>;
  getByCodigoExterno(codigoExterno: string): Promise<PlanoEntity | null>;
  getByS4EPlanoId(s4ePlanoId: number): Promise<PlanoEntity | null>;
  insert(entity: PlanoEntity): Promise<PlanoEntity>;
  update(id: number, entity: PlanoEntity): Promise<PlanoEntity>;
  inativar(id: number): Promise<void>;
}
