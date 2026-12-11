const Produto = require('./models/Produto.js');
const Pedido = require('./models/Pedido.js');

const formatarReais = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const acaraje = new Produto('p1', 'Acarajé Completo', 'Pratos', 2000, 10);
const suco = new Produto('p2', 'Suco de Cajá', 'Bebidas', 1000, 10);

// Pedido 1: 2 Acarajés (4000) + Taxa Barra (600) = 4600 (R$ 46,00)
const pedido1 = new Pedido('Barra', 12);
pedido1.adicionarItem(acaraje, 2);
const total1 = pedido1.total();

console.log('Pedido 1:', formatarReais(total1));
console.assert(total1 === 4600, `Esperado 4600, recebeu ${total1}`);

// Pedido 2: 1 Acarajé (2000) + 1 Suco (1000) = 3000 - 10% PRIMEIRA10 (300) + Taxa (500) = 3200 (R$ 32,00)
const pedido2 = new Pedido('Pituba', 12, 'PRIMEIRA10', true);
pedido2.adicionarItem(acaraje, 1);
pedido2.adicionarItem(suco, 1);
const total2 = pedido2.total();

console.log('Pedido 2:', formatarReais(total2));
console.assert(total2 === 3200, `Esperado 3200, recebeu ${total2}`);
