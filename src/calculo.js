
// src/calculo.js - o total de um pedido do delivery

// Dinheiro sempre em centavos inteiros. R$ só na hora de mostrar.

// Rodar na pasta do projeto:
// node src/calculo.js

const PRATOS = [
    "Acarajé",
    "Abará",
    "Moqueca de peixe",
    "Bobó de camarão",
    "Vatapá",
    "Outro prato"
];

const PRECOS = [1200, 1000, 4200, 3800, 1500, 600]; // centavos

// 2. CONFIGURAÇÕES

const PEDIDO_MINIMO = 3000; // R$ 30,00

const reais = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

// 3. CENÁRIOS DE TESTE

const CENARIOS = [
    {
        bairro: "Rio Vermelho",
        horaH: "12:00",
        primeiraCompra: false,
        cupom: false,
        quantidades: [2, 1, 0, 0, 0, 1]
    },
    {
        bairro: "Boca do Rio",
        horaH: "14:00",
        primeiraCompra: true,
        cupom: true,
        quantidades: [0, 0, 0, 2, 3, 0]
    },
    {
        bairro: "Barra",
        horaH: "13:00",
        primeiraCompra: false,
        cupom: false,
        quantidades: [1, 0, 0, 0, 0, 1]
    },
    {
        bairro: "Pituba",
        horaH: "22:00",
        primeiraCompra: false,
        cupom: false,
        quantidades: [0, 0, 1, 0, 0, 0]
    },
    {
        bairro: "Bairro fora da área",
        horaH: "19:00",
        primeiraCompra: false,
        cupom: false,
        quantidades: [0, 0, 1, 0, 0, 0]
    }
];

// 4. PROCESSAMENTO DOS PEDIDOS

for (let c = 0; c < CENARIOS.length; c++) {

    const bairro = CENARIOS[c].bairro;
    const horaH = CENARIOS[c].horaH;
    const qtds = CENARIOS[c].quantidades;

    console.log("\n================================");
    console.log(`Cenário ${c + 1}: ${bairro}, ${horaH}`);
    console.log("================================");

    // 5. CÁLCULO DO SUBTOTAL

    let subtotal = 0;
    let totalItens = 0;

    for (let i = 0; i < PRECOS.length; i++) {

        if (qtds[i] === 0) {
            continue;
        }

        subtotal += PRECOS[i] * qtds[i];
        totalItens += qtds[i];

        console.log(`  ${qtds[i]} x ${PRATOS[i]}`);
    }

    const palavra = totalItens === 1 ? "item" : "itens";

    console.log(
        `${totalItens} ${palavra}: ${reais.format(subtotal / 100)}`
    );

    // 6. TAXA DE ENTREGA PELO BAIRRO

    let taxa = 0;

    switch (bairro) {

        case "Rio Vermelho":
            taxa = 500;
            break;

        case "Barra":
            taxa = 700;
            break;

        case "Pituba":
            taxa = 800;
            break;

        case "Boca do Rio":
            taxa = 600;
            break;

        default:
            taxa = 0;
    }

    // 7. VERIFICAÇÃO DAS REGRAS

    // Pedido mínimo sobre os itens, antes do desconto.
    // Horário permitido: das 09h até antes das 22h.

    if (taxa === 0) {

        console.log(
            `Recusado: não entregamos em ${bairro}.`
        );

    } else if (horaH < "11:00" || horaH >= "22:00") {

        console.log(
            "Recusado: pedidos só das 09h às 22h."
        );

    } else if (subtotal < PEDIDO_MINIMO) {

        const falta = PEDIDO_MINIMO - subtotal;

        console.log(
            `Recusado: faltam ${reais.format(falta / 100)} para o mínimo de ${reais.format(PEDIDO_MINIMO / 100)}.`
        );

    } else {

        console.log("Pedido atingiu o valor mínimo.");

        // 8. TAXA DE ENTREGA

        console.log(
            `Taxa de entrega: ${reais.format(taxa / 100)}`
        );

        // 9. DESCONTO DE CUPOM

        let desconto = 0;

        // 10% somente na primeira compra com cupom.
        // A taxa de entrega não recebe desconto.

        if (
            CENARIOS[c].primeiraCompra &&
            CENARIOS[c].cupom
        ) {

            desconto = subtotal * 0.10;

            console.log("Cupom aplicado: 10%");

        }

        // 10. CÁLCULO DO VALOR FINAL

        const valorFinal = subtotal - desconto + taxa;

        console.log(
            `Desconto: ${reais.format(desconto / 100)}`
        );

        console.log(
            `Valor final: ${reais.format(valorFinal / 100)}`
        );

        console.log("Pedido processado!");
    }
}
