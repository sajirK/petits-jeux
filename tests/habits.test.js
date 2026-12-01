const test = require("node:test");
const assert = require("node:assert/strict");
const HL = require("../games/habits/logic.js");

test("Habits LEVELS", () => {
  assert.deepEqual(Object.keys(HL.LEVELS).sort(), ["1", "2", "3", "4"]);
});

test("setup returns weather and clothes", () => {
  for (let lv = 1; lv <= 4; lv++) {
    const s = HL.setup(lv);
    assert.ok(s.weather);
    assert.ok(s.clothes.length >= 2);
    assert.ok(s.required.length >= 1);
  }
});

test("check requires all needed clothes", () => {
  assert.ok(HL.check(["manteau"], ["manteau", "parapluie"]));
  assert.ok(!HL.check(["manteau", "parapluie"], ["manteau"]));
});
