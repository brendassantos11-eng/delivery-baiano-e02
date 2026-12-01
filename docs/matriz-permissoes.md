# Matriz de Permissões — Delivery

Este documento define as regras de controlo de acesso por perfil de utilizador para todas as rotas da API do sistema de delivery.

## Perfis de Utilizador

* **Visitante (Não autenticado):** Utilizador sem sessão iniciada que apenas navega pelo catálogo público.
* **Cliente:** Utilizador autenticado que realiza pedidos e acompanha o estado das suas compras.
* **Cozinha / Entregador (Operacional):** Equipa interna responsável pelo preparo e entrega dos pedidos.
* **Administrador (Gerente):** Gestor do estabelecimento com acesso total ao sistema, cardápio e pedidos.

## Matriz de Permissões por Rota

| Método | Rota | Descrição | Visitante | Cliente | Operacional (Cozinha/Entregador) | Administrador | Regra de Negócio / Observação |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `GET` | `/produtos` | Listar pratos ativos do cardápio | ✅ | ✅ | ✅ | ✅ | Acesso público para consulta do cardápio. |
| `GET` | `/produtos/:id` | Consultar detalhes de um prato específico | ✅ | ✅ | ✅ | ✅ | Acesso público para visualizar preço e descrição. |
| `POST` | `/pedidos` | Criar um novo pedido | ❌ | ✅ | ❌ | ✅ | Apenas utilizadores autenticados podem finalizar pedidos. |
| `GET` | `/pedidos/:id` | Consultar detalhes e status de um pedido | ❌ | ⚠️ | ✅ | ✅ | **Cliente** só pode consultar os seus próprios pedidos (validação de propriedade). |
| `PATCH` | `/pedidos/:id/status` | Atualizar o status do pedido | ❌ | ❌ | ✅ | ✅ | Restrito à equipa interna (ex.: *em preparo*, *saiu para entrega*, *entregue*). |

## Legenda

* ✅ **Permitido:** Acesso liberado ao recurso.
* ⚠️ **Condicional:** Permitido apenas se o recurso pertencer ao próprio utilizador autenticado.
* ❌ **Negado:** Acesso bloqueado (retorna HTTP `401 Unauthorized` ou `403 Forbidden`).