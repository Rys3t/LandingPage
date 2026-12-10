<script setup>
import { computed, ref } from "vue";
import { cldSrcset, cldUrl } from "../../lib/cld";

const props = defineProps({
  photo: { type: Object, default: null },
  href: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const image = ref(null);
const loadedKey = ref("");
const photoKey = computed(() => props.photo ? JSON.stringify([props.photo.publicId, props.photo.version]) : "");
const hasCover = computed(() => !!photoKey.value && loadedKey.value === photoKey.value);
const coverWidths = [480, 800, 1200, 1600];

async function revealCover(event) {
  const element = event.currentTarget;
  try { await element.decode(); } catch { /* A subsequent srcset candidate can supersede decode(). */ }
  if (image.value === element && element.complete && element.naturalWidth) loadedKey.value = photoKey.value;
}
</script>

<template>
  <a class="gallery-cover" :href="href">
    <div class="cover-art" aria-hidden="true"></div>
    <img
      v-if="photo"
      :key="photoKey"
      ref="image"
      class="cover-image"
      :class="{ 'is-loaded': hasCover }"
      :src="cldUrl(photo, 1200)"
      :srcset="cldSrcset(photo, coverWidths)"
      sizes="(min-width: 861px) 85vw, 100vw"
      :width="photo.width"
      :height="photo.height"
      alt=""
      decoding="async"
      fetchpriority="high"
      @load="revealCover"
      @error="loadedKey = ''"
    />
    <span v-if="hasCover && (photo.series || photo.title)" class="cover-credit">
      {{ photo.title || photo.series }}
    </span>
    <span class="cover-caption">
      <span class="cover-heading">{{ title }}</span>
      <span class="cover-description">{{ description }}</span>
    </span>
    <span class="cover-enter" aria-hidden="true">→</span>
  </a>
</template>

<style scoped>
.gallery-cover {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-content: end;
  align-items: end;
  gap: 12px;
  min-height: clamp(285px, 48cqw, 585px);
  padding: clamp(18px, 3.8cqw, 58px);
  overflow: hidden;
  border-radius: 4px;
  background: #231e1c;
  color: white;
  text-decoration: none;
}

.gallery-cover::after {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(0,0,0,.15), transparent 28%, rgba(0,0,0,.04) 39%, rgba(0,0,0,.82) 100%);
}

.cover-art,
.cover-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.cover-art {
  z-index: -3;
  overflow: hidden;
  background:
    repeating-radial-gradient(circle at 78% 38%, transparent 0 42px, #ffffff13 43px 44px),
    radial-gradient(ellipse at 79% 26%, #704339 0%, #382a29 38%, #1f2020 85%);
}

.cover-art::before {
  content: "";
  position: absolute;
  inset: -28% -12% -18% 22%;
  background: #ef9b77;
  opacity: .36;
  mask: url("../../assets/aperture.svg") center / contain no-repeat;
  transform: rotate(-16deg);
}

.cover-image {
  z-index: -2;
  object-fit: cover;
  object-position: center 42%;
  opacity: 0;
}

.cover-image.is-loaded { opacity: 1; }

.cover-credit {
  position: absolute;
  top: clamp(18px, 3cqw, 40px);
  inset-inline-end: clamp(18px, 3.8cqw, 58px);
  max-width: 70%;
  padding: 4px 9px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: white;
  background: rgb(10 10 10 / .68);
  border-inline-start: 2px solid #fff;
  font: 500 clamp(10px, 1.2cqw, 13px)/1.4 var(--font-mono);
}

.cover-caption {
  display: grid;
  gap: clamp(6px, 1.4cqw, 18px);
}

.cover-heading {
  font: italic 400 clamp(35px, 8.5cqw, 126px)/.97 Georgia, "Times New Roman", serif;
  letter-spacing: -.06em;
}

.cover-description {
  font: 500 clamp(12px, 1.5cqw, 18px)/1.5 var(--font-body);
}

.cover-enter {
  display: grid;
  place-items: center;
  width: clamp(36px, 5.8cqw, 74px);
  aspect-ratio: 1;
  border: 1px solid rgb(255 255 255 / .65);
  border-radius: 50%;
  color: white;
  background: rgb(0 0 0 / .25);
  font: 400 clamp(24px, 3.6cqw, 46px)/1 system-ui, sans-serif;
}

.gallery-cover:is(:hover, :focus-visible) .cover-enter {
  background: #fff;
  color: #24221e;
}

@media (prefers-reduced-motion: no-preference) {
  .cover-image {
    transition: opacity 550ms ease-out, transform 850ms var(--ease-out, ease-out);
  }
  .cover-enter { transition: color 200ms ease, background 200ms ease, transform 350ms var(--ease-out, ease-out); }
  .gallery-cover:is(:hover, :focus-visible) .cover-enter { transform: translateX(3px); }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .gallery-cover:hover .cover-image { transform: scale(1.025); }
}
</style>
