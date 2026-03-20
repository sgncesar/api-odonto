import { Pool } from "pg";
import DependenteEntity from "../../../domain/entity/dependente.entity";
import DependenteRepository from "../../../domain/repository/dependente.repository";

export default class DependenteDbRepository implements DependenteRepository {
  constructor(private readonly pool: Pool) {}

  async listarPorClienteId(clienteId: number): Promise<DependenteEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.dependentes
      WHERE cliente_id = $1
      ORDER BY nome
      `,
      [clienteId]
    );

    return rows.map((row) => new DependenteEntity(row));
  }

  async getById(id: number): Promise<DependenteEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.dependentes WHERE id = $1`,
      [id]
    );

    return rows[0] ? new DependenteEntity(rows[0]) : null;
  }

  async getByCpf(cpf: string): Promise<DependenteEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.dependentes WHERE cpf = $1`,
      [cpf]
    );

    return rows[0] ? new DependenteEntity(rows[0]) : null;
  }

  async getByCodigoExterno(codigoExterno: string): Promise<DependenteEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.dependentes WHERE codigo_externo = $1`,
      [codigoExterno]
    );

    return rows[0] ? new DependenteEntity(rows[0]) : null;
  }

  async getByS4EDependenteId(s4eDependenteId: number): Promise<DependenteEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.dependentes WHERE s4e_dependente_id = $1`,
      [s4eDependenteId]
    );

    return rows[0] ? new DependenteEntity(rows[0]) : null;
  }

  async insert(entity: DependenteEntity): Promise<DependenteEntity> {
    const p = entity.props;

    const { rows } = await this.pool.query(
      `
      INSERT INTO public.dependentes (
        cliente_id,
        s4e_dependente_id,
        codigo_externo,
        plano_id,
        nome,
        cpf,
        data_nascimento,
        sexo,
        grau_parentesco,
        numero_carteira,
        valor_plano,
        situacao,
        observacao,
        ativo
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14
      )
      RETURNING *
      `,
      [
        p.cliente_id,
        p.s4e_dependente_id ?? null,
        p.codigo_externo ?? null,
        p.plano_id ?? null,
        p.nome,
        p.cpf ?? null,
        p.data_nascimento ?? null,
        p.sexo ?? null,
        p.grau_parentesco ?? null,
        p.numero_carteira ?? null,
        p.valor_plano ?? 0,
        p.situacao ?? "ATIVO",
        p.observacao ?? null,
        p.ativo ?? true
      ]
    );

    return new DependenteEntity(rows[0]);
  }

  async update(id: number, entity: DependenteEntity): Promise<DependenteEntity> {
    const p = entity.props;

    const { rows } = await this.pool.query(
      `
      UPDATE public.dependentes
      SET
        cliente_id = $1,
        s4e_dependente_id = $2,
        codigo_externo = $3,
        plano_id = $4,
        nome = $5,
        cpf = $6,
        data_nascimento = $7,
        sexo = $8,
        grau_parentesco = $9,
        numero_carteira = $10,
        valor_plano = $11,
        situacao = $12,
        observacao = $13,
        ativo = $14,
        updated_at = NOW()
      WHERE id = $15
      RETURNING *
      `,
      [
        p.cliente_id,
        p.s4e_dependente_id ?? null,
        p.codigo_externo ?? null,
        p.plano_id ?? null,
        p.nome,
        p.cpf ?? null,
        p.data_nascimento ?? null,
        p.sexo ?? null,
        p.grau_parentesco ?? null,
        p.numero_carteira ?? null,
        p.valor_plano ?? 0,
        p.situacao ?? "ATIVO",
        p.observacao ?? null,
        p.ativo ?? true,
        id
      ]
    );

    return new DependenteEntity(rows[0]);
  }

  async inativar(id: number): Promise<void> {
    await this.pool.query(
      `
      UPDATE public.dependentes
      SET ativo = FALSE, updated_at = NOW()
      WHERE id = $1
      `,
      [id]
    );
  }
}
