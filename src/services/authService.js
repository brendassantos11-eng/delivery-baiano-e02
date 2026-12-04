// src/services/authService.js - cadastro, login e busca de usuário com perfis
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { SEGREDO_JWT, VALIDADE_TOKEN } from "../config/auth.js";
import * as usuarioRepository from "../repositories/usuarioArquivoRepository.js";
import { ErroValidacao, ErroNaoAutenticado } from "../erros.js";

const CUSTO = 10;
const PERFIS = ["cliente", "cozinha", "admin"];
const VERSAO_AVISO = "2026-12-04"; // muda quando o texto do public/privacidade.html mudar

// Cria a conta e a senha vira hash. Pelo site, o perfil é sempre cliente:
// só o src/criar-usuario.js, no terminal, cria cozinha e admin
export async function cadastrar({ nome, email, telefone, senha, aceitouPrivacidade }, perfil = "cliente") {
  if (!PERFIS.includes(perfil)) {
    throw new ErroValidacao("perfil inválido");
  }

  // 1. Verificar se o e-mail já está cadastrado
  const usuarioExistente = await usuarioRepository.buscarPorEmail(email);
  if (usuarioExistente) {
    throw new ErroValidacao("E-mail já cadastrado.");
  }

  // 2. Gerar o hash da senha com salt
  const senhaHash = await bcrypt.hash(senha, CUSTO);

  // A prova do consentimento: qual versão do aviso a pessoa aceitou, e quando
  const consentimento = aceitouPrivacidade
    ? { versao: VERSAO_AVISO, em: new Date().toISOString() }
    : null;

  // 3. Salvar o usuário no repositório (nunca salvar a senha pura)
  const novoUsuario = await usuarioRepository.salvar({
    nome,
    email,
    telefone,
    senhaHash,
    perfil,
    consentimento,
  });

  // 4. Retornar os dados do usuário sem o hash da senha
  return {
    id: novoUsuario.id,
    nome: novoUsuario.nome,
    email: novoUsuario.email,
    perfil: novoUsuario.perfil,
    consentimento: novoUsuario.consentimento,
  };
}

export async function entrar({ email, senha }) {
  // 1. Buscar o usuário pelo e-mail
  const usuario = await usuarioRepository.buscarPorEmail(email);
  if (!usuario) {
    throw new ErroNaoAutenticado("E-mail ou senha inválidos.");
  }

  // 2. Comparar a senha enviada com o hash salvo
  const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);
  if (!senhaValida) {
    throw new ErroNaoAutenticado("E-mail ou senha inválidos.");
  }

  const perfil = usuario.perfil ?? "cliente";

  // 3. Gerar o token JWT (sem colocar a senha ou o hash no payload)
  const token = jwt.sign(
    { id: usuario.id, email: usuario.email, perfil },
    SEGREDO_JWT,
    { expiresIn: VALIDADE_TOKEN }
  );

  return {
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      perfil,
    },
  };
}

export async function buscarUsuario(id) {
  const usuario = await usuarioRepository.buscarPorId(id);
  if (!usuario) {
    throw new ErroNaoAutenticado("Usuário não encontrado.");
  }

  return {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    perfil: usuario.perfil ?? "cliente",
  };
}
