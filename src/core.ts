export interface Delivery { id: string; zone: string; promised_min: number; actual_min: number;
  stage_minutes: { pickup: number; transit: number; last_mile: number }; failed_attempts?: number }
const r2 = (x: number) => Math.round(x * 100) / 100;
function num(v: unknown, field: string): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < 0) throw new Error(`invalid ${field}`);
  return v;
}
export function diagnose(input: unknown) {
  const list = (Array.isArray(input) ? input : (input as any)?.deliveries) as Delivery[];
  if (!Array.isArray(list) || list.length === 0) throw new Error("expected a non-empty array of deliveries");
  const stages = ["pickup", "transit", "last_mile"] as const;
  const stageAvg: Record<string, number> = {};
  for (const s of stages) stageAvg[s] = r2(list.reduce((a, d) => a + num(d.stage_minutes?.[s], s), 0) / list.length);
  const bottleneck = stages.reduce((a, s) => (stageAvg[s] > stageAvg[a] ? s : a), stages[0]);
  let late = 0, delay = 0, actual = 0, failed = 0;
  const zones = new Map<string, { zone: string; total: number; late: number; delay: number }>();
  for (const d of list) {
    const promised = num(d.promised_min, "promised_min"), act = num(d.actual_min, "actual_min");
    const isLate = act > promised; if (isLate) late++;
    delay += act - promised; actual += act; failed += num(d.failed_attempts ?? 0, "failed_attempts");
    const z = zones.get(d.zone || "?") ?? { zone: d.zone || "?", total: 0, late: 0, delay: 0 };
    z.total++; if (isLate) z.late++; z.delay += act - promised; zones.set(z.zone, z);
  }
  const items = [...zones.values()].map(z => ({ zone: z.zone, total: z.total, late: z.late,
    late_rate_pct: r2(100 * z.late / z.total), avg_delay_min: r2(z.delay / z.total) }))
    .sort((x, y) => y.late_rate_pct - x.late_rate_pct || x.zone.localeCompare(y.zone));
  const lateRate = r2(100 * late / list.length);
  const notes = [`rec_${bottleneck}`];
  if (failed > 0) notes.push("rec_failed");
  if (items[0] && items[0].late_rate_pct >= 50 && items.length > 1) notes.push("rec_zone");
  if (lateRate < 10) notes.push("rec_ok");
  return { ok: true, stage_avg_min: stageAvg,
    metrics: { total: list.length, late, late_rate_pct: lateRate, avg_delay_min: r2(delay / list.length),
      avg_actual_min: r2(actual / list.length), failed_attempts: failed, bottleneck,
      bottleneck_avg_min: stageAvg[bottleneck], worst_zone: items[0]?.zone ?? "-",
      worst_zone_late_rate_pct: items[0]?.late_rate_pct ?? 0 },
    items, notes };
}
