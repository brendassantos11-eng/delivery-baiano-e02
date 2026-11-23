// src/dados/cardapio.js
// o cardápio da Dona Ju, lido da planilha cardapio.csv
// preco em centavos; estoque: quantos tem hoje; ativo: aparece no cardápio hoje
import path from "node:path";
import { lerCardapioCsv } from "./importarCardapio.js";

const CARDAPIO = await lerCardapioCsv(path.join(import.meta.dirname, "cardapio.csv"));

export function listarAtivos() {
return CARDAPIO.filter((p) => p.ativo);
}

export function buscarProduto(id) {
return CARDAPIO.find((p) => p.id === id);
}

export default CARDAPIO;