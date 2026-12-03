import { validarCadastro, validarLogin } from "../middlewares/validar.js";
rotas.post("/auth/cadastro", validarCadastro, controller.cadastro);
rotas.post("/auth/login", validarLogin, controller.login);
