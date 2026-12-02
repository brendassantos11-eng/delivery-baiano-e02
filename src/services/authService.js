const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');
const usuarioRepository = require('../repositories/usuarioArquivoRepository');
const { ErroNaoAutenticado } = require('../erros'); // Verifique se há outros erros importados no slide (ex: ErroValidacao ou ErroConflito)

async function cadastrar({ nome, email, senha }) {
  // 1. Verificar se o e-mail já está cadastrado
  const usuarioExistente = await usuarioRepository.buscarPorEmail(email);
  if (usuarioExistente) {
    // Ajuste o tipo de erro conforme o slide da Aula 24 (ex: new Error('E-mail já cadastrado') ou classe de erro do src/erros.js)
    throw new Error('E-mail já cadastrado.');
  }

  // 2. Gerar o hash da senha com salt (custo 10 é o padrão)
  const senhaHash = await bcrypt.hash(senha, 10);

  // 3. Salvar o usuário no repositório (nunca salvar a senha pura)
  const novoUsuario = await usuarioRepository.criar({
    nome,
    email,
    senhaHash,
  });

  // 4. Retornar os dados do usuário sem o hash da senha
  return {
    id: novoUsuario.id,
    nome: novoUsuario.nome,
    email: novoUsuario.email,
  };
}

async function entrar({ email, senha }) {
  // 1. Buscar o usuário pelo e-mail
  const usuario = await usuarioRepository.buscarPorEmail(email);
  if (!usuario) {
    throw new ErroNaoAutenticado('E-mail ou senha inválidos.');
  }

  // 2. Comparar a senha enviada com o hash salvo
  const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);
  if (!senhaValida) {
    throw new ErroNaoAutenticado('E-mail ou senha inválidos.');
  }

  // 3. Gerar o token JWT (sem colocar a senha ou o hash no payload)
  const token = jwt.sign(
    { id: usuario.id, email: usuario.email },
    authConfig.segredo, // Confira nos slides se a propriedade em src/config/auth.js se chama segredo, secret ou JWT_SECRET
    { expiresIn: authConfig.expiraEm } // Confira se o nome é expiraEm ou expiresIn
  );

  return {
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
    },
  };
}

async function buscarUsuario(id) {
  const usuario = await usuarioRepository.buscarPorId(id);
  if (!usuario) {
    throw new ErroNaoAutenticado('Usuário não encontrado.');
  }

  return {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
  };
}

module.exports = {
  cadastrar,
  entrar,
  buscarUsuario,
};