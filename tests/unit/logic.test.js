const { crearItem } = require("../../src/logic");

test("no permite stock negativo", () => {
  expect(() => crearItem("Aspirina", -5)).toThrow();
});
