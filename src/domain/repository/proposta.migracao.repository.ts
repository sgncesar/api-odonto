import PropostaMigracaoAprovacaoEntity from "../entity/proposta.migracao.aprovacao.entity";
import PropostaMigracaoEntity from "../entity/proposta.migracao.entity";

export default interface PropostaMigracaoRepository {
  listar(): Promise<PropostaMigracaoEntity[]>;
  listarPorClienteId(clienteId: number): Promise<PropostaMigracaoEntity[]>;
  getById(id: number): Promise<PropostaMigracaoEntity | null>;
  getBySimulacaoId(simulacaoId: number): Promise<PropostaMigracaoEntity | null>;
  listarAprovacoes(propostaMigracaoId: number): Promise<PropostaMigracaoAprovacaoEntity[]>;
  insert(entity: PropostaMigracaoEntity): Promise<PropostaMigracaoEntity>;
  insertAprovacao(entity: PropostaMigracaoAprovacaoEntity): Promise<PropostaMigracaoAprovacaoEntity>;
  updateStatus(
    id: number,
    status: string,
    payload?: {
      aprovadoPorUsuarioId?: number | null;
      observacao?: string | null;
      documentoUrl?: string | null;
      usuarioResponsavelValidacaoId?: number | null;
      motivoPendencia?: string | null;
      observacaoValidacao?: string | null;
      checklistValidacao?: Record<string, unknown> | null;
      iniciarValidacao?: boolean;
      concluirValidacao?: boolean;
      limparPendencia?: boolean;
    }
  ): Promise<PropostaMigracaoEntity>;
  registrarEnvioS4E(
    id: number,
    payload: {
      status: string;
      payloadEnvio: unknown;
      payloadRetorno: unknown;
    }
  ): Promise<PropostaMigracaoEntity>;
  updateAprovacao(
    propostaMigracaoId: number,
    nivel: number,
    status: string,
    usuarioAcaoId?: number | null,
    observacao?: string | null
  ): Promise<void>;
  excluir(id: number): Promise<void>;
}
