<script setup lang="ts">
import type { VideosCollectionItem } from '@nuxt/content'

// A video on the resources page (workspace#293). The thumbnail is served from diogel.io, and the
// whole card links out to YouTube, so the page makes no request to YouTube or Google.
const props = defineProps<{
  video: VideosCollectionItem
}>()

const PRODUCTS: Record<VideosCollectionItem['product'], string> = {
  porwr: 'Porwr',
  symudol: 'Symudol',
  bancwr: 'Bancwr'
}
</script>

<template>
  <UPageCard
    :title="props.video.title"
    :to="watchUrl(props.video.youtubeId)"
    target="_blank"
    rel="noopener"
    :aria-label="`${props.video.title}, on YouTube (opens in a new tab)`"
    :ui="{ container: 'p-0 sm:p-0 gap-y-0', wrapper: 'items-stretch', header: 'mb-0', body: 'p-4 sm:p-5', title: 'text-base' }"
    class="overflow-hidden"
  >
    <template #header>
      <img
        :src="`${props.video.thumbnail}-640.webp`"
        :srcset="thumbnailSrcset(props.video.thumbnail)"
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        width="1280"
        height="720"
        alt=""
        loading="lazy"
        decoding="async"
        class="aspect-video w-full object-cover"
      >
    </template>

    <template #description>
      <span class="flex items-center gap-1">
        {{ PRODUCTS[props.video.product] }} · {{ formatDuration(props.video.duration) }}
        <UIcon
          name="i-lucide-arrow-up-right"
          class="ms-auto size-4 shrink-0"
        />
      </span>
    </template>
  </UPageCard>
</template>
