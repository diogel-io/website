<script setup lang="ts">
import type { VideosCollectionItem } from '@nuxt/content'

// A video guide on a docs page (workspace#292). Until it is played it is a thumbnail served from
// diogel.io, so the page makes no request to YouTube or Google. Pressing play swaps in the
// privacy-enhanced youtube-nocookie.com player.
const props = defineProps<{
  video: VideosCollectionItem
  // Half the docs column wide, for the second and later videos on a page.
  compact?: boolean
}>()

const playing = ref(false)
const player = ref<HTMLIFrameElement>()

async function play() {
  playing.value = true
  await nextTick()
  player.value?.focus()
}
</script>

<template>
  <figure class="not-prose">
    <iframe
      v-if="playing"
      ref="player"
      :src="`${embedUrl(props.video.youtubeId)}?autoplay=1&rel=0`"
      :title="props.video.title"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"
      class="aspect-video w-full rounded-lg ring-1 ring-default"
    />
    <button
      v-else
      type="button"
      :aria-label="`Play video: ${props.video.title}. Loads from YouTube.`"
      class="group relative block w-full cursor-pointer overflow-hidden rounded-lg ring-1 ring-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      @click="play"
    >
      <img
        :src="`${props.video.thumbnail}-1280.webp`"
        :srcset="thumbnailSrcset(props.video.thumbnail)"
        :sizes="props.compact ? '(min-width: 640px) 360px, 100vw' : '(min-width: 1024px) 720px, 100vw'"
        width="1280"
        height="720"
        alt=""
        loading="lazy"
        decoding="async"
        class="aspect-video w-full object-cover"
      >
      <!-- Bottom right, like SectionVideo, so it never covers the thumbnail's headline. -->
      <span
        class="absolute bottom-3 right-3 flex items-center justify-center rounded-full bg-primary text-white shadow-lg transition group-hover:scale-110"
        :class="props.compact ? 'size-10' : 'size-12 sm:bottom-4 sm:right-4 sm:size-14'"
      >
        <UIcon
          name="i-lucide-play"
          class="ms-0.5"
          :class="props.compact ? 'size-5' : 'size-6 sm:size-7'"
        />
      </span>
    </button>
    <figcaption class="mt-2 text-sm text-muted">
      <span class="font-medium text-highlighted">{{ props.video.title }}</span>
      <span> · {{ formatDuration(props.video.duration) }}</span>
      <span class="block">
        Plays from YouTube when you press play (<NuxtLink
          to="/privacy#embedded-videos"
          class="underline"
        >privacy</NuxtLink>), or
        <a
          :href="watchUrl(props.video.youtubeId)"
          target="_blank"
          rel="noopener"
          class="underline"
        >watch on YouTube</a>.
      </span>
    </figcaption>
  </figure>
</template>
