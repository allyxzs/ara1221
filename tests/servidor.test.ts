import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { servidor } from "../src/servidor.ts";
import { DEMO } from "../src/demo.ts";
let srv: any, base = "";
before(async () => { srv = servidor(); await new Promise<void>(r => srv.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${srv.address().port}`; });
after(() => srv.close());
test("health", async () => {
  const d = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(d, { ok: true, agente: "ara1221", porta: 12210 });
});
test("demo and page", async () => {
  const d = await (await fetch(base + "/api/demo")).json(); assert.equal(d.metrics.total, 8);
  const html = await (await fetch(base + "/")).text(); assert.match(html, /ARA 1221/);
});
test("POST diagnose and error", async () => {
  const ok = await fetch(base + "/api/diagnose", { method: "POST", body: JSON.stringify(DEMO) });
  assert.equal(ok.status, 200); assert.equal((await ok.json()).metrics.late, 5);
  const bad = await fetch(base + "/api/diagnose", { method: "POST", body: "[]" });
  assert.equal(bad.status, 400);
});
