# HK WhatsApp Business API (WABA) Rates & Cost Calculator (2026)

Open, zero-dependency JSON rate dataset and monthly cost estimator for **Meta Hong Kong (`+852`) WhatsApp Business API** messaging — effective October 1, 2026 — comparing Meta pass-through fees across **SleekFlow**, **Wati**, and **AgenticOS** (built-in official FavCRM WABA).

> **Interactive web calculator:** [2026 香港 WhatsApp API 收費計算機 (zh-HK)](https://agenticos.hk/tools/whatsapp-api-cost-calculator/) · [English Calculator](https://agenticos.hk/en/tools/whatsapp-api-cost-calculator/)

---

## Meta Hong Kong (`+852`) Per-Message Rates (Effective Oct 1, 2026)

| Category | Meta Official Rate (USD) | Notes |
|---|---:|---|
| **Service conversations** (user-initiated replies within 24h) | `US$0.00` up to 1,000/mo, then `US$0.026` | Free allowance applies per WABA per month |
| **Utility templates** (booking, order, invoice alerts) | `US$0.026` | Charged per delivered template outside free customer-service window |
| **Marketing templates** (broadcasts, win-back promos) | `US$0.0732` | Charged per delivered marketing template |

*Dataset:* [`rates-2026-hk.json`](./rates-2026-hk.json) · *USD/HKD display baseline:* `7.8`.

---

## Usage (Node.js ESM, Zero Dependencies)

```js
import { calculateWabaMonthlyCosts, formatCurrency } from "./calculator.mjs";

const result = calculateWabaMonthlyCosts({
  seats: 5,
  serviceReplies: 2500,
  utilityTemplates: 500,
  marketingTemplates: 150,
  billing: "monthly",
});

console.log({
  metaPassThrough: formatCurrency(result.meta.totalUsd, "HKD"),
  sleekflowTotal: formatCurrency(result.sleekflow.totalUsd, "HKD"),
  watiTotal: formatCurrency(result.wati.totalUsd, "HKD"),
  agenticosTotal: formatCurrency(result.agenticos.totalUsd, "HKD"),
});
```

Run tests locally with Node 20+:

```bash
node --test
```

---

## Related Free Tools & Official WABA Integration

- **Official WABA Integration:** [AgenticOS Official WhatsApp Business API App (zh-HK)](https://agenticos.hk/apps/waba/) · [English](https://agenticos.hk/en/apps/waba/) (0% markup over Meta rates, company-owned number, human `@guard` approval)
- **HK Team AI Seat Cost Calculator (Compare Per-Seat AI Subscriptions vs No-Seat-Tax):** [zh-HK](https://agenticos.hk/tools/ai-seat-cost-calculator/) · [English](https://agenticos.hk/en/tools/ai-seat-cost-calculator/)
- **Interactive WABA Calculator:** [zh-HK](https://agenticos.hk/tools/whatsapp-api-cost-calculator/) · [English](https://agenticos.hk/en/tools/whatsapp-api-cost-calculator/)
- **2026 HK Platform Breakdown:** [SleekFlow vs. Wati vs. AgenticOS Comparison](https://agenticos.hk/compare/sleekflow-vs-wati-vs-agenticos-hk/) · [AgenticOS Platform Overview](https://agenticos.hk/platform/)

## License

[MIT](./LICENSE)
