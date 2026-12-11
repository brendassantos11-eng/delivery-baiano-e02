// src/rotas/pedidos.js - rotas de pedidos com autenticação e perfis
import { Router } from "express";
import * as controller from "../controllers/pedidoController.js";
import { autenticar } from "../middlewares/autenticar.js";
import { autorizar } from "../middlewares/autorizar.js";

const rotas = Router();

// Criar pedido: cliente e admin
rotas.post("/pedidos", autenticar, autorizar("cliente", "admin"), controller.criar);

// Pedidos do próprio cliente (vem ANTES de /pedidos/:id!)
rotas.get("/pedidos/meus", autenticar, autorizar("cliente", "admin"), controller.meus);

// Fila da cozinha: cozinha e admin
rotas.get("/pedidos/fila", autenticar, autorizar("cozinha", "admin"), controller.fila);
rotas.get("/pedidos", autenticar, autorizar("cozinha", "admin"), controller.fila);

// Detalhes de um pedido: cliente (se for dono), cozinha e admin
rotas.get("/pedidos/:id", autenticar, autorizar("cliente", "cozinha", "admin"), controller.buscar);

// Atualizar status do pedido: cozinha e admin
rotas.patch("/pedidos/:id/status", autenticar, autorizar("cozinha", "admin"), controller.mudarStatus);

export default rotas;
