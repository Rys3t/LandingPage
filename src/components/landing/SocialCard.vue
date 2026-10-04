<template>
  <a :href="website" :target="external ? '_blank' : undefined" rel="noopener noreferrer" class="social-card"
    :aria-label="external ? title + ' (opens in a new tab)' : title">
    <div class="card-content">
      <img :src="imageUrl" :class="{ 'glass-icon': glassBackground, 'white-background': whiteBackground }" alt="" />
      <p>{{ title }}</p>
    </div>
  </a>
</template>
<script setup>
defineProps({
  external: { type: Boolean, default: true },
  glassBackground: { type: Boolean, default: false },
  whiteBackground: { type: Boolean, default: false },
  title: { type: String, required: true },
  imageUrl: { type: String, required: true },
  website: { type: String, required: true },
});
</script>
<style scoped>
.social-card {
  position: relative;
  display: block;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--bg);
  color: var(--text);
  text-decoration: none;
  transition:
    background-color 160ms,
    color 160ms,
    border-color 160ms;
}

.card-content {
  position: relative;
  display: flex;
  align-items: center;
}

img {
  display: block;
  max-height: 48px;
  max-width: 48px;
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

.glass-icon {
  border: 1px solid rgba(var(--contrast-rgb), 0.16);
  background:
    radial-gradient(circle at 28% 18%, rgba(var(--contrast-rgb), 0.18), transparent 48%),
    rgba(var(--contrast-rgb), 0.06);
  box-shadow:
    inset 0 1px 0 rgba(var(--contrast-rgb), 0.12),
    0 7px 12px rgba(0, 0, 0, 0.16);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  backdrop-filter: blur(12px) saturate(140%);
}

.white-background {
  background: #ffffff;
}

p {
  margin: 8px 0 8px 12px;
  font-size: 18px;
  line-height: 28px;
  font-weight: 700;
  letter-spacing: -0.4px;
}

.social-card:hover,
.social-card:focus-visible {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--bg);
}

.social-card:hover img,
.social-card:focus-visible img {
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
  img {
    transition: none;
  }
}
</style>
