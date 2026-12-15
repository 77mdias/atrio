import assert from "node:assert/strict";
import { test } from "node:test";
import { frameForProgress, loadOrder, nearestLoaded } from "./frames.ts";

test("frameForProgress cobre do primeiro ao último quadro e segura fora da faixa", () => {
  assert.equal(frameForProgress(0, 180), 1);
  assert.equal(frameForProgress(1, 180), 180);
  assert.equal(frameForProgress(0.5, 181), 91);
  assert.equal(frameForProgress(-1, 180), 1);
  assert.equal(frameForProgress(2, 180), 180);
});

test("nearestLoaded devolve o vizinho pronto mais perto", () => {
  assert.equal(nearestLoaded(40, new Set([1, 33, 65])), 33);
  assert.equal(nearestLoaded(49, new Set([33, 65])), 33); // empate: o anterior
  assert.equal(nearestLoaded(7, new Set([7, 8])), 7);
});

test("loadOrder passa por todos os quadros uma vez, começando pelas duas pontas", () => {
  const order = loadOrder(120);
  assert.equal(order[0], 1);
  assert.equal(order.length, 120);
  assert.deepEqual([...order].sort((a, b) => a - b), Array.from({ length: 120 }, (_, i) => i + 1));
  assert.deepEqual(order.slice(0, 5), [1, 120, 33, 65, 97]);
});
