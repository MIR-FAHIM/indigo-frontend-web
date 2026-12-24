import { image } from '../site-pictures/image.js'

// Buildings cut free from their sky, by the picture that their floors are drawn on.
const cutouts = {
  '/images/sofiyaa/05-1066.webp': image('sofiyaa/05-cutout', 'Indigo Sofiyaa, with brick columns and plants on every floor'),
}

export const cutoutOf = (project) => cutouts[project.floor_picture?.src]

// A cut-out has more garden than that picture. This places it, in percent of the picture.
export const garden = { left: -24, width: 140 }
