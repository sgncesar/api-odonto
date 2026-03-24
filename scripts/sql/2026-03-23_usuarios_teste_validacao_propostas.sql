UPDATE public.usuarios
SET operador = TRUE,
    supervisor = TRUE,
    updated_at = NOW()
WHERE email = 'admin@carteiraodonto.local';

WITH supervisor_upsert AS (
  INSERT INTO public.usuarios (nome, email, senha_hash, ativo, adesionista, operador, supervisor, supervisor_usuario_id, created_at, updated_at)
  SELECT 'Supervisor Validacao', 'supervisor.validacao@carteiraodonto.local', '$2b$10$0vlZyP15EY0GpJeGJBDAZOZWm23Z83Mv96GsUgx2FTYISFcNFTz8K', TRUE, FALSE, FALSE, TRUE, NULL, NOW(), NOW()
  WHERE NOT EXISTS (SELECT 1 FROM public.usuarios WHERE email = 'supervisor.validacao@carteiraodonto.local')
  RETURNING id
),
supervisor_id AS (
  SELECT id FROM supervisor_upsert
  UNION ALL
  SELECT id FROM public.usuarios WHERE email = 'supervisor.validacao@carteiraodonto.local'
  LIMIT 1
),
operador_upsert AS (
  INSERT INTO public.usuarios (nome, email, senha_hash, ativo, adesionista, operador, supervisor, supervisor_usuario_id, created_at, updated_at)
  SELECT 'Operador Carteira', 'operador.carteira@carteiraodonto.local', '$2b$10$0vlZyP15EY0GpJeGJBDAZOZWm23Z83Mv96GsUgx2FTYISFcNFTz8K', TRUE, FALSE, TRUE, FALSE, (SELECT id FROM supervisor_id), NOW(), NOW()
  WHERE NOT EXISTS (SELECT 1 FROM public.usuarios WHERE email = 'operador.carteira@carteiraodonto.local')
  RETURNING id
),
auditor_upsert AS (
  INSERT INTO public.usuarios (nome, email, senha_hash, ativo, adesionista, operador, supervisor, supervisor_usuario_id, created_at, updated_at)
  SELECT 'Auditor Propostas', 'auditor.propostas@carteiraodonto.local', '$2b$10$0vlZyP15EY0GpJeGJBDAZOZWm23Z83Mv96GsUgx2FTYISFcNFTz8K', TRUE, FALSE, TRUE, FALSE, (SELECT id FROM supervisor_id), NOW(), NOW()
  WHERE NOT EXISTS (SELECT 1 FROM public.usuarios WHERE email = 'auditor.propostas@carteiraodonto.local')
  RETURNING id
)
INSERT INTO public.usuarios_perfis (usuario_id, perfil_id)
SELECT u.id, p.perfil_id
FROM (
  SELECT id, 2 AS perfil_id FROM supervisor_id
  UNION ALL
  SELECT id, 3 AS perfil_id FROM public.usuarios WHERE email = 'operador.carteira@carteiraodonto.local'
  UNION ALL
  SELECT id, 6 AS perfil_id FROM public.usuarios WHERE email = 'auditor.propostas@carteiraodonto.local'
) p
JOIN public.usuarios u ON u.id = p.id
ON CONFLICT (usuario_id, perfil_id) DO NOTHING;
