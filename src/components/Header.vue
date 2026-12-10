<script setup>
import { computed, onUnmounted, ref } from "vue";
import logoUrl from "../assets/Rys3t_logo.svg";

const props = defineProps({
  sidebarOpen: { type: Boolean, required: true },
  locale: { type: String, default: "zh" },
  aboutActive: { type: Boolean, default: false },
  aboutHref: { type: String, default: "/" },
  showOverview: { type: Boolean, default: false },
  overviewActive: { type: Boolean, default: false },
});

const emit = defineEmits(["toggle", "toggle-overview", "change-locale", "show-about"]);

function openAbout(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  emit("show-about");
}

const languages = [
  { code: "en", label: "English", short: "EN" },
  { code: "ja", label: "日本語", short: "日" },
  { code: "zh", label: "中文", short: "中" },
];

const translations = {
  en: { menu: "Toggle sidebar", language: "Language", home: "Rys3t_ home", about: "About", overview: "Overview" },
  ja: { menu: "サイドバーを開閉", language: "言語", home: "Rys3t_ ホーム", about: "紹介", overview: "一覧表示" },
  zh: { menu: "開合側邊欄", language: "語言", home: "Rys3t_ 首頁", about: "關於", overview: "總覽" },
};
const headerCopy = computed(() => translations[props.locale] ?? translations.en);

const theme = ref(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const themeLabel = computed(() => ({
  en: theme.value === "dark" ? "Switch to light mode" : "Switch to dark mode",
  ja: theme.value === "dark" ? "ライトモードに切り替え" : "ダークモードに切り替え",
  zh: theme.value === "dark" ? "切換明亮模式" : "切換深色模式",
}[props.locale]));
function toggleTheme() {
  theme.value = theme.value === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme.value;
  try { localStorage.setItem("portfolio-theme", theme.value); } catch { /* Storage may be unavailable. */ }
}

const scrolled = ref(false);
const onScroll = () => (scrolled.value = window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <header class="header" :class="{ glass: scrolled, 'has-overview': showOverview }">
    <button class="toggle" aria-controls="sidebar" :aria-expanded="sidebarOpen" :aria-label="headerCopy.menu"
      @click="emit('toggle')">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    </button>

    <h1 v-if="!aboutActive">
      <a class="brand" :href="aboutHref" :aria-label="headerCopy.home" @click="openAbout">
        <img class="brand-logo" :src="logoUrl" alt="Rys3t_" />
        <span class="brand-sub">Photography</span>
      </a>
    </h1>

    <a class="about-link" :class="{ active: aboutActive }" :href="aboutHref"
      :aria-current="aboutActive ? 'page' : undefined" @click="openAbout">{{ headerCopy.about }}</a>

    <button
      v-if="showOverview"
      class="overview-toggle"
      type="button"
      :aria-label="headerCopy.overview"
      :aria-pressed="overviewActive"
      :title="headerCopy.overview"
      @click="emit('toggle-overview')"
    >
      <span class="overview-label">{{ headerCopy.overview }}</span>
      <svg class="overview-icon" width="16" height="16" viewBox="0 0 16 16"
        fill="currentColor" aria-hidden="true">
        <path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" />
      </svg>
    </button>

    <button class="theme-toggle" type="button" :aria-label="themeLabel" :title="themeLabel"
      @click="toggleTheme">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g v-if="theme === 'dark'">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
        <path v-else d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
      </svg>
    </button>

    <nav class="language-switcher" :aria-label="headerCopy.language">
      <button
        v-for="language in languages"
        :key="language.code"
        class="language-option"
        :class="{ active: locale === language.code }"
        :lang="language.code === 'zh' ? 'zh-Hant' : language.code"
        :aria-pressed="locale === language.code"
        :aria-label="language.label"
        :title="language.label"
        @click="emit('change-locale', language.code)"
      >
        <span class="language-full">{{ language.label }}</span>
        <span class="language-short" aria-hidden="true">{{ language.short }}</span>
      </button>
    </nav>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 20px;
  background: var(--navigation-bg);
  border-bottom: var(--panel-divider);
  transition: background 0.3s ease, backdrop-filter 0.3s ease;
}

/* 捲動時以半透明背景模糊下方內容。 */
.header.glass {
  background: color-mix(in srgb, var(--navigation-bg) 88%, transparent);
  -webkit-backdrop-filter: blur(18px) saturate(1.5);
  backdrop-filter: blur(18px) saturate(1.5);
}

.toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  color: var(--muted);
  transition: color 0.15s ease, background 0.15s ease;
}

.toggle:hover {
  color: var(--text);
  background: rgba(var(--contrast-rgb), 0.05);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.header h1 {
  margin: 0;
  line-height: 0;
}

.theme-toggle {
  display: grid;
  place-items: center;
  flex: 0 0 32px;
  height: 36px;
  color: var(--muted);
}

.theme-toggle:hover {
  color: var(--accent);
}

.brand-logo {
  filter: var(--logo-filter);
  display: block;
  width: 84px;
  height: auto;
}

.brand-sub {
  align-self: flex-end;
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0;
}

.about-link {
  margin-left: auto;
  flex-shrink: 0;
  padding: 6px 0;
  color: var(--muted);
  font-size: 12px;
  text-decoration: none;
}

.about-link:hover,
.about-link:focus-visible,
.about-link.active {
  color: var(--accent);
}

.overview-toggle {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  min-width: 32px;
  min-height: 36px;
  padding-inline: 8px;
  border-radius: 6px;
  color: var(--muted);
  font-size: 12px;
}

.overview-toggle:hover,
.overview-toggle[aria-pressed="true"] {
  color: var(--accent);
}

.overview-toggle[aria-pressed="true"] {
  background: rgba(var(--accent-rgb), 0.14);
}

.overview-icon {
  display: none;
}

.language-switcher {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(var(--contrast-rgb), 0.025);
  flex-shrink: 0;
}

.language-option {
  min-height: 28px;
  padding: 4px 10px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--muted);
  transition: color 0.15s ease, background-color 0.15s ease,
    box-shadow 0.15s ease;
}

.language-option:hover {
  color: var(--text);
}

.language-option.active {
  background: rgba(var(--accent-rgb), 0.14);
  color: var(--accent);
  box-shadow: inset 0 0 0 1px rgba(var(--accent-rgb), 0.3);
}

.language-short {
  display: none;
}

@media (max-width: 560px) {
  .header {
    gap: 10px;
    padding: 0 12px;
  }

  .brand-sub {
    display: none;
  }

  .brand-logo {
    width: 74px;
  }

  .language-option {
    min-width: 30px;
    padding: 4px 8px;
  }

  .language-full {
    display: none;
  }

  .language-short {
    display: inline;
  }
}

@media (max-width: 420px) {
  .header.has-overview {
    gap: 5px;
    padding-inline: 8px;
  }

  .has-overview .brand-logo {
    width: 64px;
  }

  .has-overview .language-option {
    min-width: 24px;
    padding-inline: 5px;
  }
}

@media (max-width: 360px) {
  .overview-label {
    display: none;
  }

  .overview-icon {
    display: block;
  }
}
</style>
