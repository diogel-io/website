// Shared helpers for the videos collection (workspace#291), used by the docs video blocks and the
// resources gallery. Nuxt auto-imports everything in app/utils/.

/** A length in seconds as m:ss, for example 172 gives 2:52. */
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

/** A length in seconds as an ISO 8601 duration for JSON-LD, for example 172 gives PT2M52S. */
export function isoDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return `PT${minutes}M${rest}S`
}

/** The srcset for a video thumbnail's base path, at its 2 exported widths. */
export function thumbnailSrcset(base: string): string {
  return `${base}-640.webp 640w, ${base}-1280.webp 1280w`
}

/** The YouTube watch page for a video id. */
export function watchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`
}

/** The privacy-enhanced embed URL for a video id. */
export function embedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`
}
