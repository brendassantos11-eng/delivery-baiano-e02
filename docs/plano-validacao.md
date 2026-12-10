# Plano de Validação — S4-01 (Delivery Baiano)

- **Equipe:** E2
- **Repositório:** `brendassantos11-eng/delivery-baiano-e02`
- **Branch base:** `main`
- **Prazo da entrega:** 14 de dezembro de 2026

## 1. Objetivo
Definir os critérios, pré-requisitos e cenários de validação da aplicação/API do **Delivery Baiano** após a integração das branches na `main`, preparando a execução e o registro em `docs/resultado-validacao.md` (Passo 4).

## 2. Pré-requisitos de Ambiente
- Node.js instalado e dependências instaladas via `npm install`.
- Arquivo `.env` configurado a partir de `.env.example` (incluindo `JWT_SEGREDO` e demais variáveis necessárias).
- Branch `main` atualizada com os merges concluídos pela equipe.

## 3. Escopo e Cenários de Validação
- **Autenticação e autorização:** verificar login/token JWT, rotas protegidas e permissões de acesso conforme a documentação em `docs/`.
- **Regras de negócio e rotas:** validar fluxos principais de pedidos, itens, cálculos e relatórios/consultas.
- **Segurança e dados:** conferir validações de entrada, tratamento de erros e diretrizes de LGPD/segurança do projeto.
- **Integridade pós-merge:** garantir que a aplicação inicia sem erros e que não há conflitos ou regressões após os merges na `main`.

## 4. Critérios de Aceite
- **Aprovado:** sem erros bloqueantes na inicialização, rotas e regras principais respondendo conforme esperado e sem regressões pós-merge.
- **Falhou / Ajuste necessário:** qualquer erro de execução, falha de permissão, cálculo incorreto ou regressão deve ser registrado em `docs/resultado-validacao.md` com evidência para correção.
