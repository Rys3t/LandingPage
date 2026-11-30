<template>
  <a :href="website" :target="external ? '_blank' : undefined" rel="noopener noreferrer" class="social-card"
    :class="{ 'is-featured': featured }" :aria-label="external ? linkLabel : undefined">
    <img class="social-icon" :src="imageUrl" :class="{ 'white-background': whiteBackground }" alt="" />
    <span class="social-label">
      <span class="social-title">{{ title }}</span>
      <span v-if="subtitle" class="social-subtitle">{{ subtitle }}</span>
    </span>
  </a>
</template>
<script setup>
import { computed } from "vue";

const props = defineProps({
  external: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  whiteBackground: { type: Boolean, default: false },
  title: { type: String, required: true },
  account: { type: String, default: "" },
  imageUrl: { type: String, required: true },
  website: { type: String, required: true },
  description: { type: String, default: "" },
});
const subtitle = computed(() => props.description || props.account);
const linkLabel = computed(() => [props.title, subtitle.value].filter(Boolean).join(", ") + " (opens in a new tab)");
</script>
<style scoped>
.social-card {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  min-height: 60px;
  padding: 10px 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--panel);
  color: var(--text);
  text-decoration: none;
  transition:
    background-color 160ms,
    border-color 160ms;
}

.social-card.is-featured {
  border-color: transparent;
  background:
    linear-gradient(var(--panel), var(--panel)) padding-box,
    linear-gradient(110deg, var(--accent), rgba(var(--accent-rgb), 0.4) 72%, rgba(var(--accent-rgb), 0.68)) border-box;
  box-shadow: 0 0 0 1px rgba(var(--accent-rgb), 0.14);
}

.social-icon {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  object-fit: contain;
  opacity: 0.86;
  filter:
    saturate(1.18)
    contrast(0.9)
    brightness(1.06)
    drop-shadow(0 7px 12px rgba(0, 0, 0, 0.2));
  transition:
    opacity 180ms ease,
    filter 180ms ease,
    transform 180ms ease;
}

.white-background {
  background: #ffffff;
}

.social-label {
  display: grid;
  gap: 2px;
  min-width: 0;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.social-title {
  font-size: 1rem;
  font-weight: 600;
}

.social-subtitle {
  color: var(--muted);
  font-size: 0.8125rem;
}

.social-card:hover,
.social-card:focus-visible {
  background: color-mix(in srgb, var(--panel) 93%, var(--accent));
  border-color: var(--accent);
}

.social-card:hover .social-icon,
.social-card:focus-visible .social-icon {
  opacity: 0.94;
  filter:
    saturate(1.28)
    contrast(0.94)
    brightness(1.1)
    drop-shadow(0 9px 16px rgba(0, 0, 0, 0.24));
  transform: translateY(-1px) scale(1.03);
}

@media (prefers-reduced-motion: reduce) {
  .social-card,
  .social-icon {
    transition: none;
  }

  .social-card:hover .social-icon,
  .social-card:focus-visible .social-icon {
    transform: none;
  }
}
</style>
