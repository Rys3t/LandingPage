<script setup>
import { computed } from "vue";

const props = defineProps({
  locale: { type: String, default: "zh" },
  label: { type: String, default: "" },
  compact: { type: Boolean, default: false },
});
const text = computed(() => props.label || ({
  zh: "載入中…", en: "Loading…", ja: "読み込み中…",
}[props.locale] ?? "Loading…"));
</script>

<template>
  <span class="loading-indicator" :class="{ 'is-compact': compact }" role="status" aria-live="polite">
    <span class="loading-ring" aria-hidden="true" />
    <span class="loading-label">{{ text }}</span>
  </span>
</template>

<style scoped>
.loading-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 20px;
  color: var(--muted);
  line-height: 1.6;
  text-align: center;
}
.loading-ring {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border: 2px solid rgba(var(--accent-rgb), 0.2);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: loading-spin 0.8s linear infinite;
}
.loading-label { font-size: 12px; letter-spacing: 0.06em; }
.is-compact { flex-direction: row; gap: 8px; padding: 12px; }
.is-compact .loading-ring { width: 20px; height: 20px; }
@keyframes loading-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .loading-ring { animation: none; }
}
</style>
