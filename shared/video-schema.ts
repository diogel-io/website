import { z } from 'zod'

// One video on the Diogel YouTube channel (workspace#291), used by the docs video blocks and the
// resources gallery. One file per video in content/videos/. In its own file, not
// content.config.ts, so modules/check-videos.ts can import it outside Nuxt Content.
export const createVideoSchema = () => z.object({
  youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
  // The title as it reads on YouTube.
  title: z.string().nonempty(),
  // One sentence, for the gallery card and the VideoObject JSON-LD.
  description: z.string().nonempty(),
  // Length in seconds.
  duration: z.number().int().positive(),
  // The YouTube publish date, YYYY-MM-DD.
  published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  product: z.enum(['porwr', 'symudol', 'bancwr']),
  // A playlist id, such as porwr-guides.
  playlist: z.string().regex(/^[a-z0-9-]+$/),
  // Order within the playlist, from 1. Not the episode number.
  position: z.number().int().positive(),
  // Base path of the WebP thumbnail; the site adds -640.webp or -1280.webp.
  thumbnail: z.string().regex(/^\/img\/videos\/[a-z0-9-]+$/),
  // The docs page the video belongs on, such as /docs/porwr/keys.
  docs: z.string().regex(/^\/docs\//).optional()
})
