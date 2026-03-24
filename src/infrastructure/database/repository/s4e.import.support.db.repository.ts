import { Pool } from "pg";

export interface S4EImportEmpresaInput {
  codigoExterno: string;
  nomeFantasia: string;
  razaoSocial?: string | null;
}

export interface S4EImportVendedorInput {
  codigoExterno: string;
  nome: string;
}

export interface S4EImportPlanoInput {
  codigoExterno?: string | null;
  nome: string;
  valorTitular?: number;
}

export interface S4EImportEnderecoInput {
  clienteId: number;
  cep?: string | null;
  logradouro: string;
  numero?: string | null;
  complemento?: string | null;
  bairro?: string | null;
  municipio?: string | null;
  uf?: string | null;
}

export interface S4EImportContatoInput {
  clienteId: number;
  tipoCodigo: string;
  valor: string;
  principal?: boolean;
}

export default class S4EImportSupportDbRepository {
  constructor(private readonly pool: Pool) {}

  async getFormaPagamentoIdByCodigo(codigo: string): Promise<number | null> {
    const { rows } = await this.pool.query(
      `
      SELECT id
      FROM public.formas_pagamento
      WHERE UPPER(codigo) = $1
      LIMIT 1
      `,
      [codigo.trim().toUpperCase()]
    );

    return rows[0] ? Number(rows[0].id) : null;
  }

  async upsertEmpresa(input: S4EImportEmpresaInput): Promise<number> {
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.empresas_convenio (
        codigo_externo,
        nome_fantasia,
        razao_social,
        ativo
      ) VALUES ($1,$2,$3,TRUE)
      ON CONFLICT (codigo_externo)
      DO UPDATE SET
        nome_fantasia = EXCLUDED.nome_fantasia,
        razao_social = COALESCE(EXCLUDED.razao_social, public.empresas_convenio.razao_social),
        updated_at = NOW()
      RETURNING id
      `,
      [
        input.codigoExterno,
        input.nomeFantasia,
        input.razaoSocial ?? null
      ]
    );

    return Number(rows[0].id);
  }

  async upsertVendedor(input: S4EImportVendedorInput): Promise<number> {
    const { rows } = await this.pool.query(
      `
      INSERT INTO public.vendedores (
        codigo_externo,
        nome,
        tipo_vinculo,
        ativo
      ) VALUES ($1,$2,'EXTERNO',TRUE)
      ON CONFLICT (codigo_externo)
      DO UPDATE SET
        nome = EXCLUDED.nome,
        updated_at = NOW()
      RETURNING id
      `,
      [
        input.codigoExterno,
        input.nome
      ]
    );

    return Number(rows[0].id);
  }

  async getVendedorAtivoIdByNome(nome: string): Promise<number | null> {
    const normalized = nome.trim().toUpperCase();
    if (!normalized) return null;

    const { rows } = await this.pool.query(
      `
      SELECT id
      FROM public.vendedores
      WHERE UPPER(nome) = $1
        AND ativo = TRUE
      LIMIT 1
      `,
      [normalized]
    );

    return rows[0] ? Number(rows[0].id) : null;
  }

  async upsertPlano(input: S4EImportPlanoInput): Promise<number> {
    const codigoExterno = input.codigoExterno?.trim() || null;

    if (codigoExterno) {
      const { rows } = await this.pool.query(
        `
        INSERT INTO public.planos (
          codigo_externo,
          nome,
          modalidade,
          valor_titular,
          ativo
        ) VALUES ($1,$2,'LEGADO',$3,TRUE)
        ON CONFLICT (codigo_externo)
        DO UPDATE SET
          nome = COALESCE(NULLIF(public.planos.nome, ''), EXCLUDED.nome),
          valor_titular = CASE
            WHEN COALESCE(public.planos.valor_titular, 0) <= 0 AND EXCLUDED.valor_titular > 0 THEN EXCLUDED.valor_titular
            ELSE public.planos.valor_titular
          END,
          updated_at = NOW()
        RETURNING id
        `,
        [
          codigoExterno,
          input.nome,
          Number(input.valorTitular ?? 0)
        ]
      );

      return Number(rows[0].id);
    }

    const existente = await this.pool.query(
      `
      SELECT id
      FROM public.planos
      WHERE UPPER(nome) = $1
      LIMIT 1
      `,
      [input.nome.trim().toUpperCase()]
    );

    if (existente.rows[0]) {
      const planoId = Number(existente.rows[0].id);
      if (Number(input.valorTitular ?? 0) > 0) {
        await this.pool.query(
          `
          UPDATE public.planos
          SET valor_titular = CASE
                WHEN COALESCE(valor_titular, 0) <= 0 AND $1 > 0 THEN $1
                ELSE valor_titular
              END,
              updated_at = NOW()
          WHERE id = $2
            AND ($1 > 0)
          `,
          [Number(input.valorTitular ?? 0), planoId]
        );
      }
      return planoId;
    }

    const { rows } = await this.pool.query(
      `
      INSERT INTO public.planos (
        nome,
        modalidade,
        valor_titular,
        ativo
      ) VALUES ($1,'LEGADO',$2,TRUE)
      RETURNING id
      `,
      [
        input.nome,
        Number(input.valorTitular ?? 0)
      ]
    );

    return Number(rows[0].id);
  }

  async getUsuarioAtivoIdByNome(nome: string): Promise<number | null> {
    const normalized = nome.trim().toUpperCase();
    if (!normalized) return null;

    const { rows } = await this.pool.query(
      `
      SELECT id
      FROM public.usuarios
      WHERE UPPER(nome) = $1
        AND ativo = TRUE
      LIMIT 1
      `,
      [normalized]
    );

    return rows[0] ? Number(rows[0].id) : null;
  }

  async upsertClientePlanoAtual(input: {
    clienteId: number;
    planoId: number;
    dataInicio: Date | null;
    valorMensal: number;
    status?: string | null;
    origem?: string | null;
    adesionistaUsuarioId?: number | null;
    adesionistaNome?: string | null;
  }): Promise<void> {
    const client = await this.pool.connect();

    try {
      await client.query("BEGIN");

      await client.query(
        `
        UPDATE public.cliente_planos
        SET atual = FALSE,
            data_fim = COALESCE(data_fim, $2),
            updated_at = NOW()
        WHERE cliente_id = $1
          AND atual = TRUE
          AND (
            plano_id <> $3
            OR valor_mensal <> $4
            OR COALESCE(data_inicio, DATE '1900-01-01') <> COALESCE($2, DATE '1900-01-01')
          )
        `,
        [
          input.clienteId,
          input.dataInicio,
          input.planoId,
          Number(input.valorMensal ?? 0)
        ]
      );

      const existente = await client.query(
        `
        SELECT id
        FROM public.cliente_planos
        WHERE cliente_id = $1
          AND plano_id = $2
          AND atual = TRUE
        LIMIT 1
        `,
        [input.clienteId, input.planoId]
      );

      if (existente.rows[0]) {
        await client.query(
          `
          UPDATE public.cliente_planos
          SET
            data_inicio = COALESCE($1, data_inicio),
            valor_mensal = $2,
            status = $3,
            origem = $4,
            adesionista_usuario_id = $5,
            adesionista_nome = $6,
            updated_at = NOW()
          WHERE id = $7
          `,
          [
            input.dataInicio,
            Number(input.valorMensal ?? 0),
            String(input.status || "ATIVO").trim().toUpperCase(),
            String(input.origem || "MIGRACAO").trim().toUpperCase(),
            input.adesionistaUsuarioId ?? null,
            input.adesionistaNome ?? null,
            Number(existente.rows[0].id)
          ]
        );
      } else {
        await client.query(
          `
          INSERT INTO public.cliente_planos (
            cliente_id,
            plano_id,
            origem,
            data_inicio,
            valor_mensal,
            status,
            atual,
            adesionista_usuario_id,
            adesionista_nome
          ) VALUES ($1,$2,$3,$4,$5,$6,TRUE,$7,$8)
          `,
          [
            input.clienteId,
            input.planoId,
            String(input.origem || "MIGRACAO").trim().toUpperCase(),
            input.dataInicio ?? new Date(),
            Number(input.valorMensal ?? 0),
            String(input.status || "ATIVO").trim().toUpperCase(),
            input.adesionistaUsuarioId ?? null,
            input.adesionistaNome ?? null
          ]
        );
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async replaceEnderecoPrincipal(input: S4EImportEnderecoInput): Promise<void> {
    await this.pool.query(
      `
      DELETE FROM public.clientes_enderecos
      WHERE cliente_id = $1
        AND principal = TRUE
      `,
      [input.clienteId]
    );

    await this.pool.query(
      `
      INSERT INTO public.clientes_enderecos (
        cliente_id,
        cep,
        logradouro,
        numero,
        complemento,
        bairro,
        municipio,
        uf,
        principal
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,TRUE)
      `,
      [
        input.clienteId,
        input.cep ?? null,
        input.logradouro,
        input.numero ?? null,
        input.complemento ?? null,
        input.bairro ?? null,
        input.municipio ?? null,
        input.uf ?? null
      ]
    );
  }

  async replaceContatos(clienteId: number, contatos: S4EImportContatoInput[]): Promise<void> {
    await this.pool.query(
      `DELETE FROM public.clientes_contatos WHERE cliente_id = $1`,
      [clienteId]
    );

    for (const contato of contatos) {
      const { rows } = await this.pool.query(
        `
        SELECT id
        FROM public.tipos_contato
        WHERE UPPER(codigo) = $1
        LIMIT 1
        `,
        [contato.tipoCodigo.trim().toUpperCase()]
      );

      if (!rows[0]) {
        continue;
      }

      await this.pool.query(
        `
        INSERT INTO public.clientes_contatos (
          cliente_id,
          tipo_contato_id,
          valor,
          principal
        ) VALUES ($1,$2,$3,$4)
        `,
        [
          clienteId,
          Number(rows[0].id),
          contato.valor,
          Boolean(contato.principal ?? false)
        ]
      );
    }
  }
}
