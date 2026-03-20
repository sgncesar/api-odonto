export interface CatalogoBaseItemDTO {
  id: number;
  codigo: string | null;
  nome: string;
  extra?: Record<string, unknown>;
}

export interface CatalogoCarteiraOutput {
  vendedores: CatalogoBaseItemDTO[];
  formasPagamento: CatalogoBaseItemDTO[];
  empresasConvenio: CatalogoBaseItemDTO[];
  reparticoes: CatalogoBaseItemDTO[];
  regrasMigracao: CatalogoBaseItemDTO[];
}

