const PEDIDO_MINIMO = 3000;

const itens = [
    { nome: "Acarajé", precoCentavos: 1200, quantidade: 2 },
    { nome: "Cocada", precoCentavos: 600, quantidade: 1 }
];
const bairro = "Barra";
const cupom = "PRIMEIRA10";

let subtotal = 0;
for (let i = 0; i < itens.length; i++) {
  subtotal = subtotal + itens[i].precoCentavos * itens[i].quantidade;
}

let taxaEntrega = 0;
if (bairro === "Rio Vermelho") {
    taxaEntrega = 500;
} else if (bairro === "Barra") {
    taxaEntrega = 600;
} else if (bairro === "Pituba") {
    taxaEntrega = 700;
} else if (bairro === "Itapuã") {
    taxaEntrega = 900;
}

let desconto = 0;
if (cupom === "PRIMEIRA10") {
  desconto = subtotal * 10 / 100;
}

const total = subtotal - desconto + taxaEntrega;

let aceito = false;
if (subtotal >= PEDIDO_MINIMO) {
    aceito = true;
}

console.log("Itens:    R$ " + (subtotal / 100).toFixed(2).replace(".", ","));
console.log("Desconto: R$ " + (desconto / 100).toFixed(2).replace(".", ","));
console.log("Taxa:     R$ " + (taxaEntrega / 100).toFixed(2).replace(".", ","));
console.log("Total:    R$ " + (total / 100).toFixed(2).replace(".", ","));
if (aceito) {
    console.log("Pedido aceito");
} else {
    console.log("Pedido recusado: o mínimo é R$ 30,00 em itens");
}