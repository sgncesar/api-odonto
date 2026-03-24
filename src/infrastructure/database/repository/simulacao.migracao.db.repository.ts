import { Pool } from "pg";
import SimulacaoMigracaoEntity from "../../../domain/entity/simulacao.migracao.entity";
import SimulacaoMigracaoItemEntity from "../../../domain/entity/simulacao.migracao.item.entity";
import SimulacaoMigracaoRepository from "../../../domain/repository/simulacao.migracao.repository";

export default class SimulacaoMigracaoDbRepository implements SimulacaoMigracaoRepository {
  constructor(private readonly pool: Pool) {}

  async listar(): Promise<SimulacaoMigracaoEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.simulacoes_migracao
      ORDER BY created_at DESC, id DESC
      `
    );

    return rows.map((row) => new SimulacaoMigracaoEntity(row));
  }

  async listarPorClienteId(clienteId: number): Promise<SimulacaoMigracaoEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.simulacoes_migracao
      WHERE cliente_id = $1
      ORDER BY created_at DESC, id DESC
      `,
      [clienteId]
    );

    return rows.map((row) => new SimulacaoMigracaoEntity(row));
  }

  async getById(id: number): Promise<SimulacaoMigracaoEntity | null> {
    const { rows } = await this.pool.query(
      `SELECT * FROM public.simulacoes_migracao WHERE id = $1`,
      [id]
    );
    return rows[0] ? new SimulacaoMigracaoEntity(rows[0]) : null;
  }

  async listarItens(simulacaoId: number): Promise<SimulacaoMigracaoItemEntity[]> {
    const { rows } = await this.pool.query(
      `
      SELECT *
      FROM public.simulacoes_migracao_itens
      WHERE simulacao_id = $1
      ORDER BY ordem, id
      `,
      [simulacaoId]
    );

    return rows.map((row) => new SimulacaoMigracaoItemEntity(row));
  }

  async insert(entity: SimulacaoMigracaoEntity): Promise<SimulacaoMigracaoEntity> {
    const p = entity.props;
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.simulacoes_migracao (
        cliente_id,
        regra_migracao_id,
        plano_atual_id,
        plano_sugerido_id,
        indice_nome,
        valor_mensalidade_atual,
        valor_mensalidade_corrigida,
        valor_mensalidade_sugerida,
        diferenca_absoluta,
        diferenca_percentual,
        cashback_estimado,
        indicacao_estimado,
        status,
        payload_calculo,
        criado_por_usuario_id
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15
      )
      RETURNING *
      `,
      [
        p.cliente_id,
        p.regra_migracao_id ?? null,
        p.plano_atual_id ?? null,
        p.plano_sugerido_id ?? null,
        p.indice_nome,
        p.valor_mensalidade_atual,
        p.valor_mensalidade_corrigida,
        p.valor_mensalidade_sugerida,
        p.diferenca_absoluta,
        p.diferenca_percentual,
        p.cashback_estimado ?? 0,
        p.indicacao_estimado ?? 0,
        p.status ?? "RASCUNHO",
        p.payload_calculo ? JSON.stringify(p.payload_calculo) : null,
        p.criado_por_usuario_id ?? null
      ]
    );

    return new SimulacaoMigracaoEntity(rows[0]);
  }

  async insertItens(items: SimulacaoMigracaoItemEntity[]): Promise<void> {
    for (const item of items) {
      const p = item.props;
      await this.pool.query(
        `
        INSERT INTO public.simulacoes_migracao_itens (
          simulacao_id,
          tipo_item,
          referencia,
          descricao,
          valor_base,
          percentual,
          valor_resultante,
          ordem
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        `,
        [
          p.simulacao_id,
          p.tipo_item,
          p.referencia ?? null,
          p.descricao,
          p.valor_base ?? 0,
          p.percentual ?? null,
          p.valor_resultante ?? 0,
          p.ordem ?? 0
        ]
      );
    }
  }

  async atualizarStatus(
    id: number,
    status: string,
    aprovadoPorUsuarioId?: number | null
  ): Promise<SimulacaoMigracaoEntity> {
    const { rows } = await this.pool.query(
      `
      UPDATE public.simulacoes_migracao
      SET
        status = $1,
        aprovado_por_usuario_id = CASE WHEN $2::bigint IS NULL THEN aprovado_por_usuario_id ELSE $2 END,
        aprovado_em = CASE WHEN $2::bigint IS NULL THEN aprovado_em ELSE NOW() END,
        updated_at = NOW()
      WHERE id = $3
      RETURNING *
      `,
      [status, aprovadoPorUsuarioId ?? null, id]
    );

    return new SimulacaoMigracaoEntity(rows[0]);
  }
  async excluir(id: number): Promise<void> {
    await this.pool.query(
      `
      DELETE FROM public.simulacoes_migracao
      WHERE id = $1
      `,
      [id]
    );
  }

}
