'use strict';

// (A)-class Brazil-specific app: UI supports Portuguese (pt) + English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "BR CLT vs PJ",
    "regionBadge": "Brazil · BR",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "winnerPj": "PJ pays +{amount}/yr (+{pct}%)",
    "winnerClt": "CLT pays +{amount}/yr (+{pct}%)",
    "winnerTie": "Roughly equal take-home",
    "cltCardLabel": "CLT Annual Net",
    "pjCardLabel": "PJ Annual Net",
    "monthlyAvg": "avg {amount}/mo",
    "fgtsSubOn": "includes +{amount} FGTS (8%)",
    "fgtsSubOff": "cash only (+{amount} FGTS excl.)",
    "pjTaxSub": "effective tax {pct}% (DAS + INSS/IR)",
    "breakEvenLine": "Break-even PJ invoice: {pj}/mo ({ratio} CLT gross)",
    "breakEvenFallbackNote": "Break-even solved in {regime} (exceeds R$ 81k/yr MEI cap)",
    "meiCapWarn": "Exceeds MEI R$ 81,000/yr cap — Simples Nacional required",
    "simplesCapWarn": "Exceeds Simples Nacional R$ 4.8M/yr cap",
    "lawReviewDueWarn": "Tax table review due ({date}) — calculator remains open; verify current-year rates.",
    "cltGrossLabel": "CLT Monthly Gross (R$)",
    "pjGrossLabel": "PJ Monthly Invoice (R$)",
    "regimeLabel": "PJ Tax Regime",
    "regimeAnexo3": "Anexo III · Fator R",
    "regimeAnexo3Sub": "28% pró-labore · 6%+",
    "regimeAnexo5": "Anexo V",
    "regimeAnexo5Sub": "Min. wage · 15.5%+",
    "regimeMei": "MEI Serviços",
    "regimeMeiSub": "R$ 86/mo · ≤81k/yr",
    "benefitsLabel": "CLT VR / VA / Health (R$/mo)",
    "pjCostsLabel": "PJ Accounting / Costs (R$/mo)",
    "fgtsModeLabel": "FGTS (8% deposit)",
    "fgtsInclude": "Include FGTS (+8% + 13º/férias)",
    "fgtsCashOnly": "Cash take-home only",
    "chartTitle": "Annual Gross vs Net Breakdown (BRL)",
    "legendNet": "Net cash",
    "legendFgts": "FGTS",
    "legendTax": "Tax & costs",
    "chartCltLabel": "CLT Total",
    "chartPjLabel": "PJ Invoice",
    "bdCltCash": "CLT Cash (13º + 1/3 férias + VR)",
    "bdCltTax": "CLT INSS + IRRF",
    "bdPjTax": "PJ DAS + INSS/IRRF + Costs",
    "bdBreakEven": "Equivalent PJ / CLT Ratio",
    "share": "Share comparison",
    "shareCopied": "Comparison summary copied.",
    "shareFailed": "Unable to share or copy summary.",
    "reset": "Reset",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (Brazil 2025–2026 rules). Not official legal, tax, or accounting advice.",
    "taxYearHeading": "Tax Table Year",
    "taxYear2026": "2026 (Lei 15.270 IRPF exempt ≤ R$ 5k · INSS 2026)",
    "taxYear2025": "2025 Baseline (INSS floor R$ 1,518 · classic IRPF)",
    "taxYearNote": "Sources: Portaria MPS/MF nº 13/2026 (INSS floor R$ 1,621, ceiling R$ 8,475.55), Lei nº 15.270/2025 (IRPF exemption ≤ R$ 5,000 and phase-out to R$ 7,350), LC 123/2006 Simples Nacional Anexo III/V (28% Fator R, 11% INSS on pró-labore), and DAS MEI Serviços R$ 86.05/mo.",
    "regionHeading": "Applicable Country & Disclaimer",
    "regionNotice": "Built exclusively for Brazilian CLT vs PJ payroll & tax comparison (BR). Figures are computed locally on your device for planning reference only — not official legal, tax, or accounting advice. Consult a licensed Brazilian contador for formal tax filing.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "shareSummary": "BR CLT vs PJ ({year})\nCLT: {cltGross}/mo + {benefits} VR/VA → {cltNet}/yr\nPJ ({regime}): {pjGross}/mo → {pjNet}/yr\nResult: {winner}\nBreak-even PJ: {breakEven}/mo ({ratio} CLT)",
    "shareApp": "Share this app"
  },
  "pt": {
    "name": "Português",
    "appTitle": "Comparador CLT vs PJ",
    "regionBadge": "Brasil · BR",
    "language": "Idioma",
    "auto": "Automático",
    "help": "Ajuda e Regras",
    "close": "Fechar",
    "winnerPj": "PJ rende +{amount}/ano (+{pct}%)",
    "winnerClt": "CLT rende +{amount}/ano (+{pct}%)",
    "winnerTie": "Líquido anual praticamente empatado",
    "cltCardLabel": "Líquido Anual CLT",
    "pjCardLabel": "Líquido Anual PJ",
    "monthlyAvg": "média {amount}/mês",
    "fgtsSubOn": "inclui +{amount} de FGTS (8%)",
    "fgtsSubOff": "só dinheiro (+{amount} FGTS fora)",
    "pjTaxSub": "carga efetiva {pct}% (DAS + INSS/IR)",
    "breakEvenLine": "PJ equivalente ao CLT: {pj}/mês ({ratio} bruto CLT)",
    "breakEvenFallbackNote": "Equilíbrio calculado no {regime} (excede teto MEI R$ 81 mil/ano)",
    "meiCapWarn": "Excede teto MEI de R$ 81.000/ano — exige Simples Nacional",
    "simplesCapWarn": "Excede limite de R$ 4,8 mi/ano do Simples Nacional",
    "lawReviewDueWarn": "Revisão da tabela tributária pendente ({date}) — cálculo mantido aberto; confira alíquotas atuais.",
    "cltGrossLabel": "Salário Bruto CLT (R$/mês)",
    "pjGrossLabel": "Faturamento PJ (R$/mês)",
    "regimeLabel": "Regime Tributário PJ",
    "regimeAnexo3": "Anexo III · Fator R",
    "regimeAnexo3Sub": "28% pró-labore · 6%+",
    "regimeAnexo5": "Anexo V",
    "regimeAnexo5Sub": "1 salário mín. · 15,5%+",
    "regimeMei": "MEI Serviços",
    "regimeMeiSub": "R$ 86/mês · ≤81 mil/ano",
    "benefitsLabel": "Benefícios CLT VR / VA / Saúde (R$/mês)",
    "pjCostsLabel": "Contabilidade / Custos PJ (R$/mês)",
    "fgtsModeLabel": "FGTS (depósito 8%)",
    "fgtsInclude": "Incluir FGTS (+8% + 13º/férias)",
    "fgtsCashOnly": "Apenas líquido no bolso",
    "chartTitle": "Composição Anual: Bruto vs Líquido (BRL)",
    "legendNet": "Líquido",
    "legendFgts": "FGTS",
    "legendTax": "Impostos e custos",
    "chartCltLabel": "Total CLT",
    "chartPjLabel": "Faturamento PJ",
    "bdCltCash": "CLT Dinheiro (13º + 1/3 férias + VR)",
    "bdCltTax": "CLT INSS + IRRF",
    "bdPjTax": "PJ DAS + INSS/IRRF + Custos",
    "bdBreakEven": "Fator de Equivalência PJ / CLT",
    "share": "Compartilhar comparativo",
    "shareCopied": "Resumo copiado.",
    "shareFailed": "Não foi possível compartilhar ou copiar o resumo.",
    "reset": "Limpar",
    "resetDone": "Valores restaurados.",
    "undo": "Desfazer",
    "disclaimerShort": "Apenas estimativa local (regras Brasil 2025–2026). Não constitui aconselhamento jurídico, fiscal ou contábil.",
    "taxYearHeading": "Ano das Tabelas Tributárias",
    "taxYear2026": "2026 (Lei 15.270 isenção IRPF ≤ R$ 5 mil · INSS 2026)",
    "taxYear2025": "2025 Base (Piso INSS R$ 1.518 · IRPF anterior)",
    "taxYearNote": "Fontes: Portaria MPS/MF nº 13/2026 (piso INSS R$ 1.621, teto R$ 8.475,55), Lei nº 15.270/2025 (isenção IRPF ≤ R$ 5.000 e redução gradual até R$ 7.350), LC 123/2006 Simples Nacional Anexos III/V (Fator R 28%, INSS 11% sobre pró-labore) e DAS MEI Serviços R$ 86,05/mês.",
    "regionHeading": "País Aplicável e Isenção de Responsabilidade",
    "regionNotice": "Desenvolvido exclusivamente para comparação trabalhista e tributária no Brasil (BR). Todos os cálculos rodam localmente no seu dispositivo apenas para referência — não substituem parecer jurídico, tributário ou de contador habilitado.",
    "moreApps": "Mais apps de TaiOne ↗",
    "moreAppsAria": "Mais apps de TaiOne (abre em uma nova aba)",
    "pastTitle": "Histórico de versões",
    "pastCurrent": "Versão atual",
    "pastHint": "Abra uma versão fixa em outra aba com configurações separadas ou baixe o arquivo HTML. A versão atual não muda.",
    "openPast": "Abrir",
    "savePast": "Baixar",
    "pastAll": "Ver todas as versões",
    "pastLoading": "Carregando…",
    "pastEmpty": "Não há versões anteriores disponíveis.",
    "pastUnavailable": "Confira a conexão e abra o histórico novamente.",
    "installApple": "No Safari, toque em Compartilhar → Adicionar à Tela de Início → Adicionar.",
    "installAndroid": "No Chrome, abra o menu ⋮, escolha Instalar ou Adicionar à tela inicial e siga as instruções.",
    "download": "Baixar HTML para uso offline",
    "browserUpdates": "O navegador procura atualizações ao abrir a página.",
    "updates": "Para atualizar o aplicativo instalado, toque em “Verificar e instalar atualizações”. A nova versão será usada na próxima abertura.",
    "downloadHelp": "Salva a versão atual como HTML offline. O download não atualiza o aplicativo instalado. Baixe o arquivo novamente após atualizar.",
    "fixedVersion": "O arquivo HTML não se atualiza sozinho, mesmo com internet. Baixe-o novamente para obter uma versão mais recente.",
    "author": "TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.",
    "feedback": "Relatar problema / sugestão / ideia",
    "checkUpdate": "Verificar e instalar atualizações",
    "checking": "Verificando…",
    "latest": "Você já tem a versão mais recente.",
    "updated": "A nova versão será aplicada na próxima vez que abrir o app.",
    "updateFailed": "Falha ao atualizar. Confira a conexão e tente novamente.",
    "shareSummary": "CLT vs PJ Brasil ({year})\nCLT: {cltGross}/mês + {benefits} benefícios → {cltNet}/ano\nPJ ({regime}): {pjGross}/mês → {pjNet}/ano\nResultado: {winner}\nPJ equivalente: {breakEven}/mês ({ratio} CLT)",
    "shareApp": "Compartilhar este app"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
