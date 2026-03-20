# Handoff Carteira Odonto

Data de consolidacao: 2026-03-20

Este arquivo resume o que foi construido, ajustado e validado no projeto `api/api-odonto` e no front `html/odonto`, para retomada em outro chat sem perder contexto.

## Contexto Geral

Projeto de carteira odontologica com:

- cadastro e operacao de clientes e dependentes
- simulacao de migracao
- proposta de migracao
- integracao com S4E
- importacao por S4E e por XLS/XLSX
- dashboard e relatorios de carteira
- cadastros-base operacionais

Banco homolog restaurado e usado:

- host: `192.168.101.24`
- porta: `5432`
- banco: `sgdb_carteiraodonto_hom_v01`
- usuario: `postgres`

## Ambiente e Configuracao

Arquivo `.env` em `/var/www/api/api-odonto/.env` com:

- `DB_HOST=192.168.101.24`
- `DB_PORT=5432`
- `DB_USER=postgres`
- `DB_PASSWORD=postgres`
- `DB_NAME=sgdb_carteiraodonto_hom_v01`
- `JWT_SECRET=odonto_hom_jwt_2026_local_secret_change_me`
- `JWT_EXPIRES_IN=15m`
- `REFRESH_TOKEN_EXPIRES_IN=7d`

Integracao S4E configurada para busca por GET:

- base usada: `https://idental.s4e.com.br/api/vendedor/buscaassociado`
- token informado pelo usuario e gravado no `.env`

Observacao:

- sempre que alterar `.env`, reiniciar a API

## Banco e Scripts Aplicados

Scripts relevantes criados/aplicados:

- `/var/www/api/api-odonto/scripts/sql/2026-03-19_carteira_operacional_base.sql`
- `/var/www/api/api-odonto/scripts/sql/2026-03-20_importacao_xls_base.sql`
- `/var/www/api/api-odonto/scripts/sql/2026-03-20_menu_importacao_s4e.sql`
- `/var/www/api/api-odonto/scripts/sql/2026-03-20_menu_importacao_xls.sql`

Estruturas adicionadas/evoluidas:

- `cliente_pagamentos`
- `cliente_tratamentos`
- suporte de cache/importacao S4E
- colunas de adesionista em `cliente_planos`
- coluna `usuarios.adesionista`
- menus e permissoes de importacao

## Backend Entregue

### 1. Carteira e detalhe enriquecido

Implementado:

- enriquecimento de `GET /clientes/:id/detalhe`
- resumo financeiro
- historico
- plano atual
- pagamentos
- tratamentos
- nomes de vendedor, empresa, reparticao e forma de pagamento

Arquivos centrais:

- `/var/www/api/api-odonto/src/application/services/cliente.service.ts`
- `/var/www/api/api-odonto/src/infrastructure/database/repository/cliente.carteira.db.repository.ts`
- `/var/www/api/api-odonto/src/application/routes/cliente.routes.ts`

Novos endpoints:

- `POST /clientes/:id/pagamentos`
- `POST /clientes/:id/tratamentos`
- `GET /catalogos/carteira-base`

### 2. Integracao S4E

Fluxos entregues:

- busca de associado via S4E
- parse correto de datas `dd/MM/yyyy`
- importacao automatica de:
  - cliente
  - dependentes
  - contatos
  - endereco
  - empresa
  - vendedor
  - forma de pagamento inferida
- cache de associado e dependentes S4E
- envio de proposta para S4E com fallback no cache da busca

Arquivos centrais:

- `/var/www/api/api-odonto/src/application/services/s4e.sync.service.ts`
- `/var/www/api/api-odonto/src/infrastructure/integrations/s4e/s4e.client.ts`
- `/var/www/api/api-odonto/src/infrastructure/database/repository/s4e.associado.cache.db.repository.ts`
- `/var/www/api/api-odonto/src/infrastructure/database/repository/s4e.dependente.cache.db.repository.ts`
- `/var/www/api/api-odonto/src/infrastructure/database/repository/s4e.import.support.db.repository.ts`
- `/var/www/api/api-odonto/src/application/routes/s4e.routes.ts`

Endpoint importante:

- `POST /s4e/associados/buscar`

Fluxo operacional recomendado:

1. buscar associado na S4E
2. importar titular + dependentes + contatos + endereco
3. revisar localmente
4. simular
5. aprovar proposta
6. enviar proposta para S4E

### 3. Propostas de migracao

Implementado:

- `POST /propostas-migracao/:id/enviar-s4e`
- persistencia de:
  - `payload_envio`
  - `payload_retorno`
  - `data_envio`
- alteracao de status para `ENVIADA`

Arquivos centrais:

- `/var/www/api/api-odonto/src/application/services/proposta.migracao.service.ts`
- `/var/www/api/api-odonto/src/infrastructure/database/repository/proposta.migracao.db.repository.ts`
- `/var/www/api/api-odonto/src/application/routes/proposta.migracao.routes.ts`

### 4. Importacao XLS/XLSX

Implementado:

- importacao por arquivo XLS/XLSX
- previa antes da importacao
- limite de quantidade de linhas a processar
- deduplicacao
- atualizacao em vez de duplicacao quando aplicavel
- importacao de:
  - empresa
  - vendedor
  - plano
  - valor
  - adesao
  - adesionista
  - emails multiplos
  - telefones multiplos
  - dependentes

Regra adicional:

- associa cliente ao vendedor quando ativo
- adesionista tenta vincular a usuario ativo pelo nome

Arquivos centrais:

- `/var/www/api/api-odonto/src/application/services/cliente.importacao.xls.service.ts`
- `/var/www/api/api-odonto/src/application/controllers/cliente.importacao.xls.controller.ts`
- `/var/www/api/api-odonto/src/application/routes/cliente.importacao.xls.routes.ts`

Endpoints:

- `POST /importacoes/carteira/clientes-xls/preview`
- `POST /importacoes/carteira/clientes-xls`

### 5. Relatorios

Implementado:

- `GET /relatorios/carteira/clientes`
- `GET /relatorios/carteira/clientes/exportar.csv`

Conteudo:

- cliente
- CPF
- carteira
- situacao
- mensalidade
- empresa
- reparticao
- vendedor
- forma de pagamento
- total pago
- total usufruido
- saldo
- ultimas datas

Arquivo central:

- `/var/www/api/api-odonto/src/infrastructure/database/repository/relatorio.carteira.db.repository.ts`

Correcao importante aplicada:

- query usava `valor` e foi corrigida para colunas reais:
  - `cliente_pagamentos.valor_pago`
  - `cliente_tratamentos.valor_tabela`

### 6. Cadastros-base

Implementado:

- CRUD/rotas para vendedores
- CRUD/rotas para empresas
- usuario com flag de adesionista

Observacao:

- telas de front foram criadas para vendedores e empresas
- usuarios podem ser marcados como adesionistas

## Frontend Entregue

Base do front:

- `/var/www/html/odonto`

### 1. Clientes

Implementado/ajustado:

- listagem profissional
- cadastro profissional
- detalhe profissional
- nomes em vez de IDs
- resumo financeiro
- dependentes
- pagamentos
- tratamentos
- botoes padronizados no rodape

Arquivos principais:

- `/var/www/html/odonto/src/carteira/clientes/clientes.html`
- `/var/www/html/odonto/src/carteira/clientes/clientes.js`
- `/var/www/html/odonto/src/carteira/clientes/cliente-form.html`
- `/var/www/html/odonto/src/carteira/clientes/cliente-form.js`
- `/var/www/html/odonto/src/carteira/clientes/cliente-detalhe.html`
- `/var/www/html/odonto/src/carteira/clientes/cliente-detalhe.js`
- `/var/www/html/odonto/src/carteira/clientes/carteira-form.css`

### 2. Importacao S4E

Implementado:

- tela de busca/importacao no front
- filtros por CPF, nome, carteira, empresa
- busca avancada
- opcao de importar dependentes
- listagem dos resultados
- importacao de associado especifico
- link para abrir cliente local

Arquivos:

- `/var/www/html/odonto/src/carteira/s4e/importacao.html`
- `/var/www/html/odonto/src/carteira/s4e/importacao.js`

Ajustes visuais recentes:

- alinhada ao padrao de listagem
- breadcrumb no padrao de `simulacoes`
- menu agora marca corretamente

### 3. Importacao XLS

Implementado:

- upload de planilha
- campo para quantidade de linhas
- previa da importacao
- confirmacao da importacao
- resultado consolidado

Arquivos:

- `/var/www/html/odonto/src/carteira/xls/importacao.html`
- `/var/www/html/odonto/src/carteira/xls/importacao.js`

Ajustes visuais recentes:

- alinhada ao padrao de listagem
- breadcrumb no padrao de `simulacoes`
- menu agora marca corretamente

### 4. Simulacoes

Implementado/ajustado:

- listagem com texto explicativo profissional
- detalhe profissional
- botoes no rodape

Arquivos:

- `/var/www/html/odonto/src/migracao/simulacoes/simulacoes.html`
- `/var/www/html/odonto/src/migracao/simulacoes/simulacoes.js`
- `/var/www/html/odonto/src/migracao/simulacoes/simulacao-detalhe.html`
- `/var/www/html/odonto/src/migracao/simulacoes/simulacao-detalhe.js`

### 5. Propostas

Implementado/ajustado:

- listagem com texto explicativo profissional
- detalhe com envio para S4E

Arquivos:

- `/var/www/html/odonto/src/migracao/propostas/propostas.html`
- `/var/www/html/odonto/src/migracao/propostas/propostas.js`
- `/var/www/html/odonto/src/migracao/propostas/proposta-detalhe.html`
- `/var/www/html/odonto/src/migracao/propostas/proposta-detalhe.js`

### 6. Dashboard

Implementado/ajustado:

- breadcrumbs
- dark mode corrigido
- graficos com `ApexCharts`
- KPIs e leitura gerencial da carteira
- botao de exportacao CSV
- marcacao correta do menu principal

Arquivos:

- `/var/www/html/odonto/src/principal/dashboard/dashboard.html`
- `/var/www/html/odonto/src/principal/dashboard/dashboard.js`

### 7. Configuracoes e seguranca

Implementado:

- telas de vendedores
- telas de empresas
- usuario com campo de adesionista

Arquivos relevantes:

- `/var/www/html/odonto/src/configuracoes/vendedores/vendedores.html`
- `/var/www/html/odonto/src/configuracoes/vendedores/vendedor-form.html`
- `/var/www/html/odonto/src/configuracoes/empresas/empresas.html`
- `/var/www/html/odonto/src/configuracoes/empresas/empresa-form.html`
- `/var/www/html/odonto/src/seguranca/usuarios/usuarios.html`
- `/var/www/html/odonto/src/seguranca/usuarios/usuarios.js`
- `/var/www/html/odonto/src/seguranca/usuarios/usuario-detalhe.js`

### 8. Branding e identidade visual

Implementado:

- logo no login
- logo no sidebar
- troca de imagem expandido/colapsado
- ajuste de menu lateral com simbolo e logo completa

Arquivos relevantes:

- `/var/www/html/odonto/login.html`
- `/var/www/html/odonto/templates/_sidebar.html`
- `/var/www/html/odonto/assets/css/sidebar.custom.css`
- `/var/www/html/odonto/assets/images/atemde-odonto-mark.svg`
- `/var/www/html/odonto/assets/images/atemde-odonto-full-dark.svg`
- `/var/www/html/odonto/assets/images/atemde-odonto-full-light.svg`

## Erros Importantes Ja Resolvidos

### JWT

Erro:

- `secretOrPrivateKey must have a value`

Causa:

- `JWT_SECRET` ausente no `.env`

Status:

- corrigido

### S4E nao configurada

Erro:

- `{"message":"S4E nao configurada no ambiente"}`

Causa:

- `S4E_BASE_URL` e token nao definidos

Status:

- corrigido usando a rota GET informada pelo usuario

### Relatorio carteira 500

Erro:

- coluna `valor` nao existe

Causa:

- query antiga no repositorio de relatorio

Status:

- corrigido

## Ponto Atual do Front

As ultimas mudancas feitas foram nas paginas:

- `/src/carteira/s4e/importacao.html`
- `/src/carteira/s4e/importacao.js`
- `/src/carteira/xls/importacao.html`
- `/src/carteira/xls/importacao.js`

Objetivo:

- alinhar essas telas ao padrao de listagem de `simulacoes`
- ajustar breadcrumb e tema
- corrigir marcacao do menu lateral

Estado atual:

- JS validado com `node --check`
- menu dessas duas paginas corrigido
- breadcrumb simplificado para nao sobrescrever a rota ativa

## Como Validar Rapidamente

Backend:

```bash
cd /var/www/api/api-odonto
npm run build
```

Frontend:

```bash
node --check /var/www/html/odonto/src/carteira/s4e/importacao.js
node --check /var/www/html/odonto/src/carteira/xls/importacao.js
node --check /var/www/html/odonto/src/migracao/simulacoes/simulacoes.js
node --check /var/www/html/odonto/src/migracao/propostas/propostas.js
```

Observacao:

- em alteracoes visuais, costuma ser necessario `Ctrl + F5`

## Pendencias Possiveis para Proximo Chat

Itens que ainda fazem sentido evoluir:

- relatorios XLSX reais
- telas mais completas de manutencao de planos
- fluxo operacional de notificacoes reais
- mais graficos e filtros por periodo/empresa/vendedor
- refinamentos visuais finos em algumas telas
- carga inicial de dados-base se necessario
- testes mais profundos do envio final para S4E com dados reais

## Resumo Executivo

Hoje o sistema ja tem:

- base restaurada
- configuracao de banco
- autenticacao funcional
- carteira com clientes/dependentes
- detalhe financeiro e assistencial
- importacao S4E
- importacao XLS com previa
- simulacao e proposta
- envio de proposta para S4E
- dashboard com graficos
- relatorio CSV
- cadastros-base de empresas e vendedores
- ajustes relevantes de UI/UX e branding

Se outro chat assumir daqui, o melhor ponto de partida e:

1. ler este arquivo
2. abrir os arquivos citados na secao do modulo a evoluir
3. validar visualmente no front com refresh forcado
4. reiniciar a API se houver alteracao de `.env` ou rota
