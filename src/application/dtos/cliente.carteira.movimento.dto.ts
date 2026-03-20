export interface CriarClientePagamentoInput {
  competencia?: string | null;
  dataPagamento?: string | null;
  valorCobrado?: number;
  valorPago?: number;
  status?: "PENDENTE" | "PAGO" | "ATRASADO" | "CANCELADO" | "NEGOCIADO";
  origem?: "INTERNO" | "S4E" | "IMPORTACAO" | "MANUAL";
  referenciaExterna?: string | null;
  observacao?: string | null;
}

export interface CriarClienteTratamentoInput {
  dependenteId?: number | null;
  dataAtendimento: string;
  descricao: string;
  categoria?: string | null;
  valorTabela?: number;
  valorCoberto?: number;
  valorCoparticipacao?: number;
  origem?: "INTERNO" | "S4E" | "IMPORTACAO" | "MANUAL";
}
