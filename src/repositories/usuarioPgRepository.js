// src/repositories/usuarioPgRepository.js — os utilizadores na tabela usuarios (Supabase)
// Mesmas funções do usuarioArquivoRepository: as outras camadas não mudam
import pool from "../db.js";

// A linha do banco (nome_com_underline) vira o objeto que a API já usa (camelCase)
function paraUsuario(linha) {
  if (!linha) {
    return undefined;
  }

  return {
    id: linha.id,
    nome: linha.nome,
    email: linha.email,
    telefone: linha.telefone,
    senhaHash: linha.senha_hash,
    perfil: linha.perfil,
    consentimento: linha.consentimento,
    criadoEm: linha.criado_em,
    removidoEm: linha.removido_em,
  };
}

// Todos os utilizadores, ordenados pelo id
export async function listar() {
  const { rows } = await pool.query("SELECT * FROM usuarios ORDER BY id");
  return rows.map(paraUsuario);
}

// O utilizador com esse e-mail, ou undefined (consulta parametrizada com $1)
export async function buscarPorEmail(email) {
  const { rows } = await pool.query(
    "SELECT * FROM usuarios WHERE email = $1",
    [email]
  );
  return paraUsuario(rows[0]);
}

// O utilizador com esse id, ou undefined
export async function buscarPorId(id) {
  const { rows } = await pool.query(
    "SELECT * FROM usuarios WHERE id = $1",
    [id]
  );
  return paraUsuario(rows[0]);
}

// Grava e devolve o utilizador com o id que o banco deu
export async function salvar(dados) {
  const { rows } = await pool.query(
    `INSERT INTO usuarios (nome, email, telefone, senha_hash, perfil, consentimento)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [
      dados.nome,
      dados.email,
      dados.telefone,
      dados.senhaHash,
      dados.perfil,
      dados.consentimento,
    ]
  );
  return paraUsuario(rows[0]);
}

// LGPD: apaga o que identifica a pessoa; o id mantém-se para os pedidos
export async function anonimizar(id) {
  await pool.query(
    `UPDATE usuarios
     SET nome = 'Cliente removido', email = NULL, telefone = NULL,
         senha_hash = NULL, consentimento = NULL, removido_em = now()
     WHERE id = $1`,
    [id]
  );
}
```[cite: 4]

E em **`src/services/authService.js`**, altera apenas a linha de importação do repositório de utilizadores para[cite: 4]:

```javascript
import * as repositorio from "../repositories/usuarioPgRepository.js";
```[cite: 4]

Confere também o teu `usuarioArquivoRepository.js` atual: se houver alguma função extra além de `listar`, `buscarPorEmail`, `buscarPorId`, `salvar` e `anonimizar`, adiciona a versão correspondente com `pool.query` e mantém intacta a linha do repositório de pedidos (`pedidoArquivoRepository.js`)[cite: 4].
