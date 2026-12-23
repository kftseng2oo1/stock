# 股市探針

> AI 供應鏈台股追蹤：即時行情、K 線、財報、月營收、三大法人與新聞

## 📦 包含檔案

- `icon-192.png`
- `icon-512.png`
- `manifest.json`
- `sw.js`
- `index.html`
- `icon.svg`
- `icon-maskable.svg`
- `offline.html`

## 🚀 部署到 GitHub Pages

```bash
git init
git add .
git commit -m "init: 股市探針 PWA"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

然後在 GitHub repo → **Settings → Pages** → Source 選 `main` 分支，等待幾分鐘後即可訪問。

## 📱 安裝 PWA

在支援的瀏覽器（Chrome / Edge / Safari iOS）中打開網頁，  
點擊「**安裝**」或「**加入主畫面**」即可將此 App 安裝到裝置。

## 📡 資料來源

前端呼叫 `arcar.kftseng2oo1.workers.dev/stock/*`（arcar v38 起提供）：

- 即時行情：證交所 MIS，失敗時改用 Yahoo
- 日線、評價、財報、月營收、法人、外資持股：FinMind
- 新聞：Yahoo 股市 RSS

抓不到的資料顯示「—」，不放假數字。關聯度為人工主觀評分。

## ⚙ 技術規格

| 項目 | 值 |
|------|-----|
| display | standalone |
| theme_color | #070b12 |
| lang | zh-TW |
| scope | /stock/ |

---
*由 [PWA 打包神器](https://github.com) 自動生成*
