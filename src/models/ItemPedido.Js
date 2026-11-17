class ItemPedido {
  constructor(produto, quantidade) {
    if (!produto) throw new Error('Produto obrigatório');
    if (!Number.isInteger(quantidade) || quantidade <= 0) {
      throw new Error('Quantidade deve ser inteiro positivo');
    }

    this.produto = produto;
    this.quantidade = quantidade;
  }

  subtotal() {
    const preco = this.produto.precoEmCentavos ?? this.produto.preco;
    return preco * this.quantidade;
  }
}

module.exports = ItemPedido;
