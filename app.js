'use strict';

const el = id => document.getElementById(id);
const storageKey = 'br-clt-vs-pj.language';
const stateKey = 'br-clt-vs-pj.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_CONFIG);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_CONFIG);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatBrl(amount, decimals = 0) {
  const code = currentLang();
  const locale = code === 'pt' ? 'pt-BR' : 'en-US';
  return 'R$ ' + Number(amount).toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function formatCompactBrl(amount) {
  const v = Math.round(amount);
  if (v >= 1000000) return 'R$ ' + (v / 1000000).toFixed(2) + 'M';
  if (v >= 10000) return 'R$ ' + Math.round(v / 1000) + 'k';
  return formatBrl(v);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'br-clt-vs-pj', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(result) {
  const svg = el('compareSvg');
  if (!svg) return;
  const code = currentLang();
  const t = messages[code];
  const W = 640;
  const H = 164;
  const pad = { top: 20, right: 20, bottom: 24, left: 108 };
  const plotW = W - pad.left - pad.right;

  const { clt, pj, config } = result;
  const cltGrossTotal = clt.annualSalaryGross + clt.annualBenefits + (config.includeFgts ? clt.annualFgts : 0);
  const maxVal = Math.max(10000, cltGrossTotal, pj.annualGross);

  const wOf = val => Math.max(0, (val / maxVal) * plotW);
  const nodes = [];

  // Subtle vertical axis ticks (0%, 50%, 100%)
  for (const frac of [0, 0.5, 1]) {
    const x = pad.left + frac * plotW;
    nodes.push(svgEl('line', {
      x1: x, y1: pad.top - 4, x2: x, y2: H - pad.bottom,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x, y: H - 7,
      'text-anchor': frac === 1 ? 'end' : frac === 0 ? 'start' : 'middle',
      fill: '#5b665e', 'font-size': 11
    }, formatCompactBrl(maxVal * frac)));
  }

  const rows = [
    {
      y: 34,
      label: t.chartCltLabel,
      total: clt.annualEffective,
      segments: [
        { val: clt.annualCashNet, fill: '#2f5746' },
        { val: config.includeFgts ? clt.annualFgts : 0, fill: '#b88424' },
        { val: clt.annualTaxes, fill: '#c5c1b4' }
      ]
    },
    {
      y: 92,
      label: t.chartPjLabel,
      total: pj.annualNet,
      segments: [
        { val: pj.annualNet, fill: '#1f4e5f' },
        { val: pj.annualTotalDeductions, fill: '#c5c1b4' }
      ]
    }
  ];

  const barH = 30;
  for (const row of rows) {
    nodes.push(svgEl('text', {
      x: pad.left - 10, y: row.y + barH / 2 + 4,
      'text-anchor': 'end', fill: '#252f28', 'font-size': 12.5, 'font-weight': 600
    }, row.label));

    let curX = pad.left;
    for (const seg of row.segments) {
      const segW = wOf(seg.val);
      if (segW < 0.5) continue;
      nodes.push(svgEl('rect', {
        x: curX, y: row.y, width: segW, height: barH, rx: 3,
        fill: seg.fill
      }));
      curX += segW;
    }

    // Net total callout right next to net segment or end of bar
    const netText = formatCompactBrl(row.total);
    const labelX = Math.min(W - pad.right - 2, curX + 6);
    const inside = curX > pad.left + plotW * 0.84;
    nodes.push(svgEl('text', {
      x: inside ? curX - 6 : labelX,
      y: row.y + barH / 2 + 4,
      'text-anchor': inside ? 'end' : 'start',
      fill: inside ? '#252f28' : '#252f28',
      'font-size': 11.5, 'font-weight': 700
    }, netText));
  }

  svg.replaceChildren(...nodes);
}

function regimeLabel(regime, t) {
  if (regime === 'anexo5') return t.regimeAnexo5;
  if (regime === 'mei') return t.regimeMei;
  return t.regimeAnexo3;
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const result = compareCltVsPj(state);
  state = result.config;

  const { clt, pj } = result;
  const winnerPill = el('winnerPill');
  winnerPill.dataset.winner = result.winner;
  if (result.winner === 'pj') {
    winnerPill.textContent = t.winnerPj
      .replace('{amount}', formatBrl(result.absAnnualDiff))
      .replace('{pct}', result.diffPct.toFixed(1));
  } else if (result.winner === 'clt') {
    winnerPill.textContent = t.winnerClt
      .replace('{amount}', formatBrl(result.absAnnualDiff))
      .replace('{pct}', result.diffPct.toFixed(1));
  } else {
    winnerPill.textContent = t.winnerTie;
  }

  const warnPill = el('meiWarnPill');
  if (pj.overMeiCap) {
    warnPill.textContent = t.meiCapWarn;
    warnPill.hidden = false;
  } else if (pj.overSimplesCap) {
    warnPill.textContent = t.simplesCapWarn;
    warnPill.hidden = false;
  } else {
    warnPill.hidden = true;
  }

  const lawWarn = el('lawReviewWarn');
  if (lawWarn && typeof getLawReviewNotice === 'function') {
    const notice = getLawReviewNotice(new Date());
    if (notice.due) {
      lawWarn.textContent = t.lawReviewDueWarn.replace('{date}', LAW_META.reviewDue);
      lawWarn.hidden = false;
    } else {
      lawWarn.hidden = true;
    }
  }

  const cltCol = document.querySelector('[data-side="clt"]');
  const pjCol = document.querySelector('[data-side="pj"]');
  if (cltCol) cltCol.dataset.active = String(result.winner === 'clt');
  if (pjCol) pjCol.dataset.active = String(result.winner === 'pj');

  el('cltAnnualVal').textContent = formatBrl(clt.annualEffective);
  el('cltMonthlySub').textContent = t.monthlyAvg.replace('{amount}', formatBrl(clt.monthlyAvgEffective));
  el('cltFgtsSub').textContent = (state.includeFgts ? t.fgtsSubOn : t.fgtsSubOff)
    .replace('{amount}', formatBrl(clt.annualFgts));

  el('pjAnnualVal').textContent = formatBrl(pj.annualNet);
  el('pjMonthlySub').textContent = t.monthlyAvg.replace('{amount}', formatBrl(pj.monthlyNet));
  const pjEffTaxPct = pj.annualGross > 0
    ? (((pj.annualDas + pj.annualPayrollTax) / pj.annualGross) * 100).toFixed(1)
    : '0.0';
  el('pjTaxSub').textContent = t.pjTaxSub.replace('{pct}', pjEffTaxPct);

  el('breakEvenLine').textContent = t.breakEvenLine
    .replace('{pj}', formatBrl(result.breakEvenPjMonthly))
    .replace('{ratio}', result.equivalentRatio > 0 ? result.equivalentRatio.toFixed(2) + "x" : "—");

  const beNote = el('breakEvenNote');
  if (result.breakEvenRegime !== state.pjRegime) {
    beNote.textContent = t.breakEvenFallbackNote.replace('{regime}', regimeLabel(result.breakEvenRegime, t));
    beNote.hidden = false;
  } else {
    beNote.hidden = true;
  }

  // Segmented active states
  for (const btn of document.querySelectorAll('[data-regime]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.regime === state.pjRegime));
  }
  for (const btn of document.querySelectorAll('[data-fgts]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.fgts === 'true') === state.includeFgts));
  }
  for (const btn of document.querySelectorAll('[data-tax-year]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.taxYear === state.taxYear));
  }

  // Input sync without interrupting active typing
  const syncInput = (id, value) => {
    const inp = el(id);
    if (inp && document.activeElement !== inp) inp.value = String(value);
  };
  syncInput('cltGross', state.cltMonthly);
  syncInput('pjGross', state.pjMonthly);
  syncInput('benefits', state.benefitsMonthly);
  syncInput('pjCosts', state.pjCostsMonthly);
  syncAmountRange(el('cltRange'), state.cltMonthly, 1621, 40000, 250);
  syncAmountRange(el('pjRange'), state.pjMonthly, 1621, 60000, 250);

  // Breakdown cells
  el('bdCltCash').textContent = formatBrl(clt.annualCashNet);
  el('bdCltTax').textContent = '−' + formatBrl(clt.annualTaxes);
  el('bdPjTax').textContent = '−' + formatBrl(pj.annualTotalDeductions);
  el('bdBreakEven').textContent = result.equivalentRatio > 0 ? result.equivalentRatio.toFixed(2) + '×' : '—';

  renderChart(result);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  render();
}

for (const btn of document.querySelectorAll('[data-regime]')) {
  btn.onclick = () => {
    const nextRegime = btn.dataset.regime;
    const nextCost = nextRegime === 'mei' && state.pjCostsMonthly === 200 ? 0
      : nextRegime !== 'mei' && state.pjCostsMonthly === 0 ? 200
      : state.pjCostsMonthly;
    updateState({ pjRegime: nextRegime, pjCostsMonthly: nextCost });
  };
}

for (const btn of document.querySelectorAll('[data-fgts]')) {
  btn.onclick = () => updateState({ includeFgts: btn.dataset.fgts === 'true' });
}

for (const btn of document.querySelectorAll('[data-tax-year]')) {
  btn.onclick = () => updateState({ taxYear: btn.dataset.taxYear });
}

function wireStepper(inputId, downId, upId, key, step, min, max, rangeId = null) {
  const inp = el(inputId);
  el(downId).onclick = () => updateState({ [key]: Math.max(min, state[key] - step) });
  el(upId).onclick = () => updateState({ [key]: Math.min(max, state[key] + step) });
  inp.oninput = () => {
    const v = Number(inp.value);
    if (Number.isFinite(v) && v >= min) updateState({ [key]: v });
  };
  inp.onblur = () => { inp.value = String(state[key]); };
  if (rangeId) {
    el(rangeId).oninput = () => updateState({ [key]: Number(el(rangeId).value) });
  }
}

wireStepper('cltGross', 'cltDown', 'cltUp', 'cltMonthly', 500, 0, 200000, 'cltRange');
wireStepper('pjGross', 'pjDown', 'pjUp', 'pjMonthly', 500, 0, 400000, 'pjRange');
wireStepper('benefits', 'benDown', 'benUp', 'benefitsMonthly', 100, 0, 50000);
wireStepper('pjCosts', 'costDown', 'costUp', 'pjCostsMonthly', 50, 0, 50000);

el('share').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = compareCltVsPj(state);
  const summary = t.shareSummary
    .replace('{year}', state.taxYear)
    .replace('{cltGross}', formatBrl(state.cltMonthly))
    .replace('{benefits}', formatBrl(state.benefitsMonthly))
    .replace('{cltNet}', formatBrl(res.clt.annualEffective))
    .replace('{regime}', regimeLabel(state.pjRegime, t))
    .replace('{pjGross}', formatBrl(state.pjMonthly))
    .replace('{pjNet}', formatBrl(res.pj.annualNet))
    .replace('{winner}', el('winnerPill').textContent)
    .replace('{breakEven}', formatBrl(res.breakEvenPjMonthly))
    .replace('{ratio}', res.equivalentRatio > 0 ? res.equivalentRatio.toFixed(2) + "x" : "—");
  const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
  const fullText = url ? `${summary}\n${url}` : summary;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(url ? { title: document.title, text: summary, url } : { title: document.title, text: summary });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(fullText);
      showToast(t.shareCopied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = fullText;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.shareCopied : t.shareFailed);
  } catch {
    showToast(t.shareFailed);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_CONFIG);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

// Anchor the original step at the accepted amount. Keep the window while
// dragging so the opposite arrow can return to the starting amount.
function syncAmountRange(range, value, low, high, step) {
  const ticks = n => Math.floor(n / step + 1e-8);
  const offset = (value - Number(range.min)) / step;
  if (Number(range.step) !== step || value < Number(range.min) ||
      value > Number(range.max) || Math.abs(offset - Math.round(offset)) > 1e-8) {
    range.step = String(step);
    range.min = String(+(value - Math.max(0, ticks(value - low)) * step).toFixed(8));
    range.max = String(+(value + Math.max(0, ticks(high - value)) * step).toFixed(8));
  }
  range.value = String(value);
}

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
