const test = require("node:test");
const assert = require("node:assert/strict");
const ML = require("../games/marche/logic.js");

test("Marche LEVELS has 4 levels with rounds", () => {
  assert.deepEqual(Object.keys(ML.LEVELS).sort(), ["1", "2", "3", "4"]);
  for (const n of [1, 2, 3, 4]) {
    assert.ok(ML.LEVELS[n].rounds >= 1);
  }
});

test("order generates valid orders", () => {
  for (let lv = 1; lv <= 4; lv++) {
    for (let i = 0; i < 20; i++) {
      const o = ML.order(lv, () => Math.random());
      assert.ok(o.client);
      assert.ok(o.items.length >= 1);
      assert.ok(o.items.length <= ML.LEVELS[lv].maxArticles);
      assert.ok(o.total > 0);
      if (ML.LEVELS[lv].pay) assert.ok(o.total >= 1);
      if (ML.LEVELS[lv].change) {
        assert.ok(o.given >= o.total);
        assert.equal(o.expectedChange, o.given - o.total);
      }
    }
  }
});

test("checkBasket exact match", () => {
  const items = [
    { id: "pomme", qty: 2 },
    { id: "pain", qty: 1 },
  ];
  assert.ok(ML.checkBasket(items, { pomme: 2, pain: 1 }));
  assert.ok(!ML.checkBasket(items, { pomme: 1, pain: 1 }));
  assert.ok(!ML.checkBasket(items, { pomme: 2, pain: 1, lait: 1 }));
  assert.ok(!ML.checkBasket(items, { pomme: 2 }));
});

test("speech contains article names", () => {
  const o = {
    items: [
      { name: "pomme", qty: 2 },
      { name: "pain", qty: 1 },
    ],
  };
  const s = ML.speech(o);
  assert.match(s, /pomme/);
  assert.match(s, /pain/);
});
