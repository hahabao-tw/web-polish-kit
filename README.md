# web-polish-kit

讓網站有質感的動畫／互動套件：**最小範例＋釘死的版本＋使用條件**。

- 不含任何套件原始碼；一律由 npm 安裝（`node_modules/` 不入版控）。
- 每個版本都經過安全、授權、隱藏設定等面向的審查，結果紀錄在 `reviews.json`（完整審查報告存放在作者的私人 repo，不公開）。
- **升級版本前，先重新審查新版本**，再改這裡的版本號。

## 快速開始（純 HTML/JS）

```bash
cd vanilla
npm ci                       # .npmrc 已設 ignore-scripts、save-exact
python3 -m http.server 8000  # 不需要建置工具
# 開 http://localhost:8000/
```

Barba.js 範例必須用 http 伺服器開，不能用 `file://`。

## 結構

```
web-polish-kit/
├── README.md
├── THIRD_PARTY_NOTICES.md   各套件授權全文（散布網站時附上）
├── reviews.json             審查 SHA、日期、等級、npm 版本與審查 SHA 的對應
├── demos/index.html         16 個套件的官方 demo 連結頁
├── vanilla/                 純 HTML/JS，可直接執行
│   ├── index.html           範例入口
│   ├── shared/              共用樣式與頂欄
│   └── examples/
│       ├── combo-dashboard/ Lenis + GSAP + AOS 儀表板組合
│       ├── lenis/ barba/ aos/
│       ├── gsap/ anime/ motion/ lottie/
│       ├── three/ pixi/ paper/ p5/
│       └── typing/ swiper/ matter/
└── react/                   React 19 + Vite 範例
```

## 套件總表

| 套件 | 版本 | 授權 | 使用條件 |
|---|---|---|---|
| Lenis | 1.3.32 | MIT | — |
| Barba.js | @barba/core 2.10.3 | MIT | 只用 http 伺服器；CDN 要寫完整版本＋SRI |
| AOS | 2.3.4 | MIT | 2018 年後停更 |
| GSAP | 3.15.1 | **GSAP Standard No-Charge（非開源）** | 可商用；**不可把 GSAP 檔案提交進 repo**，只用 npm 引用 |
| Anime.js | 5.1.0 | MIT | 官網視覺化編輯器另售，不在 MIT 範圍 |
| Motion | 15.0.3 | MIT | 不要用 AI 代理開它的原始碼 repo |
| Lottie | 5.13.0 | MIT | **只用 `lottie_light`**；只播自己產出、自己託管的 JSON；不要裝 AE 外掛 .zxp |
| Three.js | 0.188.0 | MIT | 不要複製 three.js repo 的 examples 素材（部分 CC BY-NC） |
| React Three Fiber | 9.8.2 | MIT | React >=19 <19.4 |
| PixiJS | 8.24.0 | MIT | 不用 KTX2／Basis，或轉碼器自架 |
| Paper.js | 0.17.0 | MIT | 用 `paper-core`；不用 PaperScript（會 eval） |
| p5.js | 2.4.0 | **LGPL-2.1** | 以獨立 `<script>` 載入未修改檔；附 license.txt；不抄 p5js.org 範例（CC BY-NC-SA） |
| Swiper | 14.5.0 | MIT | 不用 Swiper repo 的範例照片 |
| Matter.js | 0.20.0 | MIT | 不點 README Gallery 的 glyphfinder.com（轉址到可疑網域） |
| ~~Typed.js~~ | — | GPL-3.0 | 不收錄；改用 `examples/typing/` 自寫版 |
| ~~Theatre.js~~ | — | Apache-2.0＋AGPL | 不收錄；已停止維護，編輯器為 AGPL |

## React 範例

`react/` 是 React 19 + Vite 的範例：Motion 彈簧卡片（含共享版面動畫）、React Three Fiber 3D 場景（lazy 載入）、Swiper 卡片輪播、Lenis 整頁平滑捲動。

```bash
cd react
npm ci
npm audit signatures   # 確認套件簽章
npm run dev            # http://localhost:5173（預設只綁 localhost；不要加 --host）
npm run build && npm run preview
```

| 套件 | 版本 | 授權 | 使用條件 |
|---|---|---|---|
| React / react-dom | 19.3.1 | MIT | 不要用 AI 代理開 React 的原始碼 repo（內含 .claude 設定） |
| Vite | 8.4.5 | MIT（lightningcss 為 MPL-2.0） | dev server 不加 `--host`、保留 `server.fs` 預設 |
| @vitejs/plugin-react | 6.4.0 | MIT | — |

## 共同規則

- 版本寫死（無 `^`）、提交 lockfile、用 `npm ci`。
- 範例全部從 `node_modules` 載入，不用 CDN；需要 CDN 時寫完整版本並加 SRI。
- 不啟用 Dependabot／Renovate。
- GitHub Actions 一律釘完整 commit SHA，不用 `@v5` 這類會移動的 tag。
- 本 repo 不放任何 AI 代理設定檔。

## 網站版（GitHub Pages）

`scripts/build-site.sh` 會組出 `_site/`：入口頁、demo 連結頁、15 個純 JS 範例（只複製用到的套件檔案）、React 範例建置結果與 `LICENSES/`。

```bash
(cd vanilla && npm ci) && (cd react && npm ci)
./scripts/build-site.sh
python3 -m http.server -d _site 8000
```

推送到 main 後，`.github/workflows/pages.yml` 會自動組建並發布。workflow 只引用兩個已審查的 Action（釘完整 SHA），Node 由 nodejs.org 官方 tarball 安裝並驗證 SHA-256；升級任何 Action 或 Node 版本前須重新審查。

GSAP 等套件檔案只出現在部署出去的網站（屬授權允許的「在網站中使用」），不提交進本 repo。
