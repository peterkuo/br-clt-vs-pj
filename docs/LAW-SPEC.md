# LAW-SPEC: Brazil CLT vs. PJ (Simples Nacional Anexo III / V & Fator R 28%) (`br-clt-vs-pj`)

## 1. Metadata & Effective Window
- **App Slug**: `br-clt-vs-pj`
- **Jurisdiction**: Brazil (BR — Receita Federal / Simples Nacional & CLT)
- **Statute / Scheme**: Complementary Law No. 123/2006 (Simples Nacional Anexo III 6% vs. Anexo V 15.5%, Fator R >= 28% Rule, 11% INSS on Pró-Labore) & CLT Gross-to-Net Comparison
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: BRL (R$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Receita Federal do Brasil | Lei Complementar nº 123/2006 — Simples Nacional Anexos III e V e Regra do Fator R (28%) | https://www.gov.br/receitafederal/pt-br |
| S2 | Presidência da República (Planalto) | Lei Complementar nº 123/2006 (Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte) | https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `monthlyRevenueBrl` | number | `> 0` | `10000` | Monthly PJ gross billing in BRL (RBT12 <= R$180,000 hits Faixa 1: 6% Anexo III or 15.5% Anexo V). |
| `proLaboreBrl` | number | `>= 1621` | `2800` | Monthly pró-labore payroll (minimum 2026 salário mínimo `R$ 1,621.00`; `>= 28%` of revenue unlocks Anexo III). |
| `accountingFeeBrl` | number | `>= 0` | `250` | Monthly accounting/compliance cost in BRL. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Fator R Rule**: `fatorR = proLaboreBrl / monthlyRevenueBrl`.
   - If `fatorR >= 0.28`: **Anexo III** applies (Faixa 1 <= R$180k/yr: **`6.0%`** DAS).
   - If `fatorR < 0.28`: **Anexo V** applies (Faixa 1 <= R$180k/yr: **`15.5%`** DAS).
2. **INSS on Pró-Labore**: **`11%`** of `min(proLaboreBrl, 8475.55)` (2026 INSS ceiling `R$ 8,475.55`).
3. **IRRF on Pró-Labore (2026 Law 15,270/2025)**: `R$ 0` for monthly pró-labore `<= R$ 5,000.00`.

### 3.3 Exact Calculation Algorithm
```text
fatorR = proLaboreBrl / monthlyRevenueBrl
dasRate = (fatorR >= 0.28) ? 0.06 : 0.155 # Faixa 1 (RBT12 <= 180k)
dasBrl = round2(monthlyRevenueBrl * dasRate)
inssProLaboreBrl = round2(min(proLaboreBrl, 8475.55) * 0.11)
netPjBrl = round2(monthlyRevenueBrl - dasBrl - inssProLaboreBrl - accountingFeeBrl) # when proLabore <= 5000 (IRRF=0)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Revenue R$10,000, Pró-labore R$2,800 -> Fator R = 28% -> Anexo III 6% DAS = R$600, INSS 11% = R$308)**: `monthlyRevenueBrl=10000, proLaboreBrl=2800, fatorR=0.28, dasBrl=600, inssProLaboreBrl=308` (S1).
2. **Case 2 (Revenue R$10,000, Pró-labore R$1,621 -> Fator R = 16.21% < 28% -> Anexo V 15.5% DAS = R$1,550)**: `monthlyRevenueBrl=10000, proLaboreBrl=1621, dasRate=0.155, dasBrl=1550` (S1).
3. **Case 3 (Revenue R$15,000, Pró-labore R$4,200 -> Fator R = 28% -> Anexo III 6% DAS = R$900, INSS 11% = R$462, IRRF = R$0)**: `monthlyRevenueBrl=15000, proLaboreBrl=4200, dasBrl=900, inssProLaboreBrl=462, irrfBrl=0` (S1).
4. **Case 4 (Revenue R$10,000, Pró-labore R$2,800, Accounting R$250 -> Net PJ = 10000 - 600 - 308 - 250 = R$8,842.00)**: `monthlyRevenueBrl=10000, proLaboreBrl=2800, accountingFeeBrl=250, netPjBrl=8842` (S1).
5. **Case 5 (High Pró-labore R$10,000 > 2026 INSS teto R$8,475.55 -> INSS capped at 8475.55 × 11% = R$932.31)**: `proLaboreBrl=10000, inssProLaboreBrl=932.31` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Brazil Simples Nacional Fator R 28% (Anexo III 6% vs Anexo V 15.5%), 11% pró-labore INSS (2026 teto R$8,475.55), and 2026 IRRF exemption <= R$5,000 across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B3 | `verified-enacted-in-force` | Blind runtime audit of `calc.js` matched 2026 Anexo III/V Fator R 28%, 11% INSS teto R$8,475.55, IRRF exemption <= R$5,000, and all 5 spot checks; upgraded to R0-VERIFIED. | S1, S2 |
