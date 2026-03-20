import VendedorEntity from "../entity/vendedor.entity";

export default interface VendedorRepository {
  listar(): Promise<VendedorEntity[]>;
  getById(id: number): Promise<VendedorEntity | null>;
  getByCodigoExterno(codigoExterno: string): Promise<VendedorEntity | null>;
  insert(entity: VendedorEntity): Promise<VendedorEntity>;
  update(id: number, entity: VendedorEntity): Promise<VendedorEntity>;
  inativar(id: number): Promise<void>;
}
