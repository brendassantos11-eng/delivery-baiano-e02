import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calcularSubtotal, calcularTaxa, calcularDesconto, dentroDoHorario, motivoDaRecusa, calcularTotal, PEDIDO_MINIMO } from "../src/regras.js";

describe("Regras de negócio do Delivery Baiano", () => {
  it("deve calcular o subtotal corretamente em centavos", () => {
    assert.equal(calcularSubtotal([1200, 1000, 4200, 3800, 1500, 600], [1, 2, 0, 0, 0, 1]), 3800);
  });
  it("deve retornar a taxa de entrega correta por bairro", () => {
    assert.equal(calcularTaxa("Rio Vermelho"), 500);
    assert.equal(calcularTaxa("Barra"), 600);
    assert.equal(calcularTaxa("Pituba"), 700);
    assert.equal(calcularTaxa("Itapuã"), 900);
    assert.equal(calcularTaxa("Bairro Desconhecido"), 0);
  });
  it("deve aplicar 10% de desconto do cupom PRIMEIRA10 apenas na primeira compra", () => {
    assert.equal(calcularDesconto(4000, "PRIMEIRA10", true), 400);
    assert.equal(calcularDesconto(4000, "PRIMEIRA10", false), 0);
    assert.equal(calcularDesconto(4000, "OUTROCUPOM", true), 0);
  });
  it("deve validar o horário de funcionamento (11h às 22h)", () => {
    assert.equal(dentroDoHorario(10), false);
    assert.equal(dentroDoHorario(11), true);
    assert.equal(dentroDoHorario(18), true);
    assert.equal(dentroDoHorario(22), false);
  });
  it("deve recusar pedido abaixo do mínimo de R$ 30,00 em itens", () => {
    assert.equal(PEDIDO_MINIMO, 3000);
    assert.equal(motivoDaRecusa({ bairro: "Itapuã", hora: 12, qtds: [2, 0, 0, 0, 0, 0] }), "abaixo do mínimo de R$ 30,00 em itens");
  });
  it("deve recusar pedido fora do horário ou em bairro não atendido", () => {
    assert.equal(motivoDaRecusa({ bairro: "Barra", hora: 22, qtds: [0, 0, 1, 0, 0, 0] }), "pedidos só das 11h às 22h");
    assert.equal(motivoDaRecusa({ bairro: "Lauro de Freitas", hora: 14, qtds: [0, 0, 1, 0, 0, 0] }), "não entregamos em Lauro de Freitas");
  });
  it("deve calcular o total final aplicando desconto apenas nos itens e somando a taxa", () => {
    const p = { bairro: "Rio Vermelho", hora: 19, qtds: [0, 0, 1, 0, 0, 0], cupom: "PRIMEIRA10", primeiraCompra: true };
    assert.equal(motivoDaRecusa(p), "");
    assert.equal(calcularTotal(p), 4280);
  });
});
