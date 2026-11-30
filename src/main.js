import { createApp } from "vue";
import { inject } from "@vercel/analytics";
import App from "./App.vue";
import "./style.css";

createApp(App).mount("#app");

inject({ mode: import.meta.env.PROD ? "production" : "development" });

const umamiWebsiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim();

if (import.meta.env.PROD && umamiWebsiteId) {
  const tracker = document.createElement("script");
  tracker.src = "https://cloud.umami.is/script.js";
  tracker.async = true;
  tracker.dataset.websiteId = umamiWebsiteId;
  tracker.dataset.excludeSearch = "true";
  tracker.dataset.excludeHash = "true";
  document.head.appendChild(tracker);
}
