import { readFileSync, writeFileSync } from "node:fs";
import { diagnose } from "./core.ts";
import { DEMO } from "./demo.ts";
import { grafico } from "./grafico.ts";
import { servidor, PORTA } from "./servidor.ts";
const args = process.argv.slice(2).filter(x => !x.startsWith("--lang"));
const cmd = args[0] || "demo";
function show(d: any, title: string) {
  const m = d.metrics;
  console.log(title);
  console.log(`Deliveries: ${m.total} · Late: ${m.late} (${m.late_rate_pct}%) · Avg. delay: ${m.avg_delay_min} min`);
  console.log(`Bottleneck: ${m.bottleneck} (${m.bottleneck_avg_min} min avg.) · Worst zone: ${m.worst_zone} (${m.worst_zone_late_rate_pct}% late) · Failed attempts: ${m.failed_attempts}`);
  for (const z of d.items) console.log(`  ${z.zone}: ${z.late}/${z.total} late (${z.late_rate_pct}%), avg. delay ${z.avg_delay_min} min`);
  console.log("Recommendations: " + d.notes.join(", "));
}
if (cmd === "--version" || cmd === "version") console.log("ara1221 1.0.0");
else if (cmd === "demo") show(diagnose(DEMO), "ARA 1221 Delivery Consultant — demo (fictional deliveries) (2026-12-17)");
else if (cmd === "diagnose") {
  if (!args[1]) { console.error("usage: ara1221 diagnose <file.json>"); process.exit(2); }
  show(diagnose(JSON.parse(readFileSync(args[1], "utf8"))), "ARA 1221 Delivery Consultant — diagnosis");
} else if (cmd === "grafico") { if (args[1]) writeFileSync(args[1], grafico()); else process.stdout.write(grafico()); }
else if (cmd === "serve") servidor().listen(PORTA, "127.0.0.1", () =>
  console.log(`ARA 1221 at http://127.0.0.1:${PORTA}`));
else { console.error(`unknown command: ${cmd}`); process.exit(2); }
