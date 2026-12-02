const test = require("node:test");
const assert = require("node:assert/strict");
const { mapOrderPayload } = require("../utils/orderMapper");

const valid = {
  numeroPedido: "v1008947-01",
  valorTotal: 1500,
  dataCriacao: "2026-03-10T14:30:00Z",
  items: [{ idItem: "101", quantidadeItem: 2, valorItem: 750 }]
};

test("mapeia o payload externo para o modelo interno", () => {
  const order = mapOrderPayload(valid);
  assert.equal(order.orderId, "v1008947");
  assert.equal(order.value, 1500);
  assert.equal(order.creationDate.toISOString(), "2026-03-10T14:30:00.000Z");
  assert.deepEqual(order.items, [{ productId: 101, quantity: 2, price: 750 }]);
});

test("mantém o número do pedido quando não há sufixo", () => {
  assert.equal(mapOrderPayload({ ...valid, numeroPedido: "v123" }).orderId, "v123");
});

for (const [campo, valor] of [
  ["numeroPedido", undefined],
  ["valorTotal", "1500"],
  ["dataCriacao", "não é data"],
  ["items", []]
]) {
  test(`rejeita ${campo} inválido com status 400`, () => {
    assert.throws(() => mapOrderPayload({ ...valid, [campo]: valor }), { statusCode: 400 });
  });
}

test("rejeita idItem não numérico", () => {
  const body = { ...valid, items: [{ idItem: "abc", quantidadeItem: 1, valorItem: 1 }] };
  assert.throws(() => mapOrderPayload(body), /idItem/);
});

test("rejeita corpo vazio", () => {
  assert.throws(() => mapOrderPayload(undefined), { statusCode: 400 });
});
