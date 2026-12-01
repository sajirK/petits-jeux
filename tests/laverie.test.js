const test = require("node:test");
const assert = require("node:assert/strict");
const LL = require("../games/laverie/logic.js");

test("Laverie LEVELS", () => {
  assert.deepEqual(Object.keys(LL.LEVELS).sort(), ["1", "2", "3", "4"]);
});

test("setup produces items and colors", () => {
  for (let lv = 1; lv <= 4; lv++) {
    const s = LL.setup(lv);
    assert.ok(s.colors.length >= 2);
    assert.ok(s.items.length >= 4);
  }
});

test("isCleanBasket", () => {
  assert.ok(LL.isCleanBasket([{ color: "rouge", pattern: "uni" }, { color: "rouge", pattern: "uni" }], false));
  assert.ok(!LL.isCleanBasket([{ color: "rouge" }, { color: "bleu" }], false));
  assert.ok(!LL.isCleanBasket([{ color: "rouge", isWhite: false }, { color: "rouge", isWhite: true }], false)); // blanc + rouge
});
