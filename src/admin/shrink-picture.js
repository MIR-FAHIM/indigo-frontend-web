// Makes the sizes the website needs from a photo, on the phone itself. That saves mobile data, and
// the new files no longer carry the place where the photo was taken.
const widths = [480, 800, 1200, 1600]
const qualities = [0.82, 0.7, 0.55, 0.4]
const biggestFile = 1.9 * 1024 * 1024 // Laravel takes 2 MB for each file

export class PictureError extends Error {}

function open(file) {
  return new Promise((resolve, reject) => {
    const picture = new Image()
    const url = URL.createObjectURL(file)
    picture.onload = () => {
      URL.revokeObjectURL(url)
      resolve(picture)
    }
    picture.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new PictureError('This file cannot be read as a photo. Save it as a JPG and try again.'))
    }
    picture.src = url
  })
}

// `part` is the piece of the source to use: [left, top, width, height].
function draw(source, width, height, part = []) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const pen = canvas.getContext('2d')
  pen.fillStyle = '#fff' // under pictures that are partly see-through
  pen.fillRect(0, 0, width, height)
  pen.imageSmoothingQuality = 'high'
  pen.drawImage(source, ...part, 0, 0, width, height)
  return canvas
}

const encode = (canvas, type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality))

async function toFile(canvas) {
  for (const quality of qualities) {
    let blob = await encode(canvas, 'image/webp', quality)
    // Safari has no webp and gives a png instead.
    if (blob?.type !== 'image/webp') blob = await encode(canvas, 'image/jpeg', quality)
    if (blob && blob.size < biggestFile) return blob
  }
  throw new PictureError('This photo could not be made small enough. Try another one.')
}

// The form that sends one photo: `fields`, its files from small to large, and the cut for sharing.
export async function pictureForm(file, fields) {
  const picture = await open(file)
  const form = new FormData()
  for (const [name, value] of Object.entries(fields)) form.append(name, value)
  for (const blob of await shrinkPicture(picture)) {
    form.append('files[]', blob, `picture.${blob.type === 'image/webp' ? 'webp' : 'jpg'}`)
  }
  form.append('share', await cutForSharing(picture), 'share.jpg')
  return form
}

// What Facebook and WhatsApp show: 1200 by 630, with the top of a tall building in it. They leave out
// large files. scripts/optimize-images.mjs cuts the website's own pictures the same way.
async function cutForSharing(picture) {
  const { naturalWidth: width, naturalHeight: height } = picture
  const cutWidth = Math.min(width, (height * 1200) / 630)
  const cutHeight = (cutWidth * 630) / 1200
  const canvas = draw(picture, 1200, 630, [(width - cutWidth) / 2, (height - cutHeight) / 4, cutWidth, cutHeight])
  let blob = null
  for (const quality of qualities) {
    blob = await encode(canvas, 'image/jpeg', quality)
    if (blob?.size < 300 * 1024) break
  }
  if (!blob) throw new PictureError('This photo cannot be used. Try another one.')
  return blob
}

async function shrinkPicture(picture) {
  const { naturalWidth: width, naturalHeight: height } = picture
  if (Math.max(width, height) < 600) throw new PictureError('This picture is too small to look good on the website.')
  if (width / height > 2.9 || height / width > 2.9) throw new PictureError('This picture is too long and narrow.')

  const largest = Math.min(width, width > height ? 1600 : 1200)
  const sizes = [...widths.filter((size) => size < largest * 0.9), largest]
  const files = []
  let source = picture
  for (const size of sizes.toReversed()) {
    // Each size is made from the one before, which is sharper than one big step and much faster.
    source = draw(source, size, Math.round((size * height) / width))
    files.unshift(await toFile(source))
  }
  return files
}
