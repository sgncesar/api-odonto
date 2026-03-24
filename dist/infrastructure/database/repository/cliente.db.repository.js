"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cliente_entity_1 = __importDefault(require("../../../domain/entity/cliente.entity"));
class ClienteDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async listar(filters = {}) {
        const conditions = [];
        const params = [];
        if (filters.q) {
            params.push(`%${filters.q.trim()}%`);
            conditions.push(`(
        c.nome ILIKE $${params.length}
        OR COALESCE(c.cpf, '') ILIKE $${params.length}
        OR COALESCE(c.numero_carteira, '') ILIKE $${params.length}
        OR COALESCE(c.matricula, '') ILIKE $${params.length}
      )`);
        }
        if (filters.vendedorId) {
            params.push(filters.vendedorId);
            conditions.push(`c.vendedor_id = $${params.length}`);
        }
        if (filters.empresaConvenioId) {
            params.push(filters.empresaConvenioId);
            conditions.push(`c.empresa_convenio_id = $${params.length}`);
        }
        if (filters.reparticaoId) {
            params.push(filters.reparticaoId);
            conditions.push(`c.reparticao_id = $${params.length}`);
        }
        if (filters.formaPagamentoId) {
            params.push(filters.formaPagamentoId);
            conditions.push(`c.forma_pagamento_id = $${params.length}`);
        }
        if (filters.semVendedor) {
            conditions.push(`c.vendedor_id IS NULL`);
        }
        if (filters.situacao) {
            params.push(filters.situacao.trim().toUpperCase());
            conditions.push(`c.situacao = $${params.length}`);
        }
        if (typeof filters.ativo === "boolean") {
            params.push(filters.ativo);
            conditions.push(`c.ativo = $${params.length}`);
        }
        const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
        const { rows } = await this.pool.query(`
      SELECT
        c.*,
        ec.nome_fantasia AS empresa_convenio_nome,
        r.nome AS reparticao_nome,
        v.nome AS vendedor_nome,
        fp.descricao AS forma_pagamento_descricao
      FROM public.clientes c
      LEFT JOIN public.empresas_convenio ec ON ec.id = c.empresa_convenio_id
      LEFT JOIN public.reparticoes r ON r.id = c.reparticao_id
      LEFT JOIN public.vendedores v ON v.id = c.vendedor_id
      LEFT JOIN public.formas_pagamento fp ON fp.id = c.forma_pagamento_id
      ${where}
      ORDER BY c.nome
      `, params);
        return rows.map((row) => new cliente_entity_1.default(row));
    }
    async getById(id) {
        const { rows } = await this.pool.query(`
      SELECT
        c.*,
        ec.nome_fantasia AS empresa_convenio_nome,
        r.nome AS reparticao_nome,
        v.nome AS vendedor_nome,
        fp.descricao AS forma_pagamento_descricao
      FROM public.clientes c
      LEFT JOIN public.empresas_convenio ec ON ec.id = c.empresa_convenio_id
      LEFT JOIN public.reparticoes r ON r.id = c.reparticao_id
      LEFT JOIN public.vendedores v ON v.id = c.vendedor_id
      LEFT JOIN public.formas_pagamento fp ON fp.id = c.forma_pagamento_id
      WHERE c.id = $1
      `, [id]);
        return rows[0] ? new cliente_entity_1.default(rows[0]) : null;
    }
    async getByCpf(cpf) {
        const { rows } = await this.pool.query(`SELECT * FROM public.clientes WHERE cpf = $1`, [cpf]);
        return rows[0] ? new cliente_entity_1.default(rows[0]) : null;
    }
    async getByCodigoExterno(codigoExterno) {
        const { rows } = await this.pool.query(`SELECT * FROM public.clientes WHERE codigo_externo = $1`, [codigoExterno]);
        return rows[0] ? new cliente_entity_1.default(rows[0]) : null;
    }
    async getByNumeroCarteira(numeroCarteira) {
        const { rows } = await this.pool.query(`SELECT * FROM public.clientes WHERE numero_carteira = $1`, [numeroCarteira]);
        return rows[0] ? new cliente_entity_1.default(rows[0]) : null;
    }
    async buscarPorNomeENascimento(nome, dataNascimento) {
        const normalizedName = String(nome || '').trim();
        if (!normalizedName)
            return null;
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.clientes
      WHERE UPPER(nome) = UPPER($1)
        AND ($2::date IS NULL OR data_nascimento = $2::date)
      ORDER BY id
      LIMIT 1
      `, [normalizedName, dataNascimento ? dataNascimento.toISOString().slice(0, 10) : null]);
        return rows[0] ? new cliente_entity_1.default(rows[0]) : null;
    }
    async insert(entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      INSERT INTO public.clientes (
        s4e_associado_id,
        codigo_externo,
        empresa_convenio_id,
        reparticao_id,
        vendedor_id,
        forma_pagamento_id,
        nome,
        cpf,
        rg,
        matricula,
        numero_carteira,
        data_nascimento,
        data_adesao,
        email_principal,
        telefone_principal,
        mensalidade_atual,
        situacao,
        observacoes,
        ativo
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
        $11,$12,$13,$14,$15,$16,$17,$18,$19
      )
      RETURNING *
      `, [
            p.s4e_associado_id ?? null,
            p.codigo_externo ?? null,
            p.empresa_convenio_id ?? null,
            p.reparticao_id ?? null,
            p.vendedor_id ?? null,
            p.forma_pagamento_id ?? null,
            p.nome,
            p.cpf ?? null,
            p.rg ?? null,
            p.matricula ?? null,
            p.numero_carteira ?? null,
            p.data_nascimento ?? null,
            p.data_adesao ?? null,
            p.email_principal ?? null,
            p.telefone_principal ?? null,
            p.mensalidade_atual ?? 0,
            p.situacao ?? "ATIVO",
            p.observacoes ?? null,
            p.ativo ?? true
        ]);
        return new cliente_entity_1.default(rows[0]);
    }
    async update(id, entity) {
        const p = entity.props;
        const { rows } = await this.pool.query(`
      UPDATE public.clientes
      SET
        s4e_associado_id = $1,
        codigo_externo = $2,
        empresa_convenio_id = $3,
        reparticao_id = $4,
        vendedor_id = $5,
        forma_pagamento_id = $6,
        nome = $7,
        cpf = $8,
        rg = $9,
        matricula = $10,
        numero_carteira = $11,
        data_nascimento = $12,
        data_adesao = $13,
        email_principal = $14,
        telefone_principal = $15,
        mensalidade_atual = $16,
        situacao = $17,
        observacoes = $18,
        ativo = $19,
        updated_at = NOW()
      WHERE id = $20
      RETURNING *
      `, [
            p.s4e_associado_id ?? null,
            p.codigo_externo ?? null,
            p.empresa_convenio_id ?? null,
            p.reparticao_id ?? null,
            p.vendedor_id ?? null,
            p.forma_pagamento_id ?? null,
            p.nome,
            p.cpf ?? null,
            p.rg ?? null,
            p.matricula ?? null,
            p.numero_carteira ?? null,
            p.data_nascimento ?? null,
            p.data_adesao ?? null,
            p.email_principal ?? null,
            p.telefone_principal ?? null,
            p.mensalidade_atual ?? 0,
            p.situacao ?? "ATIVO",
            p.observacoes ?? null,
            p.ativo ?? true,
            id
        ]);
        return new cliente_entity_1.default(rows[0]);
    }
    async inativar(id) {
        await this.pool.query(`
      UPDATE public.clientes
      SET ativo = FALSE, updated_at = NOW()
      WHERE id = $1
      `, [id]);
    }
}
exports.default = ClienteDbRepository;
