import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineNuxtModule } from 'nuxt/kit'
import { parse } from 'yaml'
import { createVideoSchema } from '../shared/video-schema'

// Nuxt Content warns about a content file that doesn't fit its collection's schema and leaves it
// out, but the build still passes. This check fails `pnpm dev` and `pnpm build` instead when a
// video entry is malformed, or its thumbnails are missing from public/ (workspace#291).
export default defineNuxtModule({
  meta: { name: 'check-videos' },
  setup(_options, nuxt) {
    const root = nuxt.options.rootDir
    const dir = join(root, 'content/videos')
    const schema = createVideoSchema().strict()
    const errors: string[] = []
    const positions = new Map<string, string>()

    const files = existsSync(dir) ? readdirSync(dir).filter(name => name.endsWith('.yml')) : []
    for (const name of files) {
      const result = schema.safeParse(parse(readFileSync(join(dir, name), 'utf8')))
      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push(`${name}: ${issue.path.join('.') || 'entry'}: ${issue.message}`)
        }
        continue
      }

      const video = result.data
      for (const width of [640, 1280]) {
        const image = `${video.thumbnail}-${width}.webp`
        if (!existsSync(join(root, 'public', image))) {
          errors.push(`${name}: thumbnail ${image} is missing from public/`)
        }
      }

      const key = `${video.playlist} position ${video.position}`
      const other = positions.get(key)
      if (other) {
        errors.push(`${name}: ${key} is already used by ${other}`)
      }
      positions.set(key, name)
    }

    if (errors.length) {
      throw new Error(`Invalid video entries in content/videos/:\n  ${errors.join('\n  ')}`)
    }
  }
})
