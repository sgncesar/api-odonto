import { Pool } from "pg";
import VendedorEntity from "../../../domain/entity/vendedor.entity";
import VendedorRepository from "../../../domain/repository/vendedor.repository";

export default class VendedorDbRepository implements VendedorRepository {
  constructor(private readonly pool: Pool) {}

  async listar(): Promise<VendedorEntity[]> {
    const { rows } = await this.pool.query("SELECT * FROM public.vendedores ORDER BY nome");
    return rows.map((row) => new VendedorEntity(row));
  }

  async getById(id: number): Promise<VendedorEntity | null> {
    const { rows } = await this.pool.query("SELECT * FROM public.vendedores WHERE id = $1", [id]);
    return rows[0] ? new VendedorEntity(rows[0]) : null;
  }

  async getByCodigoExterno(codigoExterno: string): Promise<VendedorEntity | null> {
    const { rows } = await this.pool.query("SELECT * FROM public.vendedores WHERE codigo_externo = $1", [codigoExterno]);
    return rows[0] ? new VendedorEntity(rows[0]) : null;
  }

  async insert(entity: VendedorEntity): Promise<VendedorEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.vendedores (codigo_externo, nome, email, telefone, tipo_vinculo, ativo)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *
      `,
      [p.codigo_externo ?? null, p.nome, p.email ?? null, p.telefone ?? null, p.tipo_vinculo ?? "EXTERNO", p.ativo !== false]
    );
    return new VendedorEntity(rows[0]);
  }

  async update(id: number, entity: VendedorEntity): Promise<VendedorEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      UPDATE public.vendedores
      SET codigo_externo = $2,
          nome = $3,
          email = $4,
          telefone = $5,
          tipo_vinculo = $6,
          ativo = $7,
          updated_at = NOW()
      WHERE id = $1
      RETURNING *
      `,
      [id, p.codigo_externo ?? null, p.nome, p.email ?? null, p.telefone ?? null, p.tipo_vinculo ?? "EXTERNO", p.ativo !== false]
    );
    return new VendedorEntity(rows[0]);
  }

  async inativar(id: number): Promise<void> {
    await this.pool.query("UPDATE public.vendedores SET ativo = FALSE, updated_at = NOW() WHERE id = $1", [id]);
  }
}
