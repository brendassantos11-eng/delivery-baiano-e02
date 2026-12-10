# delivery-baiano-e20



## Como rodar
Na pasta do repositório:
- `npm install`
- `npm start`
- `npm run dev`
- `npm test`
- `node src/pedido-agora.js`

## Bibliotecas
| Biblioteca | Versão | Para quê | Licença |
| --- | --- | --- | --- |
| dayjs | ^1.11.23 | data e hora do pedido em português | MIT |

## npm audit
Rodado em 17/11/2026: `found 0 vulnerabilities`.

## Configuração (.env)

O segredo que assina o token do login fica no `.env`, que não vai para o Git.
Na primeira vez, em cada máquina, na pasta do repositório:

```bash
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Cole o resultado no `JWT_SEGREDO` do `.env`. Sem o `.env`, o servidor não liga e avisa o que falta.












## Banco de dados (Supabase)

A API utiliza PostgreSQL hospedado no Supabase (região South America — São Paulo, via Session pooler) para persistir os dados de **usuários** e **pedidos**. O cardápio permanece em `cardapio.csv` e os logs de auditoria em `data/auditoria.log`.

### 1. Configurar variáveis de ambiente (`.env`)

Crie um arquivo `.env` na raiz do projeto a partir do `.env.example` e preencha a string de conexão do **Session pooler** do Supabase (sem `?sslmode=require` no final):

```env
DATABASE_URL=postgresql://postgres.CODIGO_DO_PROJETO:SUA_SENHA@aws-0-sa-east-1.pooler.supabase.com:5432/postgres
JWT_SEGREDO=seu_segredo_jwt

## Publicação com Docker

### Pré-requisitos
- Docker Desktop instalado e em execução
- Git Bash (no Windows)
- Arquivo `.env` criado na raiz do projeto com as variáveis de ambiente (`DATABASE_URL` e `JWT_SEGREDO`), sem expor senhas neste repositório

### Gerar o certificado autoassinado
No Git Bash, na pasta do repositório:

    mkdir -p nginx/certs && MSYS_NO_PATHCONV=1 openssl req -x509 -nodes -newkey rsa:2048 -days 30 -keyout nginx/certs/chave.pem -out nginx/certs/certificado.pem -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

### Subir a aplicação

    docker compose up -d --build

Acesse `https://localhost:8443` no navegador e avance no aviso de conexão não particular.

### Conferência D1 a D9
| Teste | O que fazer | Esperado | Resultado |
| :--- | :--- | :--- | :--- |
| D1 | `docker compose ps` | `api` e `nginx` `Up` | OK |
| D2 | `https://localhost:8443` no navegador | Abre após o aviso | OK |
| D3 | `curl -k https://localhost:8443/produtos` | `200`, cardápio | OK |
| D4 | `curl -I http://localhost:8080` | `301`, `Location: https://localhost:8443/` | OK |
| D5 | Cadastro e login | `201` e `200`, com token | Preencher |
| D6 | `curl -k https://localhost:8443/pedidos` (sem token) | `401` | OK |
| D7 | Pedido como cliente | `201` e linha no Supabase | Preencher |
| D8 | `F12` e `Ctrl+Shift+M` (modo celular) | Tela ajusta no celular | Preencher |
| D9 | `docker compose restart api` e D3 novamente | `200` e pedidos mantidos | Preencher |

### Parar os containers

    docker compose down
