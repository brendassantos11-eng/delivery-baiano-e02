// src/regras.js - as regras do pedido da Dona Ju, em funções
// Dinheiro sempre em centavos inteiros.
// Nenhuma função daqui escreve na tela: recebe dados e devolve um resultado.

// Preços do cardápio da equipe, em centavos, na mesma ordem do index.html
const PRECOS = [1200, 1000, 4200, 3800, 1500, 600];
const PEDIDO_MINIMO = 3000;

// Soma preço vezes quantidade, prato por prato
function calcularSubtotal(precos, qtds) {
<<<<<<< HEAD
  let subtotal = 0;
for (let i = 0; i < precos.length; i++) {
    subtotal += precos[i] * qtds[i];
}
return subtotal;
=======
    let subtotal = 0;
    for (let i = 0; i < precos.length; i++) {
        subtotal += precos[i] * qtds[i];
    }
    return subtotal;
>>>>>>> origin/main
}

// Taxa de entrega pelo bairro; 0 quer dizer que não entregamos lá
function calcularTaxa(bairro) {
<<<<<<< HEAD
switch (bairro) {
    case "Rio Vermelho":
    return 500;
    case "Barra":
    return 600;
    case "Pituba":
    return 700;
    case "Itapuã":
    return 900;
    default:
    return 0;
}
=======
    switch (bairro) {
        case "Rio Vermelho":
            return 500;
        case "Barra":
            return 600;
        case "Pituba":
            return 700;
        case "Itapuã":
            return 900;
        default:
            return 0;
    }
>>>>>>> origin/main
}

// Cupom PRIMEIRA10: 10% nos itens, só na primeira compra
function calcularDesconto(subtotal, cupom, primeiraCompra) {
const valeCupom = cupom === "PRIMEIRA10" && primeiraCompra;
  return valeCupom ? Math.round((subtotal * 10) / 100) : 0;
}

// Pedidos das 11h às 22h; 22h em ponto já recusa
function dentroDoHorario(hora) {
return hora >= 11 && hora < 22;
}

// Devolve o motivo da recusa, ou "" quando o pedido pode seguir
function motivoDaRecusa(pedido) {
<<<<<<< HEAD
if (calcularTaxa(pedido.bairro) === 0) {
    return `não entregamos em ${pedido.bairro}`;
}
if (!dentroDoHorario(pedido.hora)) {
    return "pedidos só das 11h às 22h";
}
if (calcularSubtotal(PRECOS, pedido.qtds) < PEDIDO_MINIMO) {
    return "abaixo do mínimo de R$ 30,00 em itens";
}
return "";
=======
    if (calcularTaxa(pedido.bairro) === 0) {
        return `não entregamos em ${pedido.bairro}`;
    }
    if (!dentroDoHorario(pedido.hora)) {
        return "pedidos só das 11h às 22h";
    }
    if (calcularSubtotal(PRECOS, pedido.qtds) < PEDIDO_MINIMO) {
        return "abaixo do mínimo de R$ 30,00 em itens";
    }
    return "";
>>>>>>> origin/main
}

// Total: itens, menos o desconto, mais a taxa de entrega
function calcularTotal(pedido) {
<<<<<<< HEAD
const subtotal = calcularSubtotal(PRECOS, pedido.qtds);
const desconto = calcularDesconto(subtotal, pedido.cupom, pedido.primeiraCompra);
const taxaEntrega = calcularTaxa(pedido.bairro);

return subtotal - desconto + taxaEntrega;
}

// Exporta as funções para o testar-regras.js conseguir usar
if (typeof module !== "undefined") {
module.exports = {
    calcularSubtotal,
    calcularTaxa,
    calcularDesconto,
    dentroDoHorario,
    motivoDaRecusa,
    calcularTotal,
};
=======
    const subtotal = calcularSubtotal(PRECOS, pedido.qtds);
    const desconto = calcularDesconto(subtotal, pedido.cupom, pedido.primeiraCompra);
    const taxaEntrega = calcularTaxa(pedido.bairro);
    
    return subtotal - desconto + taxaEntrega;
>>>>>>> origin/main
}