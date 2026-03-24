import ClienteEntity from "../entity/cliente.entity";

export interface ClienteListFilters {
  q?: string;
  vendedorId?: number;
  empresaConvenioId?: number;
  reparticaoId?: number;
  formaPagamentoId?: number;
  semVendedor?: boolean;
  situacao?: string;
  ativo?: boolean;
}

export default interface ClienteRepository {
  listar(filters?: ClienteListFilters): Promise<ClienteEntity[]>;
  getById(id: number): Promise<ClienteEntity | null>;
  getByCpf(cpf: string): Promise<ClienteEntity | null>;
  getByCodigoExterno(codigoExterno: string): Promise<ClienteEntity | null>;
  getByNumeroCarteira(numeroCarteira: string): Promise<ClienteEntity | null>;
  buscarPorNomeENascimento(nome: string, dataNascimento: Date | null): Promise<ClienteEntity | null>;
  insert(entity: ClienteEntity): Promise<ClienteEntity>;
  update(id: number, entity: ClienteEntity): Promise<ClienteEntity>;
  inativar(id: number): Promise<void>;
}
