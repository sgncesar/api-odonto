import "dotenv/config";
import bcrypt from "bcryptjs";
import { pgPool } from "../../config/database.pg";

async function seedAdmin() {
  const client = await pgPool.connect();

  try {
    await client.query("BEGIN");

    const email = "admin@carteiraodonto.local";
    const senhaHash = await bcrypt.hash("123456", 10);

    const usuario = await client.query(
      `
      INSERT INTO public.usuarios (nome, email, senha_hash, ativo)
      VALUES ($1, $2, $3, TRUE)
      ON CONFLICT (email)
      DO UPDATE SET nome = EXCLUDED.nome
      RETURNING id
      `,
      ["Administrador", email, senhaHash]
    );

    const perfil = await client.query(
      `
      SELECT id
      FROM public.perfis
      WHERE nome = 'ADMIN'
      LIMIT 1
      `
    );

    if (perfil.rows[0]) {
      await client.query(
        `
        INSERT INTO public.usuarios_perfis (usuario_id, perfil_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING
        `,
        [usuario.rows[0].id, perfil.rows[0].id]
      );
    }

    await client.query("COMMIT");
    console.log("Seed admin concluida.");
    console.log("email:", email);
    console.log("senha:", "123456");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pgPool.end();
  }
}

seedAdmin().catch((error) => {
  console.error(error);
  process.exit(1);
});
