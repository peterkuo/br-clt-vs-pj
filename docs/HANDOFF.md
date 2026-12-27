# br-clt-vs-pj 接手紀錄

## 專案定位與地區標記
- **產品名稱**：BR CLT vs PJ Comparison（巴西 CLT vs PJ 稅後實領比較 / Comparador CLT vs PJ）
- **Slug / Repo**：`br-clt-vs-pj` / `peterkuo/br-clt-vs-pj`（**尚未建倉，待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`BR`**（公開清單 `webApps` 投遞時須標記 `data-region="BR"`）。
- **語系政策**：依 `webapp-kit/languages.md` Beta 期規範，產品內文 UI 支援 `pt` + `en`（其餘首選語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附巴西地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。
- **雙導流與 R053**：主頁結果區放置 `#share` 分享按鈕；「？」彈窗底部保留 `#moreApps`（固定指向 `https://peterkuo.github.io/webApps/`，不帶參數，絕不放主頁）與 `#feedback`。

## 預覽編號與離線單檔
- 已執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留 `#moreApps` 與 `#feedback` 精確白名單外部連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs br-clt-vs-pj --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs br-clt-vs-pj
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：**本機獨立 Git 已建立並完成首版乾淨提交（`main` 分支）**，未執行 `gh repo create` 或 `git push`；**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**。
- **目標儲存庫**：`https://github.com/peterkuo/br-clt-vs-pj`（Public，主分支 `main`）
- **目標 Pages 網址**：`https://peterkuo.github.io/br-clt-vs-pj/`（`main` `/` 根目錄部署，HTTPS 強制）
- **目標公開清單參數**：`data-region="BR"`、`Beta` 標籤、`(A)` 類硬地區限定。
- **Local 測試清單**：已透過 `catalog.mjs --add br-clt-vs-pj "BR CLT vs PJ Comparison"` 登記。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 2026 INSS 上限 R$ 8,475.55／IRPF 15.270 號法 R$ 5,000 免稅減免／CLT 13º+1/3 férias+8% FGTS／PJ Anexo III Fator R vs Anexo V vs MEI 上限與損益兩平驗證、`[pt, en]` 回退、18 語 `directory-names.json`、白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs br-clt-vs-pj --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs br-clt-vs-pj`：PASS（5/5 gates）
- 無頭 Edge CDP 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`/`pt`、Anexo V/MEI 切換、`?` 彈窗與 `#moreApps` 位置、`file://offline.html`）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據：Portaria MPS/MF nº 13/2026（INSS 累進級距與上限 R$ 8.475,55、基本工資 R$ 1.621,00）、Lei nº 15.270/2025（IRPF 月薪 ≤ R$ 5.000 免稅紅利與至 R$ 7.350 漸退）、LC 123/2006 Simples Nacional Anexo III / V（28% Fator R、11% pró-labore INSS）與 2026 DAS MEI Serviços（R$ 86,05/月，年上限 R$ 81.000），並附 2025 基準對照切換。

## 已知限制與下一步
- 各州／市可能對特定行業另有微幅 ISS 或工會規費差異，使用者可透過「PJ Accounting / Costs」欄位微調。
- 待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`（標註 `data-region="BR"` 與 `Beta`）。
- 未來轉正（移除 `Beta`）前需評估補齊全 18 語系 UI 與執行 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T00:41:55.777Z
- **GitHub 儲存庫**：https://github.com/peterkuo/br-clt-vs-pj（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/br-clt-vs-pj/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs br-clt-vs-pj --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
