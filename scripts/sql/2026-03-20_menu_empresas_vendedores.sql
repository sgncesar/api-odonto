WITH configuracoes AS (
  SELECT id
  FROM public.menus
  WHERE parent_id IS NULL
    AND titulo = 'Configuracoes'
  LIMIT 1
),
menu_vendedores AS (
  INSERT INTO public.menus (parent_id, titulo, rota, icon, ordem, tipo, ativo)
  SELECT id, 'Vendedores', 'src/configuracoes/vendedores/vendedores.html', 'solar:users-group-rounded-bold-duotone', 3, 'ITEM', TRUE
  FROM configuracoes
  WHERE NOT EXISTS (
    SELECT 1 FROM public.menus m
    WHERE m.parent_id = configuracoes.id
      AND m.titulo = 'Vendedores'
  )
  RETURNING id
),
menu_empresas AS (
  INSERT INTO public.menus (parent_id, titulo, rota, icon, ordem, tipo, ativo)
  SELECT id, 'Empresas', 'src/configuracoes/empresas/empresas.html', 'solar:buildings-bold-duotone', 4, 'ITEM', TRUE
  FROM configuracoes
  WHERE NOT EXISTS (
    SELECT 1 FROM public.menus m
    WHERE m.parent_id = configuracoes.id
      AND m.titulo = 'Empresas'
  )
  RETURNING id
),
resolved AS (
  SELECT id, 'CARTEIRA_CLIENTE_LISTAR'::varchar AS codigo FROM menu_vendedores
  UNION ALL
  SELECT m.id, 'CARTEIRA_CLIENTE_LISTAR'::varchar AS codigo
  FROM public.menus m
  JOIN configuracoes c ON c.id = m.parent_id
  WHERE m.titulo = 'Vendedores'
  UNION ALL
  SELECT id, 'CARTEIRA_CLIENTE_LISTAR'::varchar AS codigo FROM menu_empresas
  UNION ALL
  SELECT m.id, 'CARTEIRA_CLIENTE_LISTAR'::varchar AS codigo
  FROM public.menus m
  JOIN configuracoes c ON c.id = m.parent_id
  WHERE m.titulo = 'Empresas'
),
permissoes_alvo AS (
  SELECT id, codigo
  FROM public.permissoes
  WHERE codigo = 'CARTEIRA_CLIENTE_LISTAR'
)
INSERT INTO public.menu_permissoes (menu_id, permissao_id)
SELECT DISTINCT r.id, p.id
FROM resolved r
JOIN permissoes_alvo p ON p.codigo = r.codigo
WHERE NOT EXISTS (
  SELECT 1
  FROM public.menu_permissoes mp
  WHERE mp.menu_id = r.id
    AND mp.permissao_id = p.id
);
