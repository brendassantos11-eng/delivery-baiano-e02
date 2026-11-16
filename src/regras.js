// src/regras.js - as regras do pedido da Dona Ju, em funções
// Dinheiro sempre em centavos inteiros.
// Nenhuma função daqui escreve na tela: recebe dados e devolve um resultado.

// Preços do cardápio da equipe, em centavos, na mesma ordem do index.html
<<<<<<< HEAD
const PRECOS = [1200, 1000, 4200, 3800, 1500, 600];
=======
const PRECOS = [1200, 1000, 4200, 3800, 1500, 600]; // centavos
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
const PEDIDO_MINIMO = 3000;

// Soma preço vezes quantidade, prato por prato
function calcularSubtotal(precos, qtds) {
<<<<<<< HEAD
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
=======
    // Se a função receber apenas um argumento (o array de quantidades dos testes), 
    // ela assume automaticamente o array global PRECOS.
    if (!qtds) {
        qtds = precos;
        precos = PRECOS;
    }
    
    let subtotal = 0;
    for (let i = 0; i < precos.length; i++) {
        subtotal += (precos[i] || 0) * (qtds[i] || 0);
    }
    return subtotal;
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
}

// Taxa de entrega pelo bairro; 0 quer dizer que não entregamos lá
function calcularTaxa(bairro) {
<<<<<<< HEAD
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
=======
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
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
<<<<<<< HEAD
>>>>>>> origin/main
=======
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
}

// Cupom PRIMEIRA10: 10% nos itens, só na primeira compra
function calcularDesconto(subtotal, cupom, primeiraCompra) {
<<<<<<< HEAD
const valeCupom = cupom === "PRIMEIRA10" && primeiraCompra;
  return valeCupom ? Math.round((subtotal * 10) / 100) : 0;
=======
    const valeCupom = cupom === "PRIMEIRA10" && primeiraCompra;
    return valeCupom ? Math.round((subtotal * 10) / 100) : 0;
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
}

// Pedidos das 11h às 22h; 22h em ponto já recusa
function dentroDoHorario(hora) {
<<<<<<< HEAD
return hora >= 11 && hora < 22;
=======
    return hora >= 11 && hora < 22;
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
}

// Devolve o motivo da recusa, ou "" quando o pedido pode seguir
function motivoDaRecusa(pedido) {
<<<<<<< HEAD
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
=======
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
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
<<<<<<< HEAD
>>>>>>> origin/main
=======
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
}

// Total: itens, menos o desconto, mais a taxa de entrega
function calcularTotal(pedido) {
<<<<<<< HEAD
<<<<<<< HEAD
const subtotal = calcularSubtotal(PRECOS, pedido.qtds);
const desconto = calcularDesconto(subtotal, pedido.cupom, pedido.primeiraCompra);
const taxaEntrega = calcularTaxa(pedido.bairro);

return subtotal - desconto + taxaEntrega;
}

// Exporta as funções para o testar-regras.js conseguir usar
if (typeof module !== "undefined") {
=======
    const subtotal = calcularSubtotal(PRECOS, pedido.qtds);
    const desconto = calcularDesconto(subtotal, pedido.cupom, pedido.primeiraCompra);
    const taxaEntrega = calcularTaxa(pedido.bairro);
    
    return subtotal - desconto + taxaEntrega;
}

// EXPORTAÇÃO DAS FUNÇÕES (Obrigatório para o require funcionar)
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
module.exports = {
    calcularSubtotal,
    calcularTaxa,
    calcularDesconto,
    dentroDoHorario,
    motivoDaRecusa,
<<<<<<< HEAD
    calcularTotal,
};
=======
    const subtotal = calcularSubtotal(PRECOS, pedido.qtds);
    const desconto = calcularDesconto(subtotal, pedido.cupom, pedido.primeiraCompra);
    const taxaEntrega = calcularTaxa(pedido.bairro);
    
    return subtotal - desconto + taxaEntrega;
>>>>>>> origin/main
}
=======
    calcularTotal
};
>>>>>>> 2ee5767 (Adiciona testes de cardápio e ficheiros)
