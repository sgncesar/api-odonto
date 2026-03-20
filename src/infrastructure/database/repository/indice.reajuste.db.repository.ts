import { Pool } from "pg";
import IndiceReajusteEntity from "../../../domain/entity/indice.reajuste.entity";
import IndiceReajusteRepository, { IndiceReajusteListFilters } from "../../../domain/repository/indice.reajuste.repository";

export default class IndiceReajusteDbRepository implements IndiceReajusteRepository {
  constructor(private readonly pool: Pool) {}

  async listar(filters: IndiceReajusteListFilters = {}): Promise<IndiceReajusteEntity[]> {
    const conditions: string[] = [];
    const params: Array<string | number> = [];

    if (filters.indiceNome) {
      params.push(String(filters.indiceNome).trim().toUpperCase());
      conditions.push(`ir.indice_nome = $${params.length}`);
    }

    if (filters.ano) {
      params.push(Number(filters.ano));
      conditions.push(`ir.ano = $${params.length}`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const { rows } = await this.pool.query(
      `
      SELECT ir.*
      FROM public.indices_reajuste ir
      ${where}
      ORDER BY ir.periodo_inicio, ir.indice_nome
      `,
      params
    );

    return rows.map((row) => new IndiceReajusteEntity(row));
  }

  async getById(id: number): Promise<IndiceReajusteEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.indices_reajuste WHERE id = $1`,
      [id]
    );
    return rows[0] ? new IndiceReajusteEntity(rows[0]) : null;
  }

  async getByPeriodo(indiceNome: string, periodoInicio: Date, periodoFim: Date): Promise<IndiceReajusteEntity | null> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.indices_reajuste
      WHERE indice_nome = $1
        AND periodo_inicio = $2
        AND periodo_fim = $3
      `,
      [indiceNome, periodoInicio, periodoFim]
    );
    return rows[0] ? new IndiceReajusteEntity(rows[0]) : null;
  }

  async insert(entity: IndiceReajusteEntity): Promise<IndiceReajusteEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.indices_reajuste (
        indice_nome, ano, periodo_inicio, periodo_fim, percentual, origem, observacao
      ) VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
      `,
      [p.indice_nome, p.ano, p.periodo_inicio, p.periodo_fim, p.percentual, p.origem, p.observacao ?? null]
    );
    return new IndiceReajusteEntity(rows[0]);
  }

  async update(id: number, entity: IndiceReajusteEntity): Promise<IndiceReajusteEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      UPDATE public.indices_reajuste
      SET
        indice_nome = $1,
        ano = $2,
        periodo_inicio = $3,
        periodo_fim = $4,
        percentual = $5,
        origem = $6,
        observacao = $7
      WHERE id = $8
      RETURNING *
      `,
      [p.indice_nome, p.ano, p.periodo_inicio, p.periodo_fim, p.percentual, p.origem, p.observacao ?? null, id]
    );
    return new IndiceReajusteEntity(rows[0]);
  }
}
