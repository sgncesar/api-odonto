export interface ImportarProcedimentosInput {
  nomeArquivo: string;
  arquivoBase64: string;
  limiteRegistros?: number;
}

export interface PreviewImportacaoProcedimentosItem {
  gto: string;
  codigoUsuario: string;
  usuario: string;
  dataRealizacao: string;
  procedimento: string;
  valorPago: number;
  acao: "IMPORTAR" | "IGNORAR";
  motivo: string;
}

export interface PreviewImportacaoProcedimentosOutput {
  nomeArquivo: string;
  registrosLidos: number;
  linhasConsideradas: number;
  importar: number;
  ignorar: number;
  itens: PreviewImportacaoProcedimentosItem[];
}

export interface ImportarProcedimentosOutput {
  nomeArquivo: string;
  registrosLidos: number;
  registrosProcessados: number;
  tratamentosImportados: number;
  duplicadosIgnorados: number;
  semClienteIgnorados: number;
  erros: string[];
}
