const PEDIDO_MINIMO = 3000;

// O pedido do cliente
const itens = [
  { nome: "Acarajé", precoCentavos: 1200, quantidade: 2 },
  { nome: "Cocada", precoCentavos: 600, quantidade: 1 }
];
const bairro = "Barra";
const cupom = "PRIMEIRA10";

// 1. Soma dos itens
let subtotal = 0;
for (let i = 0; i < itens.length; i++) {
  subtotal = subtotal + itens[i].precoCentavos * itens[i].quantidade;
}

// 2. Taxa de entrega do bairro
let taxaEntrega = 0;
if (bairro === "Rio Vermelho") {
  taxaEntrega = 500;
} else if (bairro === "Barra") {
  taxaEntrega = 600; // CORRIGIDO: alterado de 6 para 600 centavos (R$ 6,00)
} else if (bairro === "Pituba") {
  taxaEntrega = 700;
} else if (bairro === "Itapuã") {
  taxaEntrega = 900;
}

// 3. Desconto do cupom
let desconto = 0;
if (cupom === "PRIMEIRA10") {
  desconto = subtotal * 10 / 100; // CORRIGIDO: removido o somatório da taxa de entrega
}

// 4. Total do pedido
const total = subtotal - desconto + taxaEntrega;

// 5. Pedido mínimo
let aceito = false;
if (subtotal >= PEDIDO_MINIMO) { // CORRIGIDO: alterado de '>' para '>=' para aceitar exatamente R$ 30,00
  aceito = true;
}

// Resultado. O R$ aparece só aqui, na hora de mostrar.
console.log("Itens:    R$ " + (subtotal / 100).toFixed(2).replace(".", ","));
console.log("Desconto: R$ " + (desconto / 100).toFixed(2).replace(".", ","));
console.log("Taxa:     R$ " + (taxaEntrega / 100).toFixed(2).replace(".", ","));
console.log("Total:    R$ " + (total / 100).toFixed(2).replace(".", ","));
if (aceito) {
  console.log("Pedido aceito");
} else {
  console.log("Pedido recusado: o mínimo é R$ 30,00 em itens");
}