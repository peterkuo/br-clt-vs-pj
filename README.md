# BR CLT vs PJ Comparison (`br-clt-vs-pj`)

**Live App**: https://peterkuo.github.io/br-clt-vs-pj/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable net annual take-home comparison calculator for Brazil (`BR` region only). Compares traditional **CLT** employment (`13º salário`, `+1/3 férias`, `8% FGTS`, tax-free `VR/VA/Health` benefits) against **PJ** contracting (`Simples Nacional Anexo III` with 28% Fator R, `Anexo V`, or `MEI Serviços`) and calculates the exact monthly PJ break-even invoice.

> **Disclaimer**: For local estimation reference only — not official legal, tax, or accounting advice. Models Brazilian 2025–2026 payroll and tax constants (`Portaria MPS/MF nº 13/2026`, `Lei nº 15.270/2025`, `LC 123/2006 Simples Nacional`, and `DAS MEI Serviços 2026`). Consult a licensed Brazilian *contador* for formal tax filing.

## Features

- **Side-by-Side Annual Net Comparison**: Computes 11 regular CLT months + vacation (`+1/3` constitutional bonus) + `13º salário` + annual `VR/VA/Health` + optional `8% FGTS` deposit vs PJ net take-home after `DAS`, `11% INSS` + `IRRF` on pró-labore, and monthly accounting costs.
- **Break-Even PJ Invoice**: Solves the exact monthly PJ invoice needed to match your CLT annual take-home (and highlights the equivalent PJ/CLT gross ratio).
- **2026 & 2025 Tax Tables in Help (`?`)**: Toggle between **2026** (`Lei nº 15.270/2025` IRPF exemption up to R$ 5,000 and phase-out to R$ 7,350; INSS ceiling R$ 8,475.55) and **2025 Baseline**.
- **MEI Cap Warning**: Automatically alerts when PJ annual revenue exceeds the R$ 81,000/yr MEI threshold and solves break-even under `Anexo III (Fator R)` when needed.
- **100% Local & Offline**: Preferences and inputs stay in browser `localStorage` on your device. Zero runtime CDN dependencies, zero data uploads.
- **Languages**: Supports Portuguese (`pt`) and English (`en`) UI (`BR` region-specific Beta).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/br-clt-vs-pj/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
