// src/controllers/pedidoController.js - lê a requisição, chama o serviço, responde
import * as servico from "../services/pedidoService.js";

// POST /pedidos
export async function criar(req, res) {
  const pedido = await servico.criarPedido(req.body ?? {}, req.usuario);
  res.status(201).json(pedido);
}

// GET /pedidos/meus
export async function meus(req, res) {
  const pedidos = await servico.listarMeusPedidos(req.usuario.id);
  res.json(pedidos);
}

// GET /pedidos/fila (e GET /pedidos)
export async function fila(req, res) {
  const pedidos = await servico.listarFilaCozinha();
  res.json(pedidos);
}

// GET /pedidos/7
export async function buscar(req, res) {
  const pedido = await servico.buscarPedido(Number(req.params.id), req.usuario);
  res.json(pedido);
}

// PATCH /pedidos/7/status
export async function mudarStatus(req, res) {
  const { status } = req.body ?? {};
  const pedido = await servico.mudarStatus(Number(req.params.id), status);
  res.json(pedido);
}
