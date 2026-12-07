const test = require("node:test");
const assert = require("node:assert");
const { calculate } = require("../calc.js");

test("basic 18% tip split two ways", () => {
  assert.deepStrictEqual(calculate({ bill: 50, tipPercent: 18, people: 2 }), { tip: 9, total: 59, share: 29.5 });
});
test("zero tip", () => {
  assert.deepStrictEqual(calculate({ bill: 20, tipPercent: 0, people: 1 }), { tip: 0, total: 20, share: 20 });
});
test("share rounds up to the next cent", () => {
  assert.strictEqual(calculate({ bill: 10, tipPercent: 0, people: 3 }).share, 3.34);
});
test("round-up option rounds share to whole dollars", () => {
  assert.strictEqual(calculate({ bill: 50, tipPercent: 18, people: 2, roundUp: true }).share, 30);
});
test("rejects invalid input", () => {
  assert.throws(() => calculate({ bill: -1, tipPercent: 10, people: 1 }));
  assert.throws(() => calculate({ bill: 10, tipPercent: -5, people: 1 }));
  assert.throws(() => calculate({ bill: 10, tipPercent: 10, people: 0 }));
  assert.throws(() => calculate({ bill: 10, tipPercent: 10, people: 1.5 }));
});
