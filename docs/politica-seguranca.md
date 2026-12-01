Política de Segurança da Informação — Sistema de Delivery

Disciplina: Codificação para Back-End (CBE164)

Sprint: Sprint 3 — Tarefa S3-02

Responsável: Integrante 3 (docs/politica-seguranca)

2. Quem pode fazer o quê: Autenticação e Controle de Acesso

No dia a dia do Delivery, nem todo mundo precisa — ou deve — acessar tudo. Por isso, organizamos o sistema em quatro perfis claros: Visitante, Cliente, Cozinha e Admin. A regra de ouro é simples: cada pessoa só enxerga e altera o que faz sentido para o seu papel.

Como a API responde quando algo não bate:

401 Unauthorized (Não entrou): acontece quando alguém tenta acessar uma rota protegida sem estar logado ou com uma sessão/token expirado. Primeiro precisa se identificar.

403 Forbidden (Entrou, mas não pode): o usuário já está autenticado, mas o perfil dele não tem permissão para aquela ação (por exemplo, um cliente tentando mexer no cardápio).

O que cada perfil pode acessar:

Acesso aberto (Visitante, Cliente, Cozinha e Admin): qualquer pessoa pode consultar o cardápio (GET /produtos), ver os bairros atendidos (GET /bairros), criar uma conta (POST /auth/cadastro) ou fazer login (POST /auth/login).

Cliente: pode fazer pedidos (POST /pedidos) e acompanhar apenas os seus próprios pedidos (GET /pedidos/:id). Se tentar abrir o pedido de outro cliente pelo ID, a API bloqueia e devolve 403.

Cozinha: acompanha a fila de pedidos em tempo real (GET /pedidos), consulta os detalhes de cada pedido (GET /pedidos/:id) e atualiza o andamento do preparo e entrega (PATCH /pedidos/:id/status).

Admin: cuida da gestão do negócio — cria, edita e desativa pratos do cardápio (POST, PUT e DELETE /produtos), consulta pedidos e fila (GET /pedidos e GET /pedidos/:id) e baixa relatórios (GET /relatorios/pedidos.csv). Para evitar mistura de papéis, o Admin não faz pedidos como cliente (POST /pedidos).

4. Cuidando dos Dados Sensíveis, Senhas e Segredos

Quem pede comida confia à plataforma dados pessoais como nome, telefone e endereço de entrega. Além disso, o sistema guarda senhas de acesso e credenciais do banco de dados. Proteger essas informações é responsabilidade básica de toda a equipe.

Segredos ficam fora do Git (.env):

Senhas do PostgreSQL (PGPASSWORD), chaves de assinatura de tokens e configurações locais ficam guardadas exclusivamente no arquivo .env de cada máquina.

O .env está bloqueado no .gitignore e jamais vai para o repositório. No Git, mantemos apenas o .env.example com valores fictícios para servir de guia aos colegas.

Antes de qualquer git commit, conferimos o git status para garantir que nenhum arquivo sensível escapou.

Banco de dados protegido contra SQL Injection:

Toda consulta feita pelo driver pg (pool.query ou conexao.query) usa consultas parametrizadas ($1, $2, ...).

Nunca colamos variáveis vindas do usuário diretamente dentro do texto do SQL com + ou ${}. Assim, o banco trata qualquer entrada como dado comum, nunca como comando.

Senhas e privacidade do cliente:

Nenhuma senha é salva em texto puro no banco; antes de gravar, ela passa por um processo seguro de criptografia (hash).

Telefone e endereço só aparecem nas rotas necessárias para preparar e entregar o pedido (Cliente dono do pedido, Cozinha e Admin).

1. Por que esta política existe (Objetivo e Escopo)

Este documento reúne os combinados práticos de segurança da nossa equipe para o sistema de Delivery. Ele vale para todo o código da API, para o banco de dados PostgreSQL e para a forma como trabalhamos nos computadores do laboratório e em casa, garantindo que o sistema funcione bem sem colocar dados de clientes ou da operação em risco.

3. Contas de Usuário, Login e Sessões

Cadastro sem brechas (POST /auth/cadastro): validamos todos os campos obrigatórios, impedimos cadastros duplicados e exigimos um padrão mínimo de segurança para a senha.

Login discreto (POST /auth/login): se o e-mail ou a senha estiverem errados, a API responde 401 com uma mensagem única e genérica ("Credenciais inválidas"), sem entregar se aquele e-mail já existe ou não na base.

Sessões com prazo: os tokens de autenticação têm validade definida e são checados pelo middleware da API antes de liberar qualquer rota protegida.

5. Validação de Dados e Respostas de Erro Limpas

Conferência na porta de entrada: antes de mandar qualquer dado para o PostgreSQL, a API verifica se os IDs, textos, números e itens do pedido vieram no formato esperado.

Sem vazar detalhes técnicos no erro:

Quando o dado enviado foge de alguma regra ou formato do banco (erros SQLSTATE começando em 22 ou 23, como nome de prato repetido ou valor inválido), a API traduz o problema e responde 400 Bad Request com uma orientação clara para quem está usando.

Se acontecer uma falha interna ou o banco ficar fora do ar, o erro completo fica registrado apenas no terminal do servidor; para o usuário, devolvemos um 500 Internal Server Error amigável, sem expor estrutura de tabelas ou mensagens internas.

6. Pedido Completo ou Nada Feito (Transações e Estoque)

Tudo na mesma transação (BEGIN, COMMIT, ROLLBACK): registrar um pedido envolve gravar o cabeçalho, salvar os itens e dar baixa no estoque do dia. Fazemos tudo dentro de uma única transação no PostgreSQL. Se o estoque de um prato acabar no meio do caminho, o ROLLBACK desfaz tudo na hora — não fica pedido pela metade nem estoque furado.

Desativar em vez de apagar: quando um prato sai do cardápio (DELETE /produtos/:id), marcamos ativo = false em vez de apagar o registro do banco. Isso mantém o histórico dos pedidos antigos intacto.

7. Logs Úteis e Cuidado em Computadores Compartilhados

O que vai para o log: registramos quedas de conexão do Pool, falhas em transações e bloqueios de acesso (401/403) para ajudar a equipe a investigar problemas, mas sem nunca imprimir senhas ou tokens no console.

Rotina ao sair do laboratório: como usamos máquinas compartilhadas, ao terminar a aula cada integrante desliga o banco local (pg_ctl stop), sai da conta do GitHub no navegador e limpa as credenciais salvas no Windows/Git (cmdkey e git config --global --unset), evitando que outra turma acesse o repositório por engano.

8. Se Algo Der Errado e Atualização Destas Regras

Plano de ação em caso de incidente: se uma senha ou arquivo .env acabar indo para o Git por descuido, a equipe troca imediatamente a senha/chave afetada, limpa o histórico do repositório e avisa o professor para validar a correção.

Documento vivo: esta política acompanha a evolução do projeto. A cada nova Sprint e novas rotas criadas, revisamos estas regras para manter o Delivery seguro de ponta a ponta.