# 威志雲端官網

Next.js 16（App Router）、Tailwind CSS 4，無資料庫。

- 本機執行：`npm install`，再執行 `npm run dev`
- 文字、價格、案例、沿革：`lib/content.ts`
- 公司資料與選單：`lib/site.ts`
- 環境變數：見 `.env.example`。未設定 Resend 時，諮詢表單會請訪客改以電話聯繫
- 預設不讓搜尋引擎收錄；正式上線時將 `ALLOW_INDEXING` 設為 `true`
