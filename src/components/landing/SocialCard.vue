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
@property --photography-border-angle {
  syntax: "<angle>";
  inherits: true;
  initial-value: 0turn;
}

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
  --photography-rim-highlight: #63d9ff;
  --photography-rim-color: #557ce9;
  --photography-rim-shadow: #8354e8;
  --photography-gradient: conic-gradient(
    from var(--photography-border-angle, 0turn),
    var(--photography-rim-highlight),
    var(--photography-rim-color) 32%,
    var(--photography-rim-shadow) 65%,
    var(--photography-rim-highlight)
  );
  position: relative;
  isolation: isolate;
  border-color: var(--photography-rim-color);
  animation: photography-border-spin 3s linear infinite;
}

:root[data-theme="light"] .social-card.is-featured {
  --photography-rim-highlight: color-mix(in srgb, var(--accent) 55%, var(--bg));
  --photography-rim-color: var(--accent);
  --photography-rim-shadow: color-mix(in srgb, var(--accent) 80%, var(--bg));
}

.social-card.is-featured::before,
.social-card.is-featured::after {
  content: "";
  position: absolute;
  inset: -1px;
  z-index: -1;
  border-radius: inherit;
  pointer-events: none;
  transition: opacity 220ms ease;
}

.social-card.is-featured::before {
  background: var(--photography-gradient);
  filter: blur(10px);
  opacity: 0.48;
}

.social-card.is-featured::after {
  border: 2px solid transparent;
  background:
    linear-gradient(var(--panel), var(--panel)) padding-box,
    var(--photography-gradient) border-box;
}

.social-card.is-featured:is(:hover, :focus-visible) {
  animation-play-state: paused;
}

.social-card.is-featured:is(:hover, :focus-visible)::before,
.social-card.is-featured:is(:hover, :focus-visible)::after {
  opacity: 0;
}

@keyframes photography-border-spin {
  to { --photography-border-angle: 1turn; }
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

@media screen and (prefers-reduced-motion: no-preference) {
  .social-card[data-reveal="pending"]:not(:focus-visible) {
    opacity: 0;
    translate: 0 12px;
  }

  .social-card[data-reveal="shown"]:not(:focus-visible) {
    transition:
      background-color 160ms,
      border-color 160ms,
      opacity 400ms ease-out var(--reveal-delay),
      translate 440ms cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay);
  }
}

@media (prefers-reduced-motion: reduce) {
  .social-card.is-featured {
    animation: none;
  }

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
