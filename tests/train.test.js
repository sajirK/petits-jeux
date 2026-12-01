const test = require("node:test");
const assert = require("node:assert/strict");
const TL = require("../games/train/logic.js");

test("Train LEVELS", () => {
  assert.deepEqual(Object.keys(TL.LEVELS).sort(), ["1", "2", "3", "4"]);
});

test("model generates correct length", () => {
  for (let lv = 1; lv <= 4; lv++) {
    for (let i = 0; i < 10; i++) {
      const m = TL.model(lv);
      assert.equal(m.length, TL.LEVELS[lv].wagons);
      m.forEach((w) => assert.ok(w.key && w.e));
    }
  }
});

test("check order", () => {
  const m = [{ key: "a" }, { key: "b" }, { key: "c" }];
  assert.ok(TL.check(m, [{ key: "a" }, { key: "b" }, { key: "c" }]));
  assert.ok(!TL.check(m, [{ key: "a" }, { key: "c" }, { key: "b" }]));
  assert.ok(!TL.check(m, [{ key: "a" }, { key: "b" }]));
});
