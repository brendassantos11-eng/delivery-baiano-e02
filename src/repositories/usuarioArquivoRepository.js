import fs from "node:fs/promises";
import path from "node:path";

const ARQUIVO = path.resolve("data/usuarios.json");

async function lerTodos() {
  try {
    const conteudo = await fs.readFile(ARQUIVO, "utf-8");
    return JSON.parse(conteudo);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      return [];
    }
    throw erro;
  }
}

async function gravarTodos(usuarios) {
  await fs.mkdir(path.dirname(ARQUIVO), { recursive: true });
  await fs.writeFile(ARQUIVO, JSON.stringify(usuarios, null, 2), "utf-8");
}

export async function salvar(dadosUsuario) {
  const usuarios = await lerTodos();
  const proximoId = usuarios.length > 0 ? Math.max(...usuarios.map((u) => u.id)) + 1 : 1;
  const novoUsuario = {
    id: proximoId,
    ...dadosUsuario,
  };
  usuarios.push(novoUsuario);
  await gravarTodos(usuarios);
  return novoUsuario;
}

export async function buscarPorEmail(email) {
  const usuarios = await lerTodos();
  return usuarios.find((u) => u.email === email) || null;
}

export async function buscarPorId(id) {
  const usuarios = await lerTodos();
  return usuarios.find((u) => u.id === Number(id)) || null;
}

export async function excluirPorId(id) {
  const usuarios = await lerTodos();
  const indice = usuarios.findIndex((u) => u.id === Number(id));
  if (indice === -1) {
    return false;
  }
  usuarios.splice(indice, 1);
  await gravarTodos(usuarios);
  return true;
}
