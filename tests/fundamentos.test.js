import test from "node:test";
import assert from "node:assert/strict";

import { calcularTotal } from "../src/fundamentos/02-funcoes.js";

test("Deve calcular o valor total da compra", () => {
  const resultado = calcularTotal(10,35);
  assert.equal(resultado, 350);
});


test("Deve retornar zero quando a quantidade for zero", () => {
  const resultado = calcularTotal(0, 35);
  assert.equal(resultado, 0);
}); 


