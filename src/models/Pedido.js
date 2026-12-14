import * as regras from "../regras.js";
import ItemPedido from "./ItemPedido.js";
import { ErroValidacao } from "../erros.js";

export default class Pedido {
  #itens = [];

  constructor(bairro, hora, cupom = "", primeiraCompra = false) {
    this.bairro = bairro;
    this.hora = hora;
    this.cupom = cupom;
    this.primeiraCompra = primeiraCompra;
  }

  adicionarItem(produto, qtd) {
    if (!produto.temEstoque(qtd)) {
      throw new ErroValidacao(`${produto.nome}: sem estoque para ${qtd}`);
    }
    this.#itens.push(new ItemPedido(produto, qtd));
  }

  get itens() {
    return [...this.#itens];
  }

  subtotal() {
    return this.#itens.reduce((soma, item) => soma + item.subtotal(), 0);
  }

  validar() {
    if (regras.calcularTaxa(this.bairro) === 0) {
      throw new ErroValidacao(`não entregamos em ${this.bairro}`);
    }
    if (!regras.dentroDoHorario(this.hora)) {
      throw new ErroValidacao("pedidos só de 11h às 22h");
    }
    if (this.subtotal() < regras.PEDIDO_MINIMO) {
      throw new ErroValidacao("abaixo do mínimo de R$ 30,00 em itens");
    }
  }

  total() {
    this.validar();
    const subtotal = this.subtotal();
    const desconto = regras.calcularDesconto(subtotal, this.cupom, this.primeiraCompra);
    return subtotal - desconto + regras.calcularTaxa(this.bairro);
  }
}
