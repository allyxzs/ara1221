# ARA 1221 · Consultor de Entregas

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo do ARA 1221](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1221 logo" width="96" align="left">

**Descubra onde as entregas realmente perdem tempo — etapa por etapa, zona por zona.**

Diagnostica gargalos de entregas e sugere melhorias a partir de prazos prometidos vs. reais, minutos por etapa e tentativas falhas.

<br clear="left">

![Página do ARA 1221](assets/print.png)

## O que faz

- Diagnostica gargalos de entregas e sugere melhorias a partir de prazos prometidos vs. reais, minutos por etapa e tentativas falhas.
- Página trilíngue: interface completa em inglês (padrão), português e espanhol, seletor EN/PT/ES visível, preferência salva em `localStorage`, layout responsivo nos três idiomas.
- API JSON local e CLI com demo determinística offline (dados fictícios, data de referência fixa 2026-12-17) e gráfico gerado pelo próprio agente.

![Gráfico do ARA 1221 gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

## Como rodar

Requer apenas a biblioteca padrão / runtime de TypeScript — zero dependências, sem conta, sem rede externa.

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

## Testes

Os testes cobrem o núcleo, a API HTTP e os três idiomas (chaves i18n equivalentes, seletor, preferência salva e os três READMEs linkados). `make check` também compara o gráfico gerado e roda a demo e o exemplo.

```console
make check
```

## Privacidade

Roda só em `127.0.0.1:12210`. Nada sai da sua máquina: sem telemetria, sem CDN, sem nuvem. A entrada fica no seu navegador/terminal, salvo se você mesmo compartilhar.

## Limites honestos

Diagnóstico heurístico a partir dos números fornecidos; não consulta transportadoras, trânsito ou mapas, e média de etapa não prova causa.

## Licença

MIT © 2026 allyxzs. Part of the ARA family (12xx — Work, Business & Production).
