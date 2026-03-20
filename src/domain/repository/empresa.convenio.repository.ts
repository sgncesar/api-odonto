import EmpresaConvenioEntity from "../entity/empresa.convenio.entity";

export default interface EmpresaConvenioRepository {
  listar(): Promise<EmpresaConvenioEntity[]>;
  getById(id: number): Promise<EmpresaConvenioEntity | null>;
  getByCodigoExterno(codigoExterno: string): Promise<EmpresaConvenioEntity | null>;
  insert(entity: EmpresaConvenioEntity): Promise<EmpresaConvenioEntity>;
  update(id: number, entity: EmpresaConvenioEntity): Promise<EmpresaConvenioEntity>;
  inativar(id: number): Promise<void>;
}
