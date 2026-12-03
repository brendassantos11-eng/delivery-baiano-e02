# LGPD no Delivery
Equipe eN — versão de 03/12/2026

## 1. Os dados pessoais que o sistema guarda
| Dado | Onde fica | Para quê | Base legal | Quem vê | Até quando |
|---|---|---|---|---|---|
| e-mail | `data/usuarios.json` | entrar no sistema (login) | execução do contrato | o próprio cliente | enquanto a conta existir |
| nome | `data/usuarios.json` / pedidos | identificar quem cadastrou ou fez o pedido | execução do contrato | o próprio cliente, cozinha/admin no pedido | enquanto a conta/histórico existir |
| telefone | `data/usuarios.json` | contato sobre o pedido/conta | execução do contrato | o próprio cliente | enquanto a conta existir |
| endereço de entrega | `data/` / pedidos (conforme registo) | realizar a entrega do pedido | execução do contrato | cliente e equipe de entrega/operação | conforme retenção operacional/legal |
| senha (só o hash) | `data/usuarios.json` | validar credenciais no login | execução do contrato | sistema (verificação interna) | enquanto a conta existir |

## 2. O que a equipe pode deixar de guardar
- Rever se há campos desnecessários ou dados mantidos por mais tempo que o necessário para a finalidade do pedido/conta.

## 3. Como o cliente pede para ver, corrigir ou apagar os dados dele
- Solicitar pelos canais de atendimento do Delivery/responsável pelo tratamento para consulta, atualização ou exclusão dos dados pessoais.

## 4. O que nunca sai do sistema
- Dados pessoais, senhas e tokens não devem ir para prints soltos, planilhas fora do fluxo autorizado ou grupos de WhatsApp, seguindo a política de segurança da equipe.
```[cite: 22]

Depois de criares o `docs/lgpd.md`, o que mais falta conferires antes das 23:59: o PR da `feat/validacao`, o PR da `feat/relatorio-admin`, a revisão do PR `#34` ou o envio do link no Classroom?
