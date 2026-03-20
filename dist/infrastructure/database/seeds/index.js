"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const database_pg_1 = require("../../config/database.pg");
async function seedAdmin() {
    const client = await database_pg_1.pgPool.connect();
    try {
        await client.query("BEGIN");
        const email = "admin@carteiraodonto.local";
        const senhaHash = await bcryptjs_1.default.hash("123456", 10);
        const usuario = await client.query(`
      INSERT INTO public.usuarios (nome, email, senha_hash, ativo)
      VALUES ($1, $2, $3, TRUE)
      ON CONFLICT (email)
      DO UPDATE SET nome = EXCLUDED.nome
      RETURNING id
      `, ["Administrador", email, senhaHash]);
        const perfil = await client.query(`
      SELECT id
      FROM public.perfis
      WHERE nome = 'ADMIN'
      LIMIT 1
      `);
        if (perfil.rows[0]) {
            await client.query(`
        INSERT INTO public.usuarios_perfis (usuario_id, perfil_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING
        `, [usuario.rows[0].id, perfil.rows[0].id]);
        }
        await client.query("COMMIT");
        console.log("Seed admin concluida.");
        console.log("email:", email);
        console.log("senha:", "123456");
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
        await database_pg_1.pgPool.end();
    }
}
seedAdmin().catch((error) => {
    console.error(error);
    process.exit(1);
});
