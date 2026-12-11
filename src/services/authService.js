// src/services/authService.js - cadastro, login, busca e exclusão de conta com auditoria
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { SEGREDO_JWT, VALIDADE_TOKEN } from "../config/auth.js";
import * as usuarioRepository from "../repositories/usuarioArquivoRepository.js";
import { registrarAuditoria } from "../utils/auditoria.js";
import { ErroValidacao, ErroNaoAutenticado, ErroNaoEncontrado } from "../erros.js";

const CUSTO = 10;
const PERFIS = ["cliente", "cozinha", "admin"];
const VERSAO_AVISO = "2026-12-04"; // muda quando o texto do public/privacidade.html mudar

export async function cadastrar({ nome, email, telefone, senha, aceitouPrivacidade }, perfil = "cliente") {
  if (!PERFIS.includes(perfil)) {
    throw new ErroValidacao("perfil inválido");
  }

  const usuarioExistente = await usuarioRepository.buscarPorEmail(email);
  if (usuarioExistente) {
    throw new ErroValidacao("E-mail já cadastrado.");
  }

  const senhaHash = await bcrypt.hash(senha, CUSTO);

  const consentimento = aceitouPrivacidade
    ? { versao: VERSAO_AVISO, em: new Date().toISOString() }
    : null;

  const novoUsuario = await usuarioRepository.salvar({
    nome,
    email,
    telefone,
    senhaHash,
    perfil,
    consentimento,
  });

  await registrarAuditoria({
    acao: "USUARIO_CADASTRADO",
    usuarioId: novoUsuario.id,
    email: novoUsuario.email,
  });

  return {
    id: novoUsuario.id,
    nome: novoUsuario.nome,
    email: novoUsuario.email,
    perfil: novoUsuario.perfil,
    consentimento: novoUsuario.consentimento,
  };
}

export async function entrar({ email, senha }) {
  const usuario = await usuarioRepository.buscarPorEmail(email);
  if (!usuario) {
    await registrarAuditoria({ acao: "LOGIN_FALHOU", email, detalhes: "email_nao_encontrado" });
    throw new ErroNaoAutenticado("E-mail ou senha inválidos.");
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);
  if (!senhaValida) {
    await registrarAuditoria({
      acao: "LOGIN_FALHOU",
      usuarioId: usuario.id,
      email,
      detalhes: "senha_incorreta",
    });
    throw new ErroNaoAutenticado("E-mail ou senha inválidos.");
  }

  const perfil = usuario.perfil ?? "cliente";

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email, perfil },
    SEGREDO_JWT,
    { expiresIn: VALIDADE_TOKEN }
  );

  await registrarAuditoria({
    acao: "LOGIN_SUCESSO",
    usuarioId: usuario.id,
    email: usuario.email,
  });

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

export async function excluirConta(id) {
  const usuario = await usuarioRepository.buscarPorId(id);
  if (!usuario) {
    throw new ErroNaoEncontrado("Usuário não encontrado.");
  }

  await usuarioRepository.excluirPorId(id);

  await registrarAuditoria({
    acao: "CONTA_EXCLUIDA",
    usuarioId: usuario.id,
    email: usuario.email,
  });
}
