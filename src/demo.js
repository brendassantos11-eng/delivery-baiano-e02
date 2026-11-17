const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function formatarReais(centavos) {
    return reais.format(centavos / 100);
}

    console.log(formatarReais(5000));

    function calcularGorjeta(conta){
    return Math.round((conta * 10) / 100);
}

function dividirConta(total, pessoas){
    return Math.round(total / pessoas);
}

const conta = 8750;
const pessoas = 3;

const gorjeta = calcularGorjeta(conta);
const total = conta + gorjeta;

console.log(`Conta: ${formatarReais(conta)}`);
console.log(`Gorjeta: ${formatarReais(gorjeta)}`);
console.log(`Total: ${formatarReais(total)}`);
console.log(`Cada um: (${pessoas}): ${formatarReais(dividirConta(total, pessoas))}`);

