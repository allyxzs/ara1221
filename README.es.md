# ARA 1221 · Consultor de Entregas

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demostración de ARA 1221](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1221 logo" width="96" align="left">

**Descubra dónde las entregas realmente pierden tiempo — etapa por etapa, zona por zona.**

Diagnostica cuellos de botella de entregas y sugiere mejoras a partir de plazos prometidos vs. reales, minutos por etapa y intentos fallidos.

<br clear="left">

![Página de ARA 1221](assets/print.png)

## Qué hace

- Diagnostica cuellos de botella de entregas y sugiere mejoras a partir de plazos prometidos vs. reales, minutos por etapa y intentos fallidos.
- Página trilingüe: interfaz completa en inglés (predeterminado), portugués y español, selector EN/PT/ES visible, preferencia guardada en `localStorage`, diseño adaptable en los tres idiomas.
- API JSON local y CLI con demostración determinista sin conexión (datos ficticios, fecha de referencia fija 2026-12-17) y gráfico generado por el propio agente.

![Gráfico de ARA 1221 generado por el agente](assets/grafico.svg)

## Ejemplo real (demostración determinista)

```console
$ ./bin/ara1221 demo
ARA 1221 Delivery Consultant — demo (fictional deliveries) (2026-12-17)
Deliveries: 8 · Late: 5 (62.5%) · Avg. delay: 14.38 min
Bottleneck: transit (41.38 min avg.) · Worst zone: Center (100% late) · Failed attempts: 5
  Center: 2/2 late (100%), avg. delay 15 min
  South: 2/3 late (66.67%), avg. delay 23.67 min
  North: 1/3 late (33.33%), avg. delay 4.67 min
Recommendations: rec_transit, rec_failed, rec_zone
```

## Cómo ejecutar

Solo requiere la biblioteca estándar / runtime de TypeScript — cero dependencias, sin cuenta, sin red externa.

```console
./bin/ara1221 --version
./bin/ara1221 demo
./bin/ara1221 diagnose exemplo/entregas.json
./bin/ara1221 grafico > assets/grafico.svg
./bin/ara1221 serve        # http://127.0.0.1:12210
make check
```

## API

| Method | Route | Description |
|---|---|---|
| GET | `/` | Trilingual page (EN default / PT / ES) |
| GET | `/api/health` | `{"ok":true,"agente":"ara1221","porta":12210}` |
| GET | `/api/demo` | Deterministic demo result as JSON |
| POST | `/api/diagnose` | Main analysis; JSON body as in `exemplo/entregas.json` |

## Pruebas

Las pruebas cubren el núcleo, la API HTTP y los tres idiomas (claves i18n equivalentes, selector, preferencia guardada y los tres README enlazados). `make check` también compara el gráfico generado y ejecuta la demostración y el ejemplo.

```console
make check
```

## Privacidad

Se ejecuta solo en `127.0.0.1:12210`. Nada sale de su máquina: sin telemetría, sin CDN, sin nube. La entrada queda en su navegador/terminal, salvo que usted la comparta.

## Límites honestos

Diagnóstico heurístico a partir de los números proporcionados; no consulta transportistas, tráfico ni mapas, y un promedio de etapa no prueba la causa.

## Licencia

MIT © 2026 allyxzs. Part of the ARA family (12xx — Work, Business & Production).
