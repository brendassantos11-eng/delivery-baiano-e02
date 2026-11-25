import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ARQUIVO = path.resolve("src/dados/pedidos.json"); // ajuste o caminho se o arquivo JSON da equipe tiver outro nome/pasta

export async function listar() {
try {
    const conteudo = await readFile(ARQUIVO, "utf-8");
    return JSON.parse(conteudo);
} catch (err) {
    if (err.code === "ENOENT") {
    return [];
    }
    throw err;
}
}

// Troca só o status do pedido e grava; devolve o pedido, ou undefined se não existe
export async function atualizarStatus(id, status) {
const pedidos = await listar();
const pedido = pedidos.find((p) => p.id === id);
if (!pedido) {
    return undefined;
}
pedido.status = status;
await writeFile(ARQUIVO, JSON.stringify(pedidos, null, 2), "utf-8");
return pedido;
}