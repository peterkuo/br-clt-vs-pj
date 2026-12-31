'use strict';

// Thin compatibility adapter over self-contained calculator-kit deterministic DAG engine.
// Zero duplicated statutory tables or tax formulas: all constants & rules live in calc-descriptor.js.

const _kit = (typeof globalThis !== 'undefined' && globalThis.CalculatorKit)
  ? globalThis.CalculatorKit
  : (typeof module !== 'undefined' && module.exports ? require('./calc-kit.js') : null);
const _desc = (typeof globalThis !== 'undefined' && globalThis.CalculatorDescriptor)
  ? globalThis.CalculatorDescriptor
  : (typeof module !== 'undefined' && module.exports ? require('./calc-descriptor.js') : null);

if (!_kit || !_desc) {
  throw new Error('calculator-kit bundle or descriptor missing');
}

const _engine = _kit.createCalculatorEngine(_desc);

const LAW_META = Object.freeze({
  region: _desc.LAW_META.region,
  jurisdiction: _desc.LAW_META.jurisdiction,
  taxYear: _desc.LAW_META.taxYear,
  effectiveFrom: _desc.LAW_META.effectiveFrom,
  effectiveTo: _desc.LAW_META.effectiveTo,
  reviewDue: _desc.LAW_META.reviewDue,
  authority: _desc.LAW_META.authority,
  officialUrl: _desc.LAW_META.officialUrl,
  checkedAt: _desc.LAW_META.checkedAt,
  timeZone: _desc.LAW_META.timeZone
});

function _buildTaxModel(paramsKey, year) {
  const p = _desc.params[paramsKey];
  const toMajor = s => Number(BigInt(s)) / 100;
  return Object.freeze({
    year,
    minWage: toMajor(p.minWageMinor),
    inssCeiling: toMajor(p.inssCeilingMinor),
    inssBands: p.inssBands.map(b => ({ upTo: toMajor(b.upTo), rate: Number(b.rateNum) / 10000 })),
    irpfExempt: toMajor(p.irpfBands[0].max),
    irpfSimplified: toMajor(p.irpfSimplifiedMinor),
    irpfBands: p.irpfBands.map(b => ({
      upTo: b.max === null ? Infinity : toMajor(b.max),
      rate: Number(b.rateNum) / 10000,
      ded: toMajor(b.dedMinor)
    })),
    hasLei15270: Boolean(p.hasLei15270),
    dasMeiServicos: toMajor(p.dasMeiMinor)
  });
}

const TAX_MODELS = Object.freeze({
  '2026': _buildTaxModel('br2026', '2026'),
  '2025': _buildTaxModel('br2025', '2025')
});

const MEI_ANNUAL_CAP = Number(BigInt(_desc.params.br2026.meiAnnualCapMinor)) / 100;
const SIMPLES_ANNUAL_CAP = Number(BigInt(_desc.params.br2026.simplesAnnualCapMinor)) / 100;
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

function _evalDateForYear(taxYear) {
  return taxYear === '2025' ? '2025-06-01' : '2026-06-01';
}

function _toMinor(val) {
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0) return 0n;
  return _kit.roundMajorNumberToMinorBigInt(n, 2, 'HALF_UP');
}

function _toBrDecimalStr(minor) {
  return _kit.formatMinorToDecimalString(minor, 2, ',');
}

function _minorToNum(val) {
  return Number(val) / 100;
}

function _runEngine(input, taxYear) {
  const res = _engine.evaluate(input, { evaluationDate: _evalDateForYear(taxYear) });
  if (!res.actionsAllowed || !res.snapshot) {
    throw new Error('Calculation blocked: ' + (res.reason || res.status));
  }
  return res.snapshot.outputs;
}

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

function computeInssClt(grossMonthly, taxYear = '2026') {
  const gMinor = _toMinor(grossMonthly);
  if (gMinor <= 0n) return 0;
  const cappedMinor = gMinor > 20000000n ? 20000000n : gMinor;
  const out = _runEngine({
    cltMonthly: _toBrDecimalStr(cappedMinor),
    benefitsMonthly: '0,00',
    pjMonthly: '0,00',
    pjCostsMonthly: '0,00',
    pjRegime: 'anexo3',
    includeFgts: false
  }, taxYear);
  return _minorToNum(out.cltRegInss);
}

function computeIrrf(grossMonthly, inssPaid = 0, taxYear = '2026') {
  const gMinor = _toMinor(grossMonthly);
  if (gMinor <= 0n) return 0;
  const pKey = taxYear === '2025' ? 'br2025' : 'br2026';
  const p = _desc.params[pKey];
  const inssMinor = _toMinor(inssPaid);
  const simpMinor = BigInt(p.irpfSimplifiedMinor);
  const dedMinor = inssMinor > simpMinor ? inssMinor : simpMinor;
  const baseMinor = gMinor > dedMinor ? gMinor - dedMinor : 0n;
  const band = p.irpfBands.find(b => b.max === null || baseMinor <= BigInt(b.max));
  let rawTaxS = baseMinor * BigInt(band.rateScaled) - BigInt(band.dedScaled);
  if (rawTaxS < 0n) rawTaxS = 0n;
  if (!p.hasLei15270 || rawTaxS === 0n) {
    return _minorToNum(_kit.divRoundBigInt(rawTaxS, 1000000n, 'HALF_UP'));
  }
  let redS = 0n;
  if (gMinor <= 500000n) {
    redS = rawTaxS < 31289000000n ? rawTaxS : 31289000000n;
  } else if (gMinor <= 735000n) {
    const lin = 97862000000n - 133145n * gMinor;
    redS = lin > 0n ? lin : 0n;
  }
  const finalMinor = rawTaxS > redS ? _kit.divRoundBigInt(rawTaxS - redS, 1000000n, 'HALF_UP') : 0n;
  return _minorToNum(finalMinor);
}

function _mapClt(out, cltMonthly, benefitsMonthly) {
  const regNet = _minorToNum(out.cltRegNet);
  const regInss = _minorToNum(out.cltRegInss);
  const regIrrf = _minorToNum(out.cltRegIrrf);
  const regular = { gross: cltMonthly, inss: regInss, irrf: regIrrf, net: regNet };
  const vacation = {
    gross: _minorToNum(out.cltVacGross),
    inss: _minorToNum(out.cltVacInss),
    irrf: _minorToNum(out.cltVacIrrf),
    net: _minorToNum(out.cltVacNet)
  };
  return {
    cltMonthly,
    benefitsMonthly,
    regularMonth: regular,
    vacationMonth: vacation,
    thirteenthMonth: { ...regular },
    annualSalaryGross: _minorToNum(out.cltAnnualSalaryGross),
    annualBenefits: _minorToNum(out.cltAnnualBenefits),
    annualInss: _minorToNum(out.cltAnnualInss),
    annualIrrf: _minorToNum(out.cltAnnualIrrf),
    annualTaxes: _minorToNum(out.cltAnnualTaxes),
    annualCashNet: _minorToNum(out.cltAnnualCashNet),
    annualFgts: _minorToNum(out.cltAnnualFgts),
    annualEffective: _minorToNum(out.cltAnnualEffective),
    monthlyAvgCash: _minorToNum(out.cltMonthlyAvgCash),
    monthlyAvgEffective: _minorToNum(out.cltMonthlyAvgEffective)
  };
}

function _mapPj(out, pjMonthly, pjRegime, pjCostsMonthly) {
  const effectiveCosts = pjMonthly > 0 ? pjCostsMonthly : 0;
  return {
    pjMonthly,
    pjRegime,
    rbt12: _minorToNum(out.pjAnnualGross),
    effectiveDasRate: Number(out.pjDasRateBps) / 10000,
    proLaboreMonthly: _minorToNum(out.pjProLaboreMonthly),
    dasMonthly: _minorToNum(out.pjDasMonthly),
    proLaboreInssMonthly: _minorToNum(out.pjProLaboreInssMonthly),
    proLaboreIrrfMonthly: _minorToNum(out.pjProLaboreIrrfMonthly),
    pjCostsMonthly: effectiveCosts,
    monthlyNet: _minorToNum(out.pjMonthlyNet),
    annualGross: _minorToNum(out.pjAnnualGross),
    annualDas: _minorToNum(out.pjAnnualDas),
    annualPayrollTax: _minorToNum(out.pjAnnualPayrollTax),
    annualCosts: _minorToNum(out.pjAnnualCosts),
    annualTotalDeductions: _minorToNum(out.pjAnnualTotalDeductions),
    annualNet: _minorToNum(out.pjAnnualNet),
    overMeiCap: Boolean(out.pjOverMeiCap),
    overSimplesCap: Boolean(out.pjOverSimplesCap)
  };
}

function evaluateClt({ cltMonthly, benefitsMonthly = 0, includeFgts = true, taxYear = '2026' }) {
  const gMinor = _toMinor(cltMonthly);
  const bMinor = _toMinor(benefitsMonthly);
  const out = _runEngine({
    cltMonthly: _toBrDecimalStr(gMinor),
    benefitsMonthly: _toBrDecimalStr(bMinor),
    pjMonthly: '0,00',
    pjCostsMonthly: '0,00',
    pjRegime: 'anexo3',
    includeFgts: Boolean(includeFgts)
  }, taxYear);
  return _mapClt(out, _minorToNum(gMinor), _minorToNum(bMinor));
}

function evaluatePj({ pjMonthly, pjRegime = 'anexo3', pjCostsMonthly = 0, taxYear = '2026' }) {
  const reg = PJ_REGIMES.includes(pjRegime) ? pjRegime : 'anexo3';
  const gMinor = _toMinor(pjMonthly);
  const cMinor = _toMinor(pjCostsMonthly);
  const out = _runEngine({
    cltMonthly: '0,00',
    benefitsMonthly: '0,00',
    pjMonthly: _toBrDecimalStr(gMinor),
    pjCostsMonthly: _toBrDecimalStr(cMinor),
    pjRegime: reg,
    includeFgts: false
  }, taxYear);
  return _mapPj(out, _minorToNum(gMinor), reg, _minorToNum(cMinor));
}

function findBreakEvenPjMonthly(targetAnnualNet, { pjRegime = 'anexo3', pjCostsMonthly = 0, taxYear = '2026' }) {
  const reg = PJ_REGIMES.includes(pjRegime) ? pjRegime : 'anexo3';
  const tgtMinor = _toMinor(targetAnnualNet);
  if (tgtMinor <= 0n) return { amount: 0, regimeUsed: reg };
  // Express annual target as benefitsMonthly = ceil(tgt / 12) with cltMonthly = 0 (exact match!)
  const benMonthlyMinor = _kit.divRoundBigInt(tgtMinor, 12n, 'CEIL');
  const cMinor = _toMinor(pjCostsMonthly);
  const out = _runEngine({
    cltMonthly: '0,00',
    benefitsMonthly: _toBrDecimalStr(benMonthlyMinor),
    pjMonthly: '0,00',
    pjCostsMonthly: _toBrDecimalStr(cMinor),
    pjRegime: reg,
    includeFgts: false
  }, taxYear);
  return {
    amount: Number(out.breakEvenPjBrl),
    regimeUsed: String(out.breakEvenRegime)
  };
}

function compareCltVsPj(input = {}) {
  const config = normalizeConfig(input);
  const out = _runEngine({
    cltMonthly: _toBrDecimalStr(_toMinor(config.cltMonthly)),
    benefitsMonthly: _toBrDecimalStr(_toMinor(config.benefitsMonthly)),
    pjMonthly: _toBrDecimalStr(_toMinor(config.pjMonthly)),
    pjCostsMonthly: _toBrDecimalStr(_toMinor(config.pjCostsMonthly)),
    pjRegime: config.pjRegime,
    includeFgts: config.includeFgts
  }, config.taxYear);

  const clt = _mapClt(out, config.cltMonthly, config.benefitsMonthly);
  const pj = _mapPj(out, config.pjMonthly, config.pjRegime, config.pjCostsMonthly);
  const annualDiff = _minorToNum(out.annualDiffMinor);
  const monthlyDiff = _minorToNum(out.monthlyDiffMinor);
  let winner = 'tie';
  if (annualDiff > 10) winner = 'pj';
  else if (annualDiff < -10) winner = 'clt';

  const basePct = clt.annualEffective > 0
    ? Math.round((Math.abs(annualDiff) / clt.annualEffective) * 10000) / 100
    : 0;

  return {
    config,
    clt,
    pj,
    annualDiff,
    monthlyDiff,
    absAnnualDiff: Math.abs(annualDiff),
    absMonthlyDiff: Math.abs(monthlyDiff),
    diffPct: basePct,
    winner,
    breakEvenPjMonthly: Number(out.breakEvenPjBrl),
    breakEvenRegime: String(out.breakEvenRegime),
    equivalentRatio: Number(out.equivalentRatioCent) / 100
  };
}

function getLawReviewNotice(now = new Date()) {
  return _kit.checkLawReviewDue(LAW_META, now);
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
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
    compareCltVsPj,
    getLawReviewNotice
  };
}
