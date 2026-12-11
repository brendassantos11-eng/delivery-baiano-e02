// src/rotas/auth.js - rotas de autenticação e titularidade da conta
import { Router } from "express";
import * as controller from "../controllers/authController.js";
import { validarCadastro, validarLogin } from "../middlewares/validar.js";
import { autenticar } from "../middlewares/autenticar.js";

const rotas = Router();

rotas.post("/auth/cadastro", validarCadastro, controller.cadastro);
rotas.post("/auth/login", validarLogin, controller.login);
rotas.get("/auth/eu", autenticar, controller.eu);
rotas.delete("/auth/conta", autenticar, controller.excluirConta);

export default rotas;
