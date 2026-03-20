"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const usuario_preferencia_mapper_1 = __importDefault(require("../../../application/mappers/usuario.preferencia.mapper"));
class UsuarioPreferenciaDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async getByUsuarioId(usuarioId) {
        const { rows } = await this.pool.query(`
      SELECT *
      FROM public.usuario_preferencias
      WHERE usuario_id = $1
      `, [usuarioId]);
        return rows[0] ? usuario_preferencia_mapper_1.default.toEntity(rows[0]) : null;
    }
    async upsert(entity) {
        const { rows } = await this.pool.query(`
      INSERT INTO public.usuario_preferencias (
        usuario_id,
        detalhe_variant_preferencia,
        created_at,
        updated_at
      )
      VALUES ($1, $2, NOW(), NOW())
      ON CONFLICT (usuario_id)
      DO UPDATE SET
        detalhe_variant_preferencia = EXCLUDED.detalhe_variant_preferencia,
        updated_at = NOW()
      RETURNING *
      `, [entity.props.usuarioId, entity.props.detalheVariantPreferencia]);
        return usuario_preferencia_mapper_1.default.toEntity(rows[0]);
    }
}
exports.default = UsuarioPreferenciaDbRepository;
