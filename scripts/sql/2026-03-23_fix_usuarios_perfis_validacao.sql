INSERT INTO public.usuarios_perfis (usuario_id, perfil_id)
SELECT u.id, p.id
FROM public.usuarios u
JOIN public.perfis p ON p.nome = 'GESTOR_CARTEIRA'
WHERE u.email = 'supervisor.validacao@carteiraodonto.local'
ON CONFLICT (usuario_id, perfil_id) DO NOTHING;

INSERT INTO public.usuarios_perfis (usuario_id, perfil_id)
SELECT u.id, p.id
FROM public.usuarios u
JOIN public.perfis p ON p.nome = 'ATENDIMENTO'
WHERE u.email = 'operador.carteira@carteiraodonto.local'
ON CONFLICT (usuario_id, perfil_id) DO NOTHING;

INSERT INTO public.usuarios_perfis (usuario_id, perfil_id)
SELECT u.id, p.id
FROM public.usuarios u
JOIN public.perfis p ON p.nome = 'AUDITOR'
WHERE u.email = 'auditor.propostas@carteiraodonto.local'
ON CONFLICT (usuario_id, perfil_id) DO NOTHING;
