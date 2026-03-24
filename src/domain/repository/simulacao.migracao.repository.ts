import SimulacaoMigracaoEntity from "../entity/simulacao.migracao.entity";
import SimulacaoMigracaoItemEntity from "../entity/simulacao.migracao.item.entity";

export default interface SimulacaoMigracaoRepository {
  listar(): Promise<SimulacaoMigracaoEntity[]>;
  listarPorClienteId(clienteId: number): Promise<SimulacaoMigracaoEntity[]>;
  getById(id: number): Promise<SimulacaoMigracaoEntity | null>;
  listarItens(simulacaoId: number): Promise<SimulacaoMigracaoItemEntity[]>;
  insert(entity: SimulacaoMigracaoEntity): Promise<SimulacaoMigracaoEntity>;
  insertItens(items: SimulacaoMigracaoItemEntity[]): Promise<void>;
  atualizarStatus(
    id: number,
    status: string,
    aprovadoPorUsuarioId?: number | null
  ): Promise<SimulacaoMigracaoEntity>;
  excluir(id: number): Promise<void>;
}
