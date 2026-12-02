# Autenticação e Segurança

## 1. Qual a diferença entre hash e criptografia?
A **criptografia** é uma via de mão dupla: você transforma um dado legível em um código secreto usando uma chave, e quem tiver a chave certa consegue reverter o processo e ler o dado original novamente. Já o **hash** é uma via de mão única: ele transforma a informação em uma sequência fixa de caracteres embaralhados, mas não existe uma chave ou fórmula para voltar ao texto original. Para conferir se uma senha está certa no hash, o sistema aplica o mesmo cálculo na senha digitada e compara se os dois hashes gerados são iguais.

## 2. Por que a senha não fica guardada como texto, nem criptografada?
Se a senha ficar salva em **texto puro**, qualquer invasor, funcionário mal-intencionado ou vazamento do banco de dados expõe imediatamente a senha real de todos os usuários (que muitas vezes usam a mesma senha em outros sites). Se ela ficar apenas **criptografada**, ainda existe uma chave capaz de descriptografar todas as senhas caso o invasor consiga acesso ao servidor ou à chave. Usando hash, ninguém consegue descobrir a senha original, nem mesmo os donos do sistema.

## 3. O que o salt resolve?
O **salt** é um conjunto de caracteres aleatórios gerado exclusivamente para cada usuário e misturado à senha antes de gerar o hash. Ele resolve dois problemas:
* **Senhas iguais com hashes diferentes:** se dois usuários escolherem a senha `"123456"`, os hashes salvos no banco serão completamente diferentes por causa do salt único de cada um, impedindo que alguém descubra senhas repetidas só olhando o arquivo.
* **Proteção contra tabelas pré-calculadas (Rainbow Tables):** inviabiliza ataques que usam listas gigantes de hashes já prontos para adivinhar senhas comuns rapidamente.

## 4. O que vai e o que nunca vai dentro do token?
* **O que vai:** dados públicos ou de identificação básica do usuário (como `id`, `nome`, `email` ou perfil/cargo) e metadados do próprio token (como data de criação `iat` e tempo de expiração `exp`).
* **O que nunca vai:** dados sensíveis ou secretos, como a **senha** (nem mesmo o hash dela), CPF, dados bancários ou segredos internos da aplicação. Como o conteúdo (payload) de um token JWT é apenas codificado em Base64 — e não criptografado —, qualquer pessoa que interceptar o token consegue ler o que está escrito dentro dele.

## 5. Por que o login não diz se você errou o e-mail ou a senha?
Por segurança, para evitar a chamada **enumeração de usuários**. Se a API responder *"E-mail não encontrado"*, um atacante descobre quais e-mails não têm conta; se responder *"Senha incorreta"*, ele confirma que aquele e-mail existe na base e pode concentrar ataques de força bruta naquela conta. Retornando sempre uma mensagem genérica como *"E-mail ou senha inválidos"*, o sistema não entrega pistas para invasores.
