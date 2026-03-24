WITH carteira AS (
  SELECT id FROM public.menus WHERE titulo = 'Carteira' AND parent_id IS NULL ORDER BY id LIMIT 1
),
menu_upsert AS (
  INSERT INTO public.menus (parent_id, titulo, rota, icon, ordem, tipo, ativo)
  SELECT carteira.id, 'Importacao Procedimentos', 'src/carteira/procedimentos/importacao.html', 'solar:clipboard-text-bold-duotone', 40, 'ITEM', TRUE
  FROM carteira
  WHERE NOT EXISTS (
    SELECT 1 FROM public.menus WHERE rota = 'src/carteira/procedimentos/importacao.html'
  )
  RETURNING id
),
menu_target AS (
  SELECT id FROM menu_upsert
  UNION ALL
  SELECT id FROM public.menus WHERE rota = 'src/carteira/procedimentos/importacao.html'
),
permissao_target AS (
  SELECT id FROM public.permissoes WHERE codigo = 'CARTEIRA_CLIENTE_IMPORTAR_S4E' LIMIT 1
)
INSERT INTO public.menu_permissoes (menu_id, permissao_id)
SELECT mt.id, pt.id
FROM menu_target mt
CROSS JOIN permissao_target pt
WHERE NOT EXISTS (
  SELECT 1 FROM public.menu_permissoes mp WHERE mp.menu_id = mt.id AND mp.permissao_id = pt.id
);
