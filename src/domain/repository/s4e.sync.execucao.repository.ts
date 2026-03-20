export interface S4ESyncExecucaoInput {
  proposta_migracao_id?: number | null;
  tipo: "BUSCA_ASSOCIADO" | "MENSALIDADES" | "HISTORICO" | "NOVO_USUARIO" | "NOVO_DEPENDENTE" | "OUTRO";
  chave_busca?: string | null;
  status: "PENDENTE" | "SUCESSO" | "ERRO";
  request_payload?: unknown;
  response_payload?: unknown;
  http_status?: number | null;
  erro?: string | null;
  usuario_id?: number | null;
}

export default interface S4ESyncExecucaoRepository {
  insert(data: S4ESyncExecucaoInput): Promise<void>;
}
