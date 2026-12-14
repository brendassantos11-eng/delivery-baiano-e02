import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("testes automaticos", () => {
  it("soma valores em centavos corretamente", () => {
    assert.equal(4200 + 1500, 5700);
  });
});
