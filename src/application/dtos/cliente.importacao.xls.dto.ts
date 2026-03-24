export interface ImportarClientesXlsInput {
  nomeArquivo: string;
  arquivoBase64: string;
  limiteRegistros?: number;
}

export interface PreviewImportacaoClientesXlsItem {
  codigo: string;
  usuario: string;
  parentesco: string;
  empresa: string;
  vendedor: string;
  plano: string;
  valor: number;
  acao: "CRIAR" | "ATUALIZAR" | "IGNORAR";
  motivo: string;
}

export interface PreviewImportacaoClientesXlsOutput {
  nomeArquivo: string;
  registrosLidos: number;
  linhasConsideradas: number;
  criar: number;
  atualizar: number;
  ignorar: number;
  planosIdentificados: number;
  itens: PreviewImportacaoClientesXlsItem[];
}

export interface ImportarClientesXlsOutput {
  nomeArquivo: string;
  registrosLidos: number;
  registrosProcessados: number;
  clientesCriados: number;
  clientesAtualizados: number;
  dependentesCriados: number;
  dependentesAtualizados: number;
  duplicadosIgnorados: number;
  planosCatalogados: number;
  erros: string[];
}
