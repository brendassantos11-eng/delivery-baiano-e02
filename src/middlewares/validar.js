// src/middlewares/validar.js
// Confere o corpo antes de chegar no controller.
// Lista de permitidos: o que não tem o formato certo não passa.
// Depois de conferir, o req.body fica só com os campos conhecidos, já limpos.
import { ErroValidacao, ErroNaoAutenticado } from "../erros.js";

const NOME = /^[\p{L} '.-]{2,80}$/u; // letras (com acento), espaço, apóstrofo, ponto e hífen
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TELEFONE = /^\d{10,11}$/; // DDD e número, só dígitos

function texto(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

// POST /auth/cadastro
export function validarCadastro(req, res, next) {
  const corpo = req.body ?? {};
  const nome = texto(corpo.nome);
  const email = texto(corpo.email).toLowerCase();
  const telefone = texto(corpo.telefone).replace(/[\s().-]/g, "");
  const senha = corpo.senha;

  if (!NOME.test(nome)) {
    throw new ErroValidacao("nome inválido: só letras, de 2 a 80");
  }
  if (!EMAIL.test(email) || email.length > 120) {
    throw new ErroValidacao("e-mail inválido");
  }
  if (telefone && !TELEFONE.test(telefone)) {
    throw new ErroValidacao("telefone inválido: DDD e número, só dígitos");
  }
  if (typeof senha !== "string" || senha.length > 72) {
    throw new ErroValidacao("a senha precisa ser um texto de até 72 caracteres");
  }

  req.body = {
    nome,
    email,
    telefone: telefone || undefined,
    senha,
  };
  next();
}

// POST /auth/login: qualquer problema dá a mesma resposta do login errado
export function validarLogin(req, res, next) {
  const corpo = req.body ?? {};
  const email = texto(corpo.email).toLowerCase();
  const senha = typeof corpo.senha === "string" ? corpo.senha : "";

  if (!email || !senha || senha.length > 72) {
    throw new ErroNaoAutenticado("e-mail ou senha inválidos");
  }

  req.body = { email, senha };
  next();
}

// POST /pedidos
export function validarPedido(req, res, next) {
  const corpo = req.body ?? {};
  const cliente = texto(corpo.cliente);
  const bairro = texto(corpo.bairro);
  const { hora, itens } = corpo;

  if (!NOME.test(cliente)) {
    throw new ErroValidacao("nome do cliente inválido: só letras, de 2 a 80");
  }
  if (!bairro || bairro.length > 40) {
    throw new ErroValidacao("informe o bairro");
  }
  if (!Number.isInteger(hora) || hora < 0 || hora > 23) {
    throw new ErroValidacao("hora inválida: um número inteiro de 0 a 23");
  }
  if (!Array.isArray(itens) || itens.length < 1 || itens.length > 20) {
    throw new ErroValidacao("o pedido precisa de 1 a 20 itens");
  }
  for (const item of itens) {
    if (
      !Number.isInteger(item?.id) ||
      !Number.isInteger(item?.qtd) ||
      item.qtd < 1 ||
      item.qtd > 50
    ) {
      throw new ErroValidacao(
        "cada item precisa de id e qtd inteiros, qtd de 1 a 50"
      );
    }
  }

  req.body = {
    cliente,
    bairro,
    hora,
    itens: itens.map(({ id, qtd }) => ({ id, qtd })),
  };
  next();
}
```[cite: 14, 15]

Depois de colares e guardares o commit (`feat: cria middleware de validação`) na branch **`feat/validacao`**, abre o ficheiro **`src/rotas/auth.js`** (certificando-te de que continuas na branch `feat/validacao`) e clica no ícone de **lápis** para editar[cite: 16, 28]. Se quiseres, podes colar aqui o conteúdo atual de `src/rotas/auth.js` e eu mostro-te exatamente como fica.
