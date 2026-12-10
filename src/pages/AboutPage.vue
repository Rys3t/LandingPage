<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import LoadingIndicator from "../components/LoadingIndicator.vue";
import LandingProfile from "../components/landing/LandingProfile.vue";
import SocialCard from "../components/landing/SocialCard.vue";
import { socialCards } from "../data/socials";

const props = defineProps({
  galleryHref: { type: String, default: "/gallery/" },
  locale: { type: String, default: "zh" },
});
const [photographyCard, ...externalCards] = socialCards;
const labels = {
  zh: { gallery: "人像、活動與街拍作品", socials: "社群連結" },
  en: { gallery: "Portraits, events and street photography", socials: "Social links" },
  ja: { gallery: "ポートレート、イベント、ストリート写真", socials: "SNSリンク" },
};
const copy = computed(() => labels[props.locale] ?? labels.zh);
const emit = defineEmits(["show-gallery"]);
const content = ref(null);
const resourcesLoading = ref(true);
let cardObserver;

function revealCards(container) {
  if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  cardObserver = new IntersectionObserver((entries, observer) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    visible.forEach(({ target }, index) => {
      target.style.setProperty("--reveal-delay", `${index * 45}ms`);
      target.dataset.reveal = "shown";
      observer.unobserve(target);
    });
  });
  for (const card of container.querySelectorAll(".social-card")) {
    card.dataset.reveal = "pending";
    cardObserver.observe(card);
  }
}

onMounted(async () => {
  // decode() also settles for cached images and rejects on failures, so a broken
  // icon cannot leave the page covered by a permanent loader.
  const images = content.value.querySelectorAll('img:not([loading="lazy"])');
  await Promise.allSettled(Array.from(images, (img) => img.decode()));
  if (!content.value) return;
  revealCards(content.value);
  resourcesLoading.value = false;
});
onUnmounted(() => cardObserver?.disconnect());

function openGallery(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  emit("show-gallery");
}
</script>

<template>
  <section class="landing-page" aria-labelledby="profile-title" :aria-busy="resourcesLoading">
    <LoadingIndicator v-if="resourcesLoading" class="resources-loading" :locale="locale" />
    <div ref="content" class="page-content" :class="{ 'is-loading': resourcesLoading }" :inert="resourcesLoading">
      <LandingProfile :locale="locale" />
      <SocialCard
        v-bind="photographyCard"
        :website="galleryHref"
        :description="copy.gallery"
        @click="openGallery"
      />
      <nav class="social-links" aria-labelledby="social-links-title">
        <h2 id="social-links-title">{{ copy.socials }}</h2>
        <div class="social-grid">
          <SocialCard v-for="card in externalCards" :key="card.title" v-bind="card" />
        </div>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.landing-page {
  position: relative;
  min-height: calc(100vh - var(--header-h));
}

.landing-page ::selection {
  background: var(--accent);
  color: var(--bg);
}

.resources-loading {
  position: absolute;
  inset: 0;
  min-height: 50vh;
}

.page-content.is-loading { opacity: 0; }

.page-content {
  position: relative;
  margin: 0 auto;
  display: grid;
  align-content: start;
  gap: clamp(24px, 4vw, 42px);
  min-height: calc(100vh - var(--header-h));
  width: 100%;
  max-width: 1088px;
  padding: clamp(16px, 3vw, 32px) clamp(18px, 4vw, 48px) 24px;
}

.social-links h2 {
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 0.875rem;
  font-weight: 600;
}

.social-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
}

@media (min-width: 1024px) {
  .social-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
