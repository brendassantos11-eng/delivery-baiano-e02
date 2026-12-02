# Registro das 8 Requisições (`POST /auth/cadastrar`, `POST /auth/entrar`, `GET /auth/eu`)

1. **Cadastro com sucesso (`POST /auth/cadastrar`)**
   * **Body:** `{"nome": "Usuario Teste", "email": "teste@email.com", "senha": "123456"}`
   * **Status:** `201 Created` — Retorna o usuário criado (`id`, `nome`, `email`) sem a senha.

2. **Cadastro com e-mail já existente (`POST /auth/cadastrar`)**
   * **Body:** `{"nome": "Outro Usuario", "email": "teste@email.com", "senha": "654321"}`
   * **Status:** `400 Bad Request` — Erro informando que o e-mail já está cadastrado.

3. **Cadastro com dados faltando (`POST /auth/cadastrar`)**
   * **Body:** `{"nome": "Sem Senha", "email": "semsenha@email.com"}`
   * **Status:** `400 Bad Request` — Erro de validação dos campos obrigatórios.

4. **Login com sucesso (`POST /auth/entrar`)**
   * **Body:** `{"email": "teste@email.com", "senha": "123456"}`
   * **Status:** `200 OK` — Retorna o token JWT (`{"token": "eyJhbGciOi..."}`).

5. **Login com senha incorreta (`POST /auth/entrar`)**
   * **Body:** `{"email": "teste@email.com", "senha": "senha_errada"}`
   * **Status:** `401 Unauthorized` — Erro genérico de credenciais inválidas (`ErroNaoAutenticado`).

6. **Login com e-mail não cadastrado (`POST /auth/entrar`)**
   * **Body:** `{"email": "naoexiste@email.com", "senha": "123456"}`
   * **Status:** `401 Unauthorized` — Mesma mensagem genérica de erro (`ErroNaoAutenticado`).

7. **Consulta do perfil autenticado (`GET /auth/eu`)**
   * **Headers:** `Authorization: Bearer <TOKEN_DA_REQ_4>`
   * **Status:** `200 OK` — Retorna os dados do usuário logado extraídos do token.

8. **Consulta do perfil sem token ou com token inválido (`GET /auth/eu`)**
   * **Headers:** Sem header `Authorization` (ou com token inválido/expirado).
   * **Status:** `401 Unauthorized` — Acesso bloqueado (`ErroNaoAutenticado`).
