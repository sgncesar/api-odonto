import { CatalogoCarteiraOutput } from "../dtos/catalogo.carteira.dto";
import CatalogoCarteiraDbRepository from "../../infrastructure/database/repository/catalogo.carteira.db.repository";

export default class CatalogoCarteiraService {
  constructor(private readonly repository: CatalogoCarteiraDbRepository) {}

  async listarBase(): Promise<CatalogoCarteiraOutput> {
    return this.repository.listarBase();
  }
}

