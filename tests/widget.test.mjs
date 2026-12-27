import test from "node:test";
import assert from "node:assert/strict";
import { sum, WIDGET_VERSION } from "../src/widget.mjs";

test("sum computes deterministic total", () => {
  assert.equal(WIDGET_VERSION, "1.0.0");
  assert.equal(sum([10, 20, 12]), 42);
  assert.equal(sum([]), 0);
});

test("sum rejects non-finite values", () => {
  assert.throws(() => sum([1, Number.NaN]), TypeError);
});
