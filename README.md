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
