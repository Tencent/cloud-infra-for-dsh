/**
 * Render the plugin-detail intro video (video/intro, a HyperFrames composition) in both languages:
 *   video/intro/out/intro.<lang>.mp4   1920x1080 master, not published
 *   docs/media/intro.<lang>.webp       animated WebP shown at the top of the plugin detail page
 * DSH detail pages accept images only (no <video>), each at most 5 MB.
 * Needs ffmpeg and Python with Pillow (WebP support); HyperFrames is fetched by npx at the pinned version.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const PROJECT = join(ROOT, 'video/intro')
const OUT = join(PROJECT, 'out')
const MEDIA = join(ROOT, 'docs/media')
const HYPERFRAMES = 'hyperframes@0.10.11'
const MAX_BYTES = 5 * 1024 * 1024

mkdirSync(OUT, { recursive: true })
mkdirSync(MEDIA, { recursive: true })

for (const lang of ['zh', 'en']) {
  const mp4 = join(OUT, `intro.${lang}.mp4`)
  const webp = join(MEDIA, `intro.${lang}.webp`)
  execFileSync('npx', ['--yes', HYPERFRAMES, 'render', PROJECT, '--variables', JSON.stringify({ lang }), '--fps', '30', '-q', 'delivery', '-o', mp4], { stdio: 'inherit' })
  execFileSync('python3', [join(PROJECT, 'encode-webp.py'), mp4, webp, '1280', '30', '72'], { stdio: 'inherit' })
  const size = statSync(webp).size
  if (size > MAX_BYTES) throw new Error(`${webp} is ${(size / 1048576).toFixed(1)} MB; DSH refuses detail images over 5 MB`)
  console.log(`${lang}: ${webp} ${(size / 1048576).toFixed(1)} MB`)
}
