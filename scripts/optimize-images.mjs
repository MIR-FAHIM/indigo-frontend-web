// Turns the original pictures in media/ into small WebP files in public/images/
// and records their sizes in src/site-pictures/images.json. Run: npm run images
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const folders = { delera: [480, 800, 1200], hanora: [480, 800, 1200], sofiyaa: [480, 800, 1200], team: [320, 640] }

// This picture is a phone screenshot; cut off the strip holding an app button.
const crops = { 'sofiyaa/08': { left: 0, top: 0, width: 1060, height: 1290 } }

// A "-cutout" is a building without its sky, made by hand from the picture of the same name.
// Home opens with it, under the sky of the moment, so its files are made extra small.
const isCutout = (key) => key.endsWith('-cutout')
const cutoutSizes = [480, 640, 800, 1200]

// Extra pictures cut from an original. This one is the dusk view of Sofiyaa, cut so that it
// lies exactly over the daylight view (05). The Media page fades between the two.
const cuts = {
  'sofiyaa/05-evening': { file: 'sofiyaa/01.jpg', area: { left: 142, top: 99, width: 734, height: 1102 } },
}

const manifest = {}

// The cut for Facebook and WhatsApp, with the top of a tall building in it. src/admin/shrink-picture.js
// cuts uploaded photos the same way.
async function cutForSharing(source, key, { width, height }) {
  const cut = width / height > 1200 / 630 ? { width: Math.round((height * 1200) / 630), height } : { width, height: Math.round((width * 630) / 1200) }
  await source
    .clone()
    .extract({ left: Math.round((width - cut.width) / 2), top: Math.round((height - cut.height) / 4), ...cut })
    .resize(1200, 630)
    .jpeg({ quality: 76, mozjpeg: true })
    .toFile(path.join(root, 'public/images', `${key}-share.jpg`))
}

async function optimize(key, file, widths, area) {
  let source = sharp(path.join(root, 'media', file))
  if (area) source = sharp(await source.extract(area).toBuffer())

  const { width, height } = await source.metadata()
  const sizes = [...new Set((isCutout(key) ? cutoutSizes : widths).map((w) => Math.min(w, width)))]
  const quality = isCutout(key) ? { quality: 68, alphaQuality: 70, effort: 6 } : { quality: 78 }
  await Promise.all(
    sizes.map((w) =>
      source.clone().resize(w).webp(quality).toFile(path.join(root, 'public/images', `${key}-${w}.webp`)),
    ),
  )
  if (!isCutout(key)) await cutForSharing(source, key, { width, height })
  manifest[key] = { width, height, sizes }
}

for (const [folder, widths] of Object.entries(folders)) {
  await mkdir(path.join(root, 'public/images', folder), { recursive: true })
  const files = await readdir(path.join(root, 'media', folder))
  await Promise.all(
    files.map((file) => {
      const key = `${folder}/${path.parse(file).name}`
      return optimize(key, `${folder}/${file}`, widths, crops[key])
    }),
  )
}
for (const [key, { file, area }] of Object.entries(cuts)) {
  await optimize(key, file, folders[key.split('/')[0]], area)
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
await writeFile(path.join(root, 'src/site-pictures/images.json'), `${JSON.stringify(sorted, null, 2)}\n`)
console.log(`Optimized ${Object.keys(sorted).length} pictures`)
