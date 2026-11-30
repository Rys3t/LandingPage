<template>
  <header class="profile">
    <img id="logo" class="avatar" :src="avatarUrl" alt="" width="96" height="96" />
    <h1 id="profile-title" class="profile-title">Rys3t_</h1>
    <div :key="locale" class="bio" :style="bioStyle">
      <p class="bio-intro">
        <span>{{ messages.greeting }}</span><template v-if="phrases.length">
          <span v-if="messages.beforePhrase">{{ messages.beforePhrase }}</span><span class="bio-rotation">
            <Transition :name="`bio-${bioAnimation.effect}`" :css="bioAnimation.effect !== 'none'">
              <span :key="currentIndex">{{ phrases[currentIndex] }}{{ messages.afterPhrase }}</span>
            </Transition>
          </span>
        </template>
      </p>
      <p class="bio-invitation">{{ messages.invitation }}</p>
    </div>
  </header>
</template>
<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import avatarUrl from "../../assets/social/logo.png";
import { bioAnimation, bioMessages, bioPhrases, bioTypography } from "../../data/bio";

const props = defineProps({
  locale: { type: String, default: "zh" },
});
const phrases = computed(() => bioPhrases[props.locale] ?? bioPhrases.zh);
const messages = computed(() => bioMessages[props.locale] ?? bioMessages.zh);
const bioStyle = {
  ...bioTypography,
  "--bio-enter-duration": `${bioAnimation.enterMs}ms`,
  "--bio-leave-duration": `${bioAnimation.leaveMs}ms`,
  "--bio-distance": bioAnimation.distance,
};
const currentIndex = ref(0);
let motionPreference;
let intervalId;

function updateRotation() {
  clearInterval(intervalId);
  if (!motionPreference || motionPreference.matches || phrases.value.length < 2 || bioAnimation.intervalMs <= 0) return;
  intervalId = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % phrases.value.length;
  }, bioAnimation.intervalMs);
}

watch(phrases, () => {
  currentIndex.value = 0;
  updateRotation();
});

onMounted(() => {
  motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  motionPreference.addEventListener("change", updateRotation);
  updateRotation();
});
onUnmounted(() => {
  motionPreference?.removeEventListener("change", updateRotation);
  clearInterval(intervalId);
});
</script>
<style scoped>
.profile {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: clamp(18px, 3vw, 32px);
  border-bottom: 1px solid var(--line);
}

.avatar {
  display: block;
  flex: none;
  width: clamp(64px, 11vw, 104px);
  height: auto;
  aspect-ratio: 1;
  border: 1px solid var(--line);
  border-radius: 28%;
  object-fit: cover;
}

.profile-title {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.bio {
  min-width: 0;
}

.bio-intro,
.bio-invitation {
  margin: 0;
  overflow-wrap: anywhere;
}

.bio-invitation {
  margin-block-start: 0.25em;
}

.bio-rotation {
  display: inline-grid;
  max-width: 100%;
}

.bio-rotation > span {
  grid-area: 1 / 1;
  white-space: pre-line;
  overflow-wrap: anywhere;
}

@media (prefers-reduced-motion: no-preference) {
  .bio-fade-enter-active,
  .bio-slide-enter-active {
    transition: opacity var(--bio-enter-duration) ease-out, transform var(--bio-enter-duration) ease-out;
  }

  .bio-fade-leave-active,
  .bio-slide-leave-active {
    transition: opacity var(--bio-leave-duration) ease-in, transform var(--bio-leave-duration) ease-in;
  }

  .bio-fade-enter-from,
  .bio-fade-leave-to,
  .bio-slide-enter-from,
  .bio-slide-leave-to {
    opacity: 0;
  }

  .bio-slide-enter-from {
    transform: translateY(var(--bio-distance));
  }

  .bio-slide-leave-to {
    transform: translateY(calc(-1 * var(--bio-distance)));
  }
}
</style>
