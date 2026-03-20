"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const refresh_token_entity_1 = __importDefault(require("../../../domain/entity/refresh.token.entity"));
class RefreshTokenDbRepository {
    constructor(pool) {
        this.pool = pool;
    }
    async getByToken(token) {
        const { rows } = await this.pool.query("SELECT * FROM public.refresh_tokens WHERE token = $1", [token]);
        return rows[0] ? new refresh_token_entity_1.default(rows[0]) : null;
    }
    async insert(entity) {
        await this.pool.query(`
      INSERT INTO public.refresh_tokens (usuario_id, token, expires_at)
      VALUES ($1, $2, $3)
      `, [entity.props.usuario_id, entity.props.token, entity.props.expires_at]);
    }
    async deleteByToken(token) {
        await this.pool.query("DELETE FROM public.refresh_tokens WHERE token = $1", [token]);
    }
}
exports.default = RefreshTokenDbRepository;
