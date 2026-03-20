WITH parent_menu AS (
  SELECT id
  FROM public.menus
  WHERE parent_id IS NULL
    AND titulo = 'Carteira'
  LIMIT 1
),
inserted_menu AS (
  INSERT INTO public.menus (parent_id, titulo, rota, icon, ordem, tipo, ativo)
  SELECT
    parent_menu.id,
    'Importacao S4E',
    'src/carteira/s4e/importacao.html',
    'solar:cloud-upload-bold-duotone',
    2,
    'ITEM',
    TRUE
  FROM parent_menu
  WHERE NOT EXISTS (
    SELECT 1
    FROM public.menus m
    WHERE m.parent_id = parent_menu.id
      AND m.titulo = 'Importacao S4E'
  )
  RETURNING id
),
resolved_menu AS (
  SELECT id
  FROM inserted_menu
  UNION ALL
  SELECT m.id
  FROM public.menus m
  JOIN parent_menu pm ON pm.id = m.parent_id
  WHERE m.titulo = 'Importacao S4E'
  LIMIT 1
),
target_permission AS (
  SELECT id
  FROM public.permissoes
  WHERE codigo = 'CARTEIRA_CLIENTE_IMPORTAR_S4E'
  LIMIT 1
)
INSERT INTO public.menu_permissoes (menu_id, permissao_id)
SELECT rm.id, tp.id
FROM resolved_menu rm
CROSS JOIN target_permission tp
WHERE NOT EXISTS (
  SELECT 1
  FROM public.menu_permissoes mp
  WHERE mp.menu_id = rm.id
    AND mp.permissao_id = tp.id
);
