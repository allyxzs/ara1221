import { test } from "node:test";
import assert from "node:assert/strict";
import { diagnose } from "../src/core.ts";
import { DEMO } from "../src/demo.ts";
import { grafico } from "../src/grafico.ts";
test("demo diagnosis counts late deliveries", () => {
  const d = diagnose(DEMO); assert.equal(d.metrics.total, 8); assert.equal(d.metrics.late, 5);
  assert.equal(d.metrics.late_rate_pct, 62.5); assert.equal(d.metrics.failed_attempts, 5);
});
test("bottleneck is the slowest stage on average", () => {
  const d = diagnose(DEMO); assert.equal(d.metrics.bottleneck, "transit");
  assert.ok(d.notes.includes("rec_transit")); assert.ok(d.notes.includes("rec_failed"));
});
test("zones sorted by late rate", () => {
  const d = diagnose(DEMO); assert.equal(d.items[0].late_rate_pct, 100);
  assert.equal(d.metrics.worst_zone, d.items[0].zone);
});
test("healthy sample recommends monitoring", () => {
  const d = diagnose([{ id: "X", zone: "A", promised_min: 60, actual_min: 40,
    stage_minutes: { pickup: 5, transit: 25, last_mile: 10 }, failed_attempts: 0 }]);
  assert.ok(d.notes.includes("rec_ok")); assert.equal(d.metrics.late, 0);
});
test("invalid input throws", () => {
  assert.throws(() => diagnose([])); assert.throws(() => diagnose([{ promised_min: -1 }]));
});
test("chart is deterministic svg", () => {
  assert.equal(grafico(), grafico()); assert.match(grafico(), /<svg/); assert.match(grafico(), /transit/);
});
