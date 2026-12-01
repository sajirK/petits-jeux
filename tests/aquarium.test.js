const test = require("node:test");
const assert = require("node:assert/strict");
const AL = require("../games/aquarium/logic.js");

test("Aquarium LEVELS", () => {
  assert.deepEqual(Object.keys(AL.LEVELS).sort(), ["1", "2", "3", "4"]);
  for (const n of [1, 2, 3, 4]) assert.ok(AL.LEVELS[n].rounds >= 1);
});

test("setup produces correct number of fish and foods", () => {
  for (let lv = 1; lv <= 4; lv++) {
    for (let i = 0; i < 10; i++) {
      const s = AL.setup(lv);
      assert.equal(s.fish.length, AL.LEVELS[lv].fish);
      assert.ok(s.foods.length >= AL.LEVELS[lv].fish);
      s.fish.forEach((f) => {
        assert.ok(f.bitesLeft >= 1);
        assert.ok(AL.FOODS[f.wants]);
      });
    }
  }
});

test("isCorrect", () => {
  const f = { wants: "algue" };
  assert.ok(AL.isCorrect(f, "algue"));
  assert.ok(!AL.isCorrect(f, "crevette"));
});
