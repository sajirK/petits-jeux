const test = require("node:test");
const assert = require("node:assert/strict");
const OL = require("../games/orchestre/logic.js");

test("Orchestre LEVELS", () => {
  assert.deepEqual(Object.keys(OL.LEVELS).sort(), ["1", "2", "3", "4"]);
  for (const n of [1, 2, 3, 4]) {
    assert.ok(OL.LEVELS[n].length >= 2);
    assert.ok(OL.LEVELS[n].rounds >= 1);
  }
});

test("sequence length and no triple repeat", () => {
  for (let len = 2; len <= 6; len++) {
    for (let i = 0; i < 20; i++) {
      const s = OL.sequence(len, 4);
      assert.equal(s.length, len);
      for (let j = 2; j < s.length; j++) {
        assert.ok(!(s[j] === s[j - 1] && s[j] === s[j - 2]));
      }
    }
  }
});
