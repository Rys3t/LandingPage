# 個人介紹頁面

整合個人介紹、社群連結與攝影作品的響應式網站。

- 人像／活動與街拍作品展示，支援依系列及標籤篩選。
- 瀑布流相簿與照片燈箱，支援鍵盤操作與手機瀏覽。
- 從 Cloudinary 自動更新作品，燈箱照片加入浮水印。
- 支援淺色／深色主題，以及繁體中文、英文和日文介面。
- 可分享篩選後的作品網址。

## Umami Cloud

1. 在 [Umami Cloud](https://cloud.umami.is/) 的 **Websites** 新增正式網站，從追蹤碼複製 `data-website-id`。
2. 在 Vercel 專案的 **Settings → Environment Variables** 新增 `VITE_UMAMI_WEBSITE_ID`，填入 Website ID，套用至 **Production** 後重新部署。
3. 開啟正式網站的首頁及作品集，確認 Umami 後台收到兩個路徑的瀏覽紀錄。

Website ID 是瀏覽器可見的公開設定。Umami 只在有填寫 ID 的正式版建置中載入。瀏覽量按頁面路徑計算，網址的查詢參數與 fragment 不會送出。Vercel Analytics 仍會獨立收集流量。
