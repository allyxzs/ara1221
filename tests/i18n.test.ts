import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, PAGINA } from "../src/pagina.ts";
test("three languages with equivalent keys", () => {
  const langs = Object.keys(I18N).sort(); assert.deepEqual(langs, ["en", "es", "pt"]);
  const base = Object.keys(I18N.en).sort();
  for (const l of ["pt", "es"] as const) assert.deepEqual(Object.keys(I18N[l]).sort(), base);
  assert.ok(base.length >= 25);
});
test("page has selector, localStorage and English default", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", '||"en"', 'lang="en"'])
    assert.ok(PAGINA.includes(s), s);
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"])
      assert.ok(t.includes(link), f + " " + link);
  }
});
