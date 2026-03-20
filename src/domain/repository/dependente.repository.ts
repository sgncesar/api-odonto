import DependenteEntity from "../entity/dependente.entity";

export default interface DependenteRepository {
  listarPorClienteId(clienteId: number): Promise<DependenteEntity[]>;
  getById(id: number): Promise<DependenteEntity | null>;
  getByCpf(cpf: string): Promise<DependenteEntity | null>;
  getByCodigoExterno(codigoExterno: string): Promise<DependenteEntity | null>;
  getByS4EDependenteId(s4eDependenteId: number): Promise<DependenteEntity | null>;
  insert(entity: DependenteEntity): Promise<DependenteEntity>;
  update(id: number, entity: DependenteEntity): Promise<DependenteEntity>;
  inativar(id: number): Promise<void>;
}
