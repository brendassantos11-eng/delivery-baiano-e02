// src/services/pedidoService.js - as regras do pedido, sem req e sem res
import Produto from "../models/Produto.js";
import Pedido from "../models/Pedido.js";
import { buscarProduto } from "../dados/cardapio.js";
import * as repositorio from "../repositories/pedidoArquivoRepository.js";
import { ErroValidacao, ErroNaoEncontrado, ErroSemPermissao } from "../erros.js";

// Os status que um pedido pode ter, na ordem
const STATUS = ["recebido", "em preparo", "saiu para entrega", "entregue", "cancelado"];
const STATUS_FILA_COZINHA = ["recebido", "em preparo"];

// O prato do cardápio vira um Produto, que sabe conferir o estoque
function produtoDoCardapio(id) {
  const dados = buscarProduto(Number(id));
  if (!dados) {
    throw new ErroValidacao(`prato ${id} não existe`);
  }
  return new Produto(dados.id, dados.nome, dados.preco, dados.estoque, dados.ativo);
}

// Cria o pedido, valida e grava vinculando ao usuário dono
export async function criarPedido({ cliente, bairro, hora, cupom, primeiraCompra, itens }, usuario) {
  const nomeCliente = cliente ?? usuario?.nome ?? usuario?.email;
  if (!nomeCliente) {
    throw new ErroValidacao("informe o nome do cliente");
  }
  if (!Array.isArray(itens) || itens.length === 0) {
    throw new ErroValidacao("o pedido precisa de pelo menos um item");
  }
  const pedido = new Pedido(bairro, hora, cupom, primeiraCompra);
  for (const item of itens) {
    pedido.adicionarItem(produtoDoCardapio(item.id), item.qtd);
  }
  const total = pedido.total();
  const itensSalvos = pedido.itens.map((item) => ({
    id: item.produto?.id ?? item.id,
    nome: item.produto?.nome ?? item.nome,
    preco: item.produto?.preco ?? item.preco,
    qtd: item.qtd,
    subtotal: item.subtotal(),
  }));
  return repositorio.salvar({
    usuarioId: usuario?.id ?? null,
    cliente: nomeCliente,
    bairro: pedido.bairro,
    hora: pedido.hora,
    itens: itensSalvos,
    subtotal: pedido.subtotal(),
    total,
  });
}

// Lista apenas os pedidos do próprio usuário autenticado
export async function listarMeusPedidos(usuarioId) {
  return repositorio.listarPorUsuario(usuarioId);
}

// Lista a fila da cozinha (pedidos recebidos e em preparo)
export async function listarFilaCozinha() {
  return repositorio.listarPorStatus(STATUS_FILA_COZINHA);
}

// Um pedido pelo número (cliente só vê se for dono do pedido)
export async function buscarPedido(id, usuario) {
  const pedido = await repositorio.buscarPorId(id);
  if (!pedido) {
    throw new ErroNaoEncontrado(`pedido ${id} não existe`);
  }
  if (usuario?.perfil === "cliente" && pedido.usuarioId !== usuario.id) {
    throw new ErroSemPermissao("você só pode consultar os seus próprios pedidos");
  }
  return pedido;
}

// A cozinha muda só o status
export async function mudarStatus(id, status) {
  if (!STATUS.includes(status)) {
    throw new ErroValidacao(`status inválido. Use um destes: ${STATUS.join(", ")}`);
  }
  const pedido = await repositorio.atualizarStatus(id, status);
  if (!pedido) {
    throw new ErroNaoEncontrado(`pedido ${id} não existe`);
  }
  return pedido;
}
