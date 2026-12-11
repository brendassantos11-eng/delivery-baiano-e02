# Runbook de implantação - Delivery Baiano (Equipe e02)
Versão: v1.1.0 - revisado em 11/12/2026 por Adrielle Naiane Santos Alves

## 1. O que precisa ter
- Docker Desktop instalado e em execução
- Git / Git Bash e Node.js (v20 ou superior)
- Acesso ao repositório `https://github.com/brendassantos11-eng/delivery-baiano-e02`
- Arquivo `.env` configurado com a `DATABASE_URL` do Supabase (solicitar em particular à responsável pelo banco da equipe)
- Detalhes completos em `docs/implantacao-requisitos.md`

## 2. Primeira implantação, do zero
| # | Comando ou ação | O que deve aparecer |
|---|---|---|
| 1 | `git clone https://github.com/brendassantos11-eng/delivery-baiano-e02.git && cd delivery-baiano-e02` | Pasta `delivery-baiano-e02` clonada e terminal dentro dela |
| 2 | `cp .env.example .env` e preencher `DATABASE_URL` e `PORT=3000` | Arquivo `.env` criado na raiz sem espaços extras |
| 3 | Gerar certificado SSL local na pasta `nginx/` (conforme `README.md`) | Arquivos de certificado e chave criados dentro de `nginx/` |
| 4 | `docker compose up -d --build` | Containers da API e do Nginx criados e iniciados (`Started`) sem erros |
| 5 | Abrir `https://localhost:8443` no navegador | Página inicial do Delivery Baiano carregada em HTTPS |

## 3. Teste de fumaça (2 minutos, depois de toda implantação)
| ID | O que conferir | Esperado |
|---|---|---|
| F1 | `https://localhost:8443/saude` | Status `200`, JSON com `"status":"ok"`, `"banco":"ok"` e `"versao":"1.1.0"` |
| F2 | `https://localhost:8443/` | Vitrine do cardápio carregando os pratos cadastrados |
| F3 | `http://localhost:8080/` | Redirecionamento automático para HTTPS (`https://localhost:8443/`) |
| F4 | `GET /pedidos` (sem token JWT) | Status `401 Unauthorized` |
| F5 | `POST /auth/login` com usuário de teste | Status `200` devolvendo o token de acesso |
| F6 | Criar um pedido completo no modo celular do navegador | Pedido salvo no banco com taxa do bairro somada e status `201` |

## 4. Atualizar para uma versão nova
1. Avisar a Dona Ju e escolher uma janela de manutenção fora do horário de funcionamento (entre 00h e 09h).
2. Gerar backup antes de qualquer alteração: `npm run backup`.
3. Baixar as tags e mudar para a nova versão: `git fetch --tags && git checkout v<nova>`.
4. Se houver arquivo `.sql` novo em `db/migracoes/`, rodar no SQL Editor do Supabase.
5. Reconstruir e subir os containers: `docker compose up -d --build`.
6. Executar o teste de fumaça (seção 3) e registrar a atualização na tabela da seção 8.

## 5. Voltar para a versão anterior (rollback)
- **Quando voltar:** Se após a atualização alguma rota principal quebrar, o cálculo de pedidos falhar ou o banco não responder, e não houver correção testável em até 5 minutos.
- **Comandos:**
  ```bash
  git checkout v1.0.0
  docker compose up -d --build
