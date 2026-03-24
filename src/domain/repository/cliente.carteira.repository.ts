export interface ClientePlanoAtualRecord {
  cliente_id: number;
  plano_id: number;
  nome_plano: string;
  origem: string | null;
  status: string | null;
  data_inicio: Date | null;
  data_fim: Date | null;
  valor_mensal: number;
  adesionista_usuario_id: number | null;
  adesionista_nome: string | null;
}

export interface ClienteResumoCarteiraRecord {
  total_pago: number;
  total_tratamentos: number;
  quantidade_pagamentos: number;
  quantidade_tratamentos: number;
  ultimo_pagamento_em: Date | null;
  ultimo_tratamento_em: Date | null;
}

export interface ClienteHistoricoCarteiraRecord {
  referencia: string;
  total_pago: number;
  total_tratamentos: number;
}

export interface ClientePagamentoRecord {
  id: number;
  competencia: Date | null;
  data_pagamento: Date | null;
  valor_cobrado: number;
  valor_pago: number;
  status: string;
  origem: string;
  referencia_externa: string | null;
  observacao: string | null;
}

export interface ClientePagamentoInput {
  cliente_id: number;
  competencia: Date | null;
  data_pagamento: Date | null;
  valor_cobrado: number;
  valor_pago: number;
  status: string;
  origem: string;
  referencia_externa: string | null;
  observacao: string | null;
}

export interface ClienteTratamentoRecord {
  id: number;
  dependente_id: number | null;
  dependente_nome: string | null;
  data_atendimento: Date;
  descricao: string;
  categoria: string | null;
  valor_tabela: number;
  valor_coberto: number;
  valor_coparticipacao: number;
  origem: string;
}

export interface ClienteTratamentoInput {
  cliente_id: number;
  dependente_id: number | null;
  data_atendimento: Date;
  descricao: string;
  categoria: string | null;
  valor_tabela: number;
  valor_coberto: number;
  valor_coparticipacao: number;
  origem: string;
  referencia_externa?: string | null;
  payload?: Record<string, unknown> | null;
}

export interface ClienteEnderecoPrincipalRecord {
  cep: string | null;
  logradouro: string;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  municipio: string | null;
  uf: string | null;
}

export interface ClienteContatoRecord {
  tipo_contato_id: number;
  tipo_codigo: string;
  valor: string;
  principal: boolean;
}

export default interface ClienteCarteiraRepository {
  getPlanoAtual(clienteId: number): Promise<ClientePlanoAtualRecord | null>;
  getResumo(clienteId: number): Promise<ClienteResumoCarteiraRecord>;
  listarHistorico(clienteId: number): Promise<ClienteHistoricoCarteiraRecord[]>;
  listarPagamentos(clienteId: number, limit?: number): Promise<ClientePagamentoRecord[]>;
  listarTratamentos(clienteId: number, limit?: number): Promise<ClienteTratamentoRecord[]>;
  getEnderecoPrincipal(clienteId: number): Promise<ClienteEnderecoPrincipalRecord | null>;
  listarContatos(clienteId: number): Promise<ClienteContatoRecord[]>;
  insertPagamento(input: ClientePagamentoInput): Promise<ClientePagamentoRecord>;
  insertTratamento(input: ClienteTratamentoInput): Promise<ClienteTratamentoRecord>;
  hasTratamentoByReferenciaExterna(clienteId: number, referenciaExterna: string): Promise<boolean>;
}
