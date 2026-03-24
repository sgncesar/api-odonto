import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import {
  SalvarComissaoVendedorInput,
  SalvarMetaOperacionalInput,
  SalvarPremiacaoVendedorInput
} from "../dtos/performance.operacional.dto";
import PerformanceOperacionalDbRepository from "../../infrastructure/database/repository/performance.operacional.db.repository";

const isDate = (value?: string) => !!value && /^\d{4}-\d{2}-\d{2}$/.test(value);

export default class PerformanceOperacionalService {
  constructor(private readonly repository: PerformanceOperacionalDbRepository) {}

  async resumo(competencia?: string) {
    return this.repository.resumo(competencia);
  }

  async salvarMeta(input: SalvarMetaOperacionalInput) {
    if (!Number.isInteger(Number(input.usuarioId)) || Number(input.usuarioId) <= 0) {
      throw new AppError("Usuario da meta e obrigatorio", status.BAD_REQUEST);
    }
    if (!isDate(input.competencia)) {
      throw new AppError("Competencia da meta deve estar no formato YYYY-MM-DD", status.BAD_REQUEST);
    }
    return this.repository.salvarMeta(input);
  }

  async salvarComissao(input: SalvarComissaoVendedorInput) {
    if (!Number.isInteger(Number(input.vendedorId)) || Number(input.vendedorId) <= 0) {
      throw new AppError("Vendedor da comissao e obrigatorio", status.BAD_REQUEST);
    }
    if (!String(input.descricao || "").trim()) {
      throw new AppError("Descricao da comissao e obrigatoria", status.BAD_REQUEST);
    }
    if (!isDate(input.competencia)) {
      throw new AppError("Competencia da comissao deve estar no formato YYYY-MM-DD", status.BAD_REQUEST);
    }
    return this.repository.salvarComissao({
      ...input,
      descricao: String(input.descricao || "").trim(),
      status: String(input.status || "PENDENTE").trim().toUpperCase()
    });
  }

  async salvarPremiacao(input: SalvarPremiacaoVendedorInput) {
    if (!Number.isInteger(Number(input.vendedorId)) || Number(input.vendedorId) <= 0) {
      throw new AppError("Vendedor da premiacao e obrigatorio", status.BAD_REQUEST);
    }
    if (!String(input.titulo || "").trim()) {
      throw new AppError("Titulo da premiacao e obrigatorio", status.BAD_REQUEST);
    }
    if (!isDate(input.competencia)) {
      throw new AppError("Competencia da premiacao deve estar no formato YYYY-MM-DD", status.BAD_REQUEST);
    }
    return this.repository.salvarPremiacao({
      ...input,
      titulo: String(input.titulo || "").trim(),
      status: String(input.status || "PREVISTA").trim().toUpperCase()
    });
  }
}
