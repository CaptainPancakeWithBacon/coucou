// A NaN in a Spring used to stay there for good: the island's Mochi width became NaN and every
// createRadialGradient call threw ("The provided double value is non-finite"), so the island stopped answering.

import { test } from "node:test";
import assert from "node:assert/strict";
import { Spring } from "../src/core/anim.ts";

test("a spring that was handed NaN settles on its next good target", () => {
  const s = new Spring(10);
  s.target = NaN;
  s.step(1 / 60);
  s.target = 20;
  for (let i = 0; i < 600; i++) s.step(1 / 60);
  assert.ok(Math.abs(s.value - 20) < 0.01, `value ${s.value}`);
});

test("a spring whose state is already NaN heals", () => {
  const s = new Spring(10);
  s.value = NaN;
  s.velocity = NaN;
  s.target = 30;
  for (let i = 0; i < 600; i++) s.step(1 / 60);
  assert.ok(Math.abs(s.value - 30) < 0.01, `value ${s.value}`);
});

test("a NaN or negative frame time does not move the spring", () => {
  const s = new Spring(10);
  s.target = 20;
  s.step(NaN);
  s.step(-0.5);
  assert.equal(s.value, 10);
});
