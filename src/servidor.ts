import { createServer } from "node:http";
import { diagnose } from "./core.ts";
import { DEMO } from "./demo.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA = 12210;
function send(res: any, code: number, body: string, type = "application/json") {
  res.writeHead(code, { "Content-Type": type + "; charset=utf-8" }); res.end(body);
}
export function servidor() {
  return createServer((req: any, res: any) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") return send(res, 200, PAGINA, "text/html");
    if (req.method === "GET" && url.pathname === "/api/health")
      return send(res, 200, JSON.stringify({ ok: true, agente: "ara1221", porta: PORTA }));
    if (req.method === "GET" && url.pathname === "/api/demo")
      return send(res, 200, JSON.stringify(diagnose(DEMO)));
    if (req.method === "POST" && url.pathname === "/api/diagnose") {
      let data = ""; req.on("data", (c: any) => data += c);
      req.on("end", () => { try { send(res, 200, JSON.stringify(diagnose(JSON.parse(data || "null")))); }
        catch (e: any) { send(res, 400, JSON.stringify({ ok: false, error: String(e.message || e) })); } });
      return;
    }
    send(res, 404, JSON.stringify({ ok: false, error: "not found" }));
  });
}
