# Autenticação e Segurança

**1. Qual a diferença entre hash e criptografia?**
A criptografia é de mão dupla: dá para transformar um dado usando uma chave e depois reverter com a chave para ler o original. Já o hash é de mão única (irreversível): ele transforma a senha em um código fixo embaralhado que não tem volta. Para validar no login, o sistema gera um novo hash da senha digitada e compara se bate com o que está salvo.

**2. Por que a senha não fica guardada como texto, nem criptografada?**
Se o arquivo `usuarios.json` vazar, senhas em texto puro ficam expostas na hora. Se estiverem criptografadas e o invasor também roubar a chave do servidor, ele consegue decifrar todas elas. Guardando apenas o hash, mesmo vazando o arquivo, ninguém descobre as senhas originais.

**3. O que o salt resolve?**
O salt adiciona uma sequência aleatória única a cada senha antes de gerar o hash. Com isso, mesmo que duas pessoas criem a mesma senha (como `"123456"`), os hashes salvos ficam totalmente diferentes, bloqueando ataques que usam listas prontas de hashes comuns (*Rainbow Tables*).

**4. O que vai e o que nunca vai dentro do token?**
Vai apenas o básico para identificar o usuário e controlar a validade da sessão (`id`, `nome` ou `email`, criação e expiração). Nunca vai a senha (nem o hash dela) ou dados sensíveis, pois o conteúdo do token (payload) é apenas codificado em Base64 e qualquer pessoa pode ler.

**5. Por que o login não diz se você errou o e-mail ou a senha?**
Para evitar que um invasor descubra quais e-mails têm conta no sistema (enumeração de usuários). Se a API avisar *"e-mail não cadastrado"* ou *"senha incorreta"*, ela confirma contas válidas para ataques. Retornar uma mensagem genérica protege a privacidade dos usuários.
