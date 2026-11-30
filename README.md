# 個人介紹頁面

整合個人介紹、社群連結與攝影作品的響應式網站。

- 人像／活動與街拍作品展示，支援依系列及標籤篩選。
- 瀑布流相簿與照片燈箱，支援鍵盤操作與手機瀏覽。
- 從 Cloudinary 自動更新作品，燈箱照片加入浮水印。
- 支援淺色／深色主題，以及繁體中文、英文和日文介面。
- 可分享篩選後的作品網址。

## 首頁 Bio

在 [`src/data/bio.js`](src/data/bio.js) 調整以下設定，重新建置後生效。

- `bioPhrases` 管理繁體中文、英文和日文的文案與輪播順序。單則文案內可用 `\n` 換行。
- `bioMessages` 管理各語言固定顯示的問候、句子前後文字與結尾邀請。
- `bioTypography` 管理字級、字重、行高、字距與顏色。
- `bioAnimation` 可切換 `slide`（滑入淡入）、`fade`（純淡入淡出）或 `none`（無轉場），也可調整輪播和轉場時間。將 `intervalMs` 設為 `0` 可固定顯示第一則。

## Umami Cloud

1. 在 [Umami Cloud](https://cloud.umami.is/) 的 **Websites** 新增正式網站，從追蹤碼複製 `data-website-id`。
2. 在 Vercel 專案的 **Settings → Environment Variables** 新增 `VITE_UMAMI_WEBSITE_ID`，填入 Website ID，套用至 **Production** 後重新部署。
3. 開啟正式網站的首頁及作品集，確認 Umami 後台收到兩個路徑的瀏覽紀錄。

Website ID 是瀏覽器可見的公開設定。Umami 只在有填寫 ID 的正式版建置中載入。瀏覽量按頁面路徑計算，網址的查詢參數與 fragment 不會送出。Vercel Analytics 仍會獨立收集流量。
