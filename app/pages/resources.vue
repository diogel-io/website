<script setup lang="ts">
// The video guides gallery (workspace#293): one section per playlist, with a card per video that
// links out to YouTube. Nothing on the page loads from YouTube or Google.
const { data: page } = await useAsyncData('resources', () => queryCollection('resources').first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: videos } = await useAsyncData('resources-videos', () => {
  return queryCollection('videos').order('position', 'ASC').all()
})

const playlists = computed(() => (page.value?.playlists || []).map(playlist => ({
  ...playlist,
  videos: (videos.value || []).filter(video => video.playlist === playlist.id)
})).filter(playlist => playlist.videos.length))

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

usePageSeo({ title, description, path: '/resources' })
useBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: page.value.title, path: '/resources' }])
useVideoListJsonLd(playlists.value.flatMap(playlist => playlist.videos))
</script>

<template>
  <div v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :links="[page.channel]"
    />

    <UPageSection
      v-for="playlist in playlists"
      :id="playlist.id"
      :key="playlist.id"
      :title="playlist.title"
      :description="playlist.description"
      :links="playlist.url ? [{ label: 'Watch the playlist on YouTube', to: playlist.url, target: '_blank', icon: 'i-simple-icons-youtube', color: 'neutral', variant: 'subtle' }] : undefined"
      :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0' }"
    >
      <UPageGrid>
        <VideoCard
          v-for="video in playlist.videos"
          :key="video.youtubeId"
          :video="video"
        />
      </UPageGrid>
    </UPageSection>
  </div>
</template>
