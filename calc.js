'use strict';

// Brazil CLT vs PJ take-home calculation engine (2025 & 2026 official constants).
// All monetary values are in BRL (R$).

const TAX_MODELS = Object.freeze({
  '2026': Object.freeze({
    year: '2026',
    minWage: 1621.00,
    inssCeiling: 8475.55,
    inssBands: [
      { upTo: 1621.00, rate: 0.075 },
      { upTo: 2902.84, rate: 0.09 },
      { upTo: 4354.27, rate: 0.12 },
      { upTo: 8475.55, rate: 0.14 }
    ],
    irpfExempt: 2428.80,
    irpfSimplified: 607.20,
    irpfBands: [
      { upTo: 2428.80, rate: 0, ded: 0 },
      { upTo: 2826.65, rate: 0.075, ded: 182.16 },
      { upTo: 3751.05, rate: 0.15, ded: 394.16 },
      { upTo: 4664.68, rate: 0.225, ded: 675.49 },
      { upTo: Infinity, rate: 0.275, ded: 908.73 }
    ],
    // Lei 15.270/2025 monthly IRPF reducer (exempt up to R$ 5,000, phase-out up to R$ 7,350).
    hasLei15270: true,
    dasMeiServicos: 86.05
  }),
  '2025': Object.freeze({
    year: '2025',
    minWage: 1518.00,
    inssCeiling: 8157.41,
    inssBands: [
      { upTo: 1518.00, rate: 0.075 },
      { upTo: 2793.88, rate: 0.09 },
      { upTo: 4190.83, rate: 0.12 },
      { upTo: 8157.41, rate: 0.14 }
    ],
    irpfExempt: 2259.20,
    irpfSimplified: 564.80,
    irpfBands: [
      { upTo: 2259.20, rate: 0, ded: 0 },
      { upTo: 2826.65, rate: 0.075, ded: 169.44 },
      { upTo: 3751.05, rate: 0.15, ded: 381.44 },
      { upTo: 4664.68, rate: 0.225, ded: 662.77 },
      { upTo: Infinity, rate: 0.275, ded: 896.00 }
    ],
    hasLei15270: false,
    dasMeiServicos: 80.90
  })
});

// LC 123/2006 Simples Nacional brackets (RBT12 = trailing 12-month revenue).
const SIMPLES_ANEXO_III = [
  { upTo: 180000, rate: 0.06, ded: 0 },
  { upTo: 360000, rate: 0.112, ded: 9360 },
  { upTo: 720000, rate: 0.135, ded: 17640 },
  { upTo: 1800000, rate: 0.16, ded: 35640 },
  { upTo: 3600000, rate: 0.21, ded: 125640 },
  { upTo: 4800000, rate: 0.33, ded: 648000 }
];

const SIMPLES_ANEXO_V = [
  { upTo: 180000, rate: 0.155, ded: 0 },
  { upTo: 360000, rate: 0.18, ded: 4500 },
  { upTo: 720000, rate: 0.195, ded: 9900 },
  { upTo: 1800000, rate: 0.205, ded: 17100 },
  { upTo: 3600000, rate: 0.23, ded: 62100 },
  { upTo: 4800000, rate: 0.305, ded: 540000 }
];

const MEI_ANNUAL_CAP = 81000;
const SIMPLES_ANNUAL_CAP = 4800000;
const PJ_REGIMES = Object.freeze(['anexo3', 'anexo5', 'mei']);

const DEFAULT_CONFIG = Object.freeze({
  cltMonthly: 8000,
  benefitsMonthly: 1200,
  pjMonthly: 12000,
  pjCostsMonthly: 200,
  pjRegime: 'anexo3',
  includeFgts: true,
  taxYear: '2026'
});

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const taxYear = input.taxYear === '2025' ? '2025' : '2026';
  const pjRegime = PJ_REGIMES.includes(input.pjRegime) ? input.pjRegime : 'anexo3';
  const cltMonthly = Math.round(clampNumber(input.cltMonthly, 0, 200000, DEFAULT_CONFIG.cltMonthly));
  const benefitsMonthly = Math.round(clampNumber(input.benefitsMonthly, 0, 50000, DEFAULT_CONFIG.benefitsMonthly));
  const pjMonthly = Math.round(clampNumber(input.pjMonthly, 0, 400000, DEFAULT_CONFIG.pjMonthly));
  const pjCostsMonthly = Math.round(clampNumber(input.pjCostsMonthly, 0, 50000, DEFAULT_CONFIG.pjCostsMonthly));
  const includeFgts = typeof input.includeFgts === 'boolean' ? input.includeFgts : true;
  return { cltMonthly, benefitsMonthly, pjMonthly, pjCostsMonthly, pjRegime, includeFgts, taxYear };
}

function roundCents(v) {
  return Math.round(v * 100) / 100;
}

function computeInssClt(grossMonthly, taxYear = '2026') {
  const model = TAX_MODELS[taxYear] || TAX_MODELS['2026'];
  const g = Math.max(0, Number(grossMonthly) || 0);
  if (g === 0) return 0;
  const capped = Math.min(g, model.inssCeiling);
  let prev = 0;
  let total = 0;
  for (const band of model.inssBands) {
    if (capped <= prev) break;
    const slice = Math.min(capped, band.upTo) - prev;
    total += slice * band.rate;
    prev = band.upTo;
  }
  return roundCents(total);
}

function computeIrrf(grossMonthly, inssPaid = 0, taxYear = '2026') {
  const model = TAX_MODELS[taxYear] || TAX_MODELS['2026'];
  const g = Math.max(0, Number(grossMonthly) || 0);
  if (g === 0) return 0;
  const legalOrSimplified = Math.max(Math.max(0, Number(inssPaid) || 0), model.irpfSimplified);
  const base = Math.max(0, g - legalOrSimplified);
  let rawTax = 0;
  for (const band of model.irpfBands) {
    if (base <= band.upTo) {
      rawTax = Math.max(0, base * band.rate - band.ded);
      break;
    }
  }
  if (!model.hasLei15270 || rawTax <= 0) return roundCents(rawTax);

  let reducer = 0;
  if (g <= 5000) {
    reducer = Math.min(rawTax, 312.89);
  } else if (g <= 7350) {
    reducer = Math.max(0, 978.62 - 0.133145 * g);
  }
  return roundCents(Math.max(0, rawTax - reducer));
}

function computeNetCltPayment(grossPayment, taxYear = '2026') {
  const g = Math.max(0, Number(grossPayment) || 0);
  if (g === 0) return { gross: 0, inss: 0, irrf: 0, net: 0 };
  const inss = computeInssClt(g, taxYear);
  const irrf = computeIrrf(g, inss, taxYear);
  const net = roundCents(Math.max(0, g - inss - irrf));
  return { gross: g, inss, irrf, net };
}

function evaluateClt({ cltMonthly, benefitsMonthly = 0, includeFgts = true, taxYear = '2026' }) {
  const gross = Math.max(0, Number(cltMonthly) || 0);
  const benefits = Math.max(0, Number(benefitsMonthly) || 0);

  const regular = computeNetCltPayment(gross, taxYear);
  const vacation = computeNetCltPayment(gross * (4 / 3), taxYear);
  const thirteenth = computeNetCltPayment(gross, taxYear);

  const annualSalaryGross = roundCents(gross * (13 + 1 / 3));
  const annualBenefits = roundCents(benefits * 12);
  const annualInss = roundCents(regular.inss * 11 + vacation.inss + thirteenth.inss);
  const annualIrrf = roundCents(regular.irrf * 11 + vacation.irrf + thirteenth.irrf);
  const annualCashNet = roundCents(regular.net * 11 + vacation.net + thirteenth.net + annualBenefits);
  const annualFgts = roundCents(gross * 0.08 * (13 + 1 / 3));
  const annualEffective = roundCents(annualCashNet + (includeFgts ? annualFgts : 0));

  return {
    cltMonthly: gross,
    benefitsMonthly: benefits,
    regularMonth: regular,
    vacationMonth: vacation,
    thirteenthMonth: thirteenth,
    annualSalaryGross,
    annualBenefits,
    annualInss,
    annualIrrf,
    annualTaxes: roundCents(annualInss + annualIrrf),
    annualCashNet,
    annualFgts,
    annualEffective,
    monthlyAvgCash: roundCents(annualCashNet / 12),
    monthlyAvgEffective: roundCents(annualEffective / 12)
  };
}

function simplesEffectiveRate(rbt12, table) {
  if (rbt12 <= 0) return table[0].rate;
  const cappedRbt = Math.min(rbt12, SIMPLES_ANNUAL_CAP);
  let row = table[table.length - 1];
  for (const band of table) {
    if (cappedRbt <= band.upTo) {
      row = band;
      break;
    }
  }
  return Math.max(0, (cappedRbt * row.rate - row.ded) / cappedRbt);
}

function evaluatePj({ pjMonthly, pjRegime = 'anexo3', pjCostsMonthly = 0, taxYear = '2026' }) {
  const model = TAX_MODELS[taxYear] || TAX_MODELS['2026'];
  const gross = Math.max(0, Number(pjMonthly) || 0);
  const costs = Math.max(0, Number(pjCostsMonthly) || 0);
  const rbt12 = roundCents(gross * 12);

  if (gross === 0) {
    return {
      pjMonthly: 0,
      pjRegime,
      rbt12: 0,
      effectiveDasRate: 0,
      proLaboreMonthly: 0,
      dasMonthly: 0,
      proLaboreInssMonthly: 0,
      proLaboreIrrfMonthly: 0,
      pjCostsMonthly: 0,
      monthlyNet: 0,
      annualGross: 0,
      annualDas: 0,
      annualPayrollTax: 0,
      annualCosts: 0,
      annualTotalDeductions: 0,
      annualNet: 0,
      overMeiCap: false,
      overSimplesCap: false
    };
  }

  let effectiveDasRate = 0;
  let dasMonthly = 0;
  let proLaboreMonthly = 0;
  let proLaboreInssMonthly = 0;
  let proLaboreIrrfMonthly = 0;
  let overMeiCap = false;
  let overSimplesCap = false;

  if (pjRegime === 'mei') {
    dasMonthly = model.dasMeiServicos;
    effectiveDasRate = dasMonthly / gross;
    overMeiCap = rbt12 > MEI_ANNUAL_CAP;
  } else {
    const table = pjRegime === 'anexo5' ? SIMPLES_ANEXO_V : SIMPLES_ANEXO_III;
    effectiveDasRate = simplesEffectiveRate(rbt12, table);
    dasMonthly = roundCents(gross * effectiveDasRate);
    overSimplesCap = rbt12 > SIMPLES_ANNUAL_CAP;
    const minProLabore = Math.min(gross, model.minWage);
    proLaboreMonthly = pjRegime === 'anexo3'
      ? roundCents(Math.min(gross, Math.max(minProLabore, gross * 0.28)))
      : roundCents(minProLabore);
    // Individual contributor (sócio pró-labore) pays 11% INSS up to INSS ceiling.
    proLaboreInssMonthly = roundCents(Math.min(proLaboreMonthly, model.inssCeiling) * 0.11);
    proLaboreIrrfMonthly = computeIrrf(proLaboreMonthly, proLaboreInssMonthly, taxYear);
  }

  const monthlyNet = roundCents(Math.max(0, gross - dasMonthly - proLaboreInssMonthly - proLaboreIrrfMonthly - costs));
  const annualDas = roundCents(dasMonthly * 12);
  const annualPayrollTax = roundCents((proLaboreInssMonthly + proLaboreIrrfMonthly) * 12);
  const annualCosts = roundCents(costs * 12);
  const annualTotalDeductions = roundCents(annualDas + annualPayrollTax + annualCosts);
  const annualNet = roundCents(monthlyNet * 12);

  return {
    pjMonthly: gross,
    pjRegime,
    rbt12,
    effectiveDasRate,
    proLaboreMonthly,
    dasMonthly,
    proLaboreInssMonthly,
    proLaboreIrrfMonthly,
    pjCostsMonthly: costs,
    monthlyNet,
    annualGross: rbt12,
    annualDas,
    annualPayrollTax,
    annualCosts,
    annualTotalDeductions,
    annualNet,
    overMeiCap,
    overSimplesCap
  };
}

function findBreakEvenPjMonthly(targetAnnualNet, { pjRegime = 'anexo3', pjCostsMonthly = 0, taxYear = '2026' }) {
  if (targetAnnualNet <= 0) return { amount: 0, regimeUsed: pjRegime };
  let regimeUsed = pjRegime;
  // If MEI cannot legally reach target within R$ 81,000/yr cap, solve break-even under Anexo III (Fator R).
  if (pjRegime === 'mei') {
    const maxMei = evaluatePj({ pjMonthly: MEI_ANNUAL_CAP / 12, pjRegime: 'mei', pjCostsMonthly, taxYear });
    if (maxMei.annualNet < targetAnnualNet) regimeUsed = 'anexo3';
  }
  let lo = 0;
  let hi = 350000;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    const res = evaluatePj({ pjMonthly: mid, pjRegime: regimeUsed, pjCostsMonthly, taxYear });
    if (res.annualNet >= targetAnnualNet) hi = mid;
    else lo = mid;
  }
  return { amount: Math.ceil(hi), regimeUsed };
}

function compareCltVsPj(input = {}) {
  const config = normalizeConfig(input);
  const clt = evaluateClt(config);
  const pj = evaluatePj(config);

  const annualDiff = roundCents(pj.annualNet - clt.annualEffective);
  const monthlyDiff = roundCents(annualDiff / 12);
  let winner = 'tie';
  if (annualDiff > 10) winner = 'pj';
  else if (annualDiff < -10) winner = 'clt';

  const basePct = clt.annualEffective > 0 ? Math.abs(annualDiff / clt.annualEffective) * 100 : 0;
  const breakEven = findBreakEvenPjMonthly(clt.annualEffective, config);
  const equivalentRatio = config.cltMonthly > 0 ? breakEven.amount / config.cltMonthly : 0;

  return {
    config,
    clt,
    pj,
    annualDiff,
    monthlyDiff,
    absAnnualDiff: Math.abs(annualDiff),
    absMonthlyDiff: Math.abs(monthlyDiff),
    diffPct: roundCents(basePct),
    winner,
    breakEvenPjMonthly: breakEven.amount,
    breakEvenRegime: breakEven.regimeUsed,
    equivalentRatio: roundCents(equivalentRatio)
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    TAX_MODELS,
    MEI_ANNUAL_CAP,
    SIMPLES_ANNUAL_CAP,
    DEFAULT_CONFIG,
    normalizeConfig,
    computeInssClt,
    computeIrrf,
    evaluateClt,
    evaluatePj,
    findBreakEvenPjMonthly,
    compareCltVsPj
  };
}
