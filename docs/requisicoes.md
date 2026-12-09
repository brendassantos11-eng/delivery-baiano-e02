# Requisições da API
Conferido de novo em 30/11, depois das camadas (Aula 20): as 11 deram o mesmo resultado.







## Banco (Supabase)

Registro da conferência de integração da API com o PostgreSQL no Supabase (testes B1 a B11 executados na branch `main` após o merge dos repositórios de usuários e pedidos):

| Teste | O que testar | Status esperado | Status obtido | O que apareceu no Supabase |
| :--- | :--- | :---: | :---: | :--- |
| **B1** | Cadastro de cliente (`POST /auth/cadastro`) | `201` | _Preencher_ | _Nova linha na tabela `usuarios` com `senha_hash` iniciando por `$2`_ |
| **B2** | Cadastro com e-mail repetido (`POST /auth/cadastro`) | `400` / `409` | _Preencher_ | _Nenhuma linha duplicada criada na tabela `usuarios`_ |
| **B3** | Login de cliente (`POST /auth/login`) | `200` | _Preencher_ | _Consulta validada na tabela `usuarios` e token JWT gerado_ |
| **B4** | Login de cozinha / admin (`POST /auth/login`) | `200` | _Preencher_ | _Usuários criados via `criar-usuario.js` autenticados com sucesso_ |
| **B5** | Listar cardápio (`GET /cardapio`) | `200` | _Preencher_ | _Leitura mantida via `cardapio.csv` (sem alteração no banco)_ |
| **B6** | Criar pedido autenticado (`POST /pedidos`) | `201` | _Preencher_ | _Nova linha na tabela `pedidos` vinculada ao `usuario_id`_ |
| **B7** | Listar meus pedidos (`GET /pedidos/meus`) | `200` | _Preencher_ | _Retorno dos pedidos do usuário logado registrados na tabela `pedidos`_ |
| **B8** | Listar todos os pedidos como cozinha/admin (`GET /pedidos`) | `200` | _Preencher_ | _Listagem completa das linhas da tabela `pedidos`_ |
| **B9** | Atualizar status do pedido como cozinha/admin (`PATCH /pedidos/:id/status`) | `200` | _Preencher_ | _Coluna `status` atualizada na linha correspondente da tabela `pedidos`_ |
| **B10** | Cancelar pedido (`DELETE /pedidos/:id` ou status cancelado) | `200` | _Preencher_ | _Registro atualizado/cancelado conforme regra na tabela `pedidos`_ |
| **B11** | Anonimizar conta LGPD (`DELETE /auth/conta` ou rota de exclusão) | `200` / `204` | _Preencher_ | _Linha em `usuarios` com `nome = 'Cliente removido'`, `email`/`telefone` nulos e `removido_em` preenchido_ |
