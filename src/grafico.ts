import { diagnose } from "./core.ts";
import { DEMO } from "./demo.ts";
export function grafico(): string {
  const d = diagnose(DEMO); const stages = Object.entries(d.stage_avg_min);
  const max = Math.max(...stages.map(([, v]) => v as number));
  const bars = stages.map(([k, v], i) => {
    const w = Math.round(520 * (v as number) / max); const y = 70 + i * 64;
    const hot = k === d.metrics.bottleneck;
    return `<text x="30" y="${y + 24}" fill="#e2e8f0" font-family="sans-serif" font-size="17">${k}</text>` +
      `<rect x="150" y="${y}" width="${w}" height="34" rx="9" fill="${hot ? "#ff7a66" : "#ffb199"}"/>` +
      `<text x="${162 + w}" y="${y + 24}" fill="#f4f6fb" font-family="sans-serif" font-size="17">${v} min</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 300"><rect width="820" height="300" rx="24" fill="#0b0f17"/>` +
    `<text x="30" y="42" fill="#ffb199" font-family="sans-serif" font-size="22" font-weight="700">ARA 1221 · avg. minutes by stage (demo)</text>${bars}</svg>
`;
}
