import fs from "node:fs/promises";
import path from "node:path";

const ARQUIVO = path.resolve("data/pedidos.json");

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

async function gravarTodos(pedidos) {
  await fs.mkdir(path.dirname(ARQUIVO), { recursive: true });
  await fs.writeFile(ARQUIVO, JSON.stringify(pedidos, null, 2), "utf-8");
}

export async function salvar(dadosPedido) {
  const pedidos = await lerTodos();
  const proximoId = pedidos.length > 0 ? Math.max(...pedidos.map((p) => p.id)) + 1 : 1;
  const novoPedido = {
    id: proximoId,
    status: "recebido",
    ...dadosPedido,
  };
  pedidos.push(novoPedido);
  await gravarTodos(pedidos);
  return novoPedido;
}

export async function buscarPorId(id) {
  const pedidos = await lerTodos();
  return pedidos.find((p) => p.id === Number(id)) || null;
}

export async function listarPorUsuario(usuarioId) {
  const pedidos = await lerTodos();
  return pedidos.filter((p) => p.usuarioId === usuarioId);
}

export async function listarPorStatus(statusPermitidos) {
  const pedidos = await lerTodos();
  return pedidos.filter((p) => statusPermitidos.includes(p.status));
}

export async function atualizarStatus(id, status) {
  const pedidos = await lerTodos();
  const pedido = pedidos.find((p) => p.id === Number(id));
  if (!pedido) {
    return null;
  }
  pedido.status = status;
  await gravarTodos(pedidos);
  return pedido;
}
