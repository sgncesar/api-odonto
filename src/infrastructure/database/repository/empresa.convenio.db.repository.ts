import { Pool } from "pg";
import EmpresaConvenioEntity from "../../../domain/entity/empresa.convenio.entity";
import EmpresaConvenioRepository from "../../../domain/repository/empresa.convenio.repository";

export default class EmpresaConvenioDbRepository implements EmpresaConvenioRepository {
  constructor(private readonly pool: Pool) {}

  async listar(): Promise<EmpresaConvenioEntity[]> {
    const { rows } = await this.pool.query("SELECT * FROM public.empresas_convenio ORDER BY nome_fantasia");
    return rows.map((row) => new EmpresaConvenioEntity(row));
  }

  async getById(id: number): Promise<EmpresaConvenioEntity | null> {
    const { rows } = await this.pool.query("SELECT * FROM public.empresas_convenio WHERE id = $1", [id]);
    return rows[0] ? new EmpresaConvenioEntity(rows[0]) : null;
  }

  async getByCodigoExterno(codigoExterno: string): Promise<EmpresaConvenioEntity | null> {
    const { rows } = await this.pool.query("SELECT * FROM public.empresas_convenio WHERE codigo_externo = $1", [codigoExterno]);
    return rows[0] ? new EmpresaConvenioEntity(rows[0]) : null;
  }

  async insert(entity: EmpresaConvenioEntity): Promise<EmpresaConvenioEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.empresas_convenio (reparticao_id, codigo_externo, nome_fantasia, razao_social, cnpj, ativo)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *
      `,
      [p.reparticao_id ?? null, p.codigo_externo ?? null, p.nome_fantasia, p.razao_social ?? null, p.cnpj ?? null, p.ativo !== false]
    );
    return new EmpresaConvenioEntity(rows[0]);
  }

  async update(id: number, entity: EmpresaConvenioEntity): Promise<EmpresaConvenioEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      UPDATE public.empresas_convenio
      SET reparticao_id = $2,
          codigo_externo = $3,
          nome_fantasia = $4,
          razao_social = $5,
          cnpj = $6,
          ativo = $7,
          updated_at = NOW()
      WHERE id = $1
      RETURNING *
      `,
      [id, p.reparticao_id ?? null, p.codigo_externo ?? null, p.nome_fantasia, p.razao_social ?? null, p.cnpj ?? null, p.ativo !== false]
    );
    return new EmpresaConvenioEntity(rows[0]);
  }

  async inativar(id: number): Promise<void> {
    await this.pool.query("UPDATE public.empresas_convenio SET ativo = FALSE, updated_at = NOW() WHERE id = $1", [id]);
  }
}
