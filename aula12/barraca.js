const CARDAPIO = [
    { id: 1, nome: "Água de coco", preco: 700, disponivel: true },
    { id: 2, nome: "Queijo coalho", preco: 800, disponivel: true },
    { id: 3, nome: "Suco de cajá", preco: 900, disponivel: true },
    { id: 4, nome: "Picolé", preco: 500, disponivel: false },
    { id: 5, nome: "Cadeira", preco: 1500, disponivel: true },
    { id: 6, nome: "Guarda-sol", preco: 2000, disponivel: true }
];
// a comanda da mesa 3: o id do item e a quantidade
const comanda = [
    { id: 1, qtd: 2 },
    { id: 2, qtd: 3 },
    { id: 5, qtd: 2 },
    { id: 6, qtd: 1 }
];

function formatarReais(centavos) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(centavos / 100);
}

function buscarItem(id) {
    return CARDAPIO.find(item => item.id === id);
}

function listarDisponiveis() {
    return CARDAPIO
        .filter(item => item.disponivel)
        .map(item => item.nome);
}

function calcularSubtotal(comanda) {
    return comanda.reduce((total, linha) => {
        const item = buscarItem(linha.id);

        if (!item || !item.disponivel) {
            return total;
        }

        return total + (item.preco * linha.qtd);
    }, 0);
}

function calcularServico(subtotal) {
    return Math.round(subtotal * TAXA_SERVICO / 100);
}

function calcularDesconto(subtotal) {
    if (subtotal > DESCONTO_ACIMA_DE) {
        return VALOR_DESCONTO;
    }

    return 0;
}

function calcularTotal(comanda) {
    const subtotal = calcularSubtotal(comanda);
    const servico = calcularServico(subtotal);
    const desconto = calcularDesconto(subtotal);

    return subtotal + servico - desconto;
}

function dividirConta(total, pessoas) {
    if (pessoas <= 0) {
        return 0;
    }

    return Math.ceil(total / pessoas);
}

function fecharConta(comanda) {
    for (const linha of comanda) {
        const item = buscarItem(linha.id);

        if (!item || !item.disponivel) {
            continue;
        }

        const valor = item.preco * linha.qtd;

        console.log(
            `${linha.qtd} x ${item.nome} = ${formatarReais(valor)}`
        );
    }

    const subtotal = calcularSubtotal(comanda);
    const servico = calcularServico(subtotal);
    const desconto = calcularDesconto(subtotal);
    const total = calcularTotal(comanda);

    console.log(`Subtotal: ${formatarReais(subtotal)}`);
    console.log(`Serviço (${TAXA_SERVICO}%): ${formatarReais(servico)}`);
    console.log(`Desconto: ${formatarReais(desconto)}`);
    console.log(`Total: ${formatarReais(total)}`);
}

console.assert(
    buscarItem(5).nome === "Cadeira",
    "Erro ao buscar cadeira"
);

console.assert(
    buscarItem(99) === undefined,
    "Erro ao verificar item inexistente"
);

console.assert(
    listarDisponiveis().length === 5,
    "Erro ao listar itens disponíveis"
);

console.assert(
    calcularSubtotal(comanda) === 8800,
    "Erro no cálculo do subtotal"
);

console.assert(
    calcularServico(8800) === 880,
    "Erro no cálculo do serviço"
);

console.assert(
    calcularDesconto(8000) === 0,
    "Erro: não deve ter desconto em R$ 80,00"
);

console.assert(
    calcularDesconto(8001) === VALOR_DESCONTO,
    "Erro no cálculo do desconto"
);

console.assert(
    calcularTotal(comanda) === 9180,
    "Erro no cálculo do total"
);

console.assert(
    calcularTotal([
        { id: 3, qtd: 1 },
        { id: 2, qtd: 1 }
    ]) === 1870,
    "Erro no cálculo da conta sem desconto"
);

console.assert(
    dividirConta(9180, 4) === 2295,
    "Erro no desafio: R$ 91,80 por 4 pessoas"
);

console.assert(
    dividirConta(1000, 3) === 334,
    "Erro no desafio: R$ 10,00 por 3 pessoas"
);

console.assert(
    dividirConta(9180, 0) === 0,
    "Erro no desafio: divisão por zero"
);

console.log(listarDisponiveis());

fecharConta(comanda);

console.log(
    `Total da conta: ${formatarReais(calcularTotal(comanda))}`
);

console.log(
    `Dividido para 4 pessoas: ${formatarReais(dividirConta(calcularTotal(comanda), 4))} cada`
);
