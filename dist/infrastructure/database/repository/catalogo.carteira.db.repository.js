"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CatalogoCarteiraDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listarBase() {
        const [vendedores, formasPagamento, empresasConvenio, reparticoes, regrasMigracao] = await Promise.all([
            this.pool.query(`
        SELECT id, codigo_externo AS codigo, nome, tipo_vinculo, ativo
        FROM public.vendedores
        ORDER BY nome
      `),
            this.pool.query(`
        SELECT id, codigo, descricao AS nome, ativo
        FROM public.formas_pagamento
        ORDER BY descricao
      `),
            this.pool.query(`
        SELECT id, codigo_externo AS codigo, nome_fantasia AS nome, ativo
        FROM public.empresas_convenio
        ORDER BY nome_fantasia
      `),
            this.pool.query(`
        SELECT id, codigo_externo AS codigo, nome, tipo, ativo
        FROM public.reparticoes
        ORDER BY nome
      `),
            this.pool.query(`
        SELECT id, NULL::varchar AS codigo, nome, ativo
        FROM public.regras_migracao
        ORDER BY nome
      `)
        ]);
        return {
            vendedores: vendedores.rows.map((row) => ({
                id: Number(row.id),
                codigo: row.codigo ?? null,
                nome: row.nome,
                extra: {
                    tipoVinculo: row.tipo_vinculo ?? null,
                    ativo: Boolean(row.ativo ?? true)
                }
            })),
            formasPagamento: formasPagamento.rows.map((row) => ({
                id: Number(row.id),
                codigo: row.codigo ?? null,
                nome: row.nome,
                extra: {
                    ativo: Boolean(row.ativo ?? true)
                }
            })),
            empresasConvenio: empresasConvenio.rows.map((row) => ({
                id: Number(row.id),
                codigo: row.codigo ?? null,
                nome: row.nome,
                extra: {
                    ativo: Boolean(row.ativo ?? true)
                }
            })),
            reparticoes: reparticoes.rows.map((row) => ({
                id: Number(row.id),
                codigo: row.codigo ?? null,
                nome: row.nome,
                extra: {
                    tipo: row.tipo ?? null,
                    ativo: Boolean(row.ativo ?? true)
                }
            })),
            regrasMigracao: regrasMigracao.rows.map((row) => ({
                id: Number(row.id),
                codigo: row.codigo ?? null,
                nome: row.nome,
                extra: {
                    ativo: Boolean(row.ativo ?? true)
                }
            }))
        };
    }
}
exports.default = CatalogoCarteiraDbRepository;
