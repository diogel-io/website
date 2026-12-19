<script setup lang="ts">
definePageMeta({
  layout: 'docs'
})

const route = useRoute()

const { data: page } = await useAsyncData(route.path, () => queryCollection('docs').path(route.path).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => {
  return queryCollectionItemSurroundings('docs', route.path, {
    fields: ['description']
  })
})

// Video guides for this page (workspace#292): every video whose docs field is this path.
const { data: videos } = await useAsyncData(`${route.path}-videos`, () => {
  return queryCollection('videos').where('docs', '=', route.path).order('position', 'ASC').all()
})

// Docs pages share titles across products ("Installation"), so product pages name the product.
const DOCS_SECTIONS: Record<string, string> = { porwr: 'Porwr', symudol: 'Symudol', bancwr: 'Bancwr' }
const section = DOCS_SECTIONS[route.path.split('/')[2] || '']

const pageTitle = page.value.seo?.title || page.value.title
const title = section && !pageTitle.includes(section) ? `${pageTitle} - ${section}` : pageTitle
const description = page.value.seo?.description || page.value.description

usePageSeo({ title, description, path: route.path, type: 'article' })

// Breadcrumbs (#165): Docs › product › page. "Docs" is /docs/getting-started, where /docs redirects,
// so a Getting Started page sits directly under it and the Getting Started page itself has no trail.
const [, sectionSlug = '', ...pageSlugs] = route.path.split('/').filter(Boolean)
const DOCS_HOME = '/docs/getting-started'
const crumbs = [{ name: 'Docs', path: DOCS_HOME }]
if (section) crumbs.push({ name: section, path: `/docs/${sectionSlug}` })
if (pageSlugs.length) crumbs.push({ name: pageTitle, path: route.path })
if (crumbs.length > 1) useBreadcrumbJsonLd(crumbs)
</script>

<template>
  <UPage v-if="page">
    <UPageHeader
      :title="page.title"
      :description="page.description"
    />

    <UPageBody>
      <!-- The first video full width, and any others 2 to a row, so the text isn't pushed far down. -->
      <section
        v-if="videos?.length"
        :aria-label="videos.length > 1 ? 'Video guides' : 'Video guide'"
      >
        <h2
          v-if="videos.length > 1"
          class="mb-4 text-lg font-semibold text-highlighted"
        >
          Video guides
        </h2>
        <div class="grid gap-6 sm:grid-cols-2">
          <VideoGuide
            v-for="(video, index) in videos"
            :key="video.youtubeId"
            :video="video"
            :compact="index > 0"
            :class="{ 'sm:col-span-2': index === 0 }"
          />
        </div>
      </section>

      <ContentRenderer
        v-if="page.body"
        :value="page"
      />

      <USeparator v-if="surround?.length" />

      <UContentSurround :surround="surround" />
    </UPageBody>

    <template
      v-if="page?.body?.toc?.links?.length"
      #right
    >
      <UContentToc :links="page.body.toc.links" />
    </template>
  </UPage>
</template>
