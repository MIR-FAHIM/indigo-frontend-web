// Stand-in for GET /media. The 3D pictures of a building come with its project, so this list
// holds everything else. `kind` is one of:
//   evening     `image` in daylight and `evening_image` from exactly the same spot
//   site_photo  `image`, taken on `taken_on`; a drawing with `floors_built` floors stands in
//   video       `youtube_id`, with `image` as the cover
// Items with `is_sample` are empty places waiting for the real thing.
import { image } from '../site-pictures/image.js'

const blank = {
  title: '',
  image: null,
  evening_image: null,
  taken_on: null,
  floors_built: null,
  youtube_id: null,
  is_sample: false,
}

export const media = [
  {
    ...blank,
    id: 1,
    kind: 'evening',
    project_slug: 'indigo-sofiyaa',
    title: 'From daylight to dusk',
    image: image('sofiyaa/05', 'Indigo Sofiyaa from the street in daylight'),
    evening_image: image('sofiyaa/05-evening', 'The same view of Indigo Sofiyaa at dusk'),
  },
  {
    ...blank,
    id: 2,
    kind: 'site_photo',
    project_slug: 'indigo-delera',
    title: 'Your photo of the empty plot',
    is_sample: true,
  },
  {
    ...blank,
    id: 3,
    kind: 'site_photo',
    project_slug: 'indigo-delera',
    title: 'Your photo of the ground floor',
    floors_built: 0,
    is_sample: true,
  },
  {
    ...blank,
    id: 4,
    kind: 'site_photo',
    project_slug: 'indigo-delera',
    title: 'Your photo of the first two floors',
    floors_built: 2,
    is_sample: true,
  },
  {
    ...blank,
    id: 5,
    kind: 'site_photo',
    project_slug: 'indigo-delera',
    title: 'Your photo of this month',
    floors_built: 4,
    is_sample: true,
  },
  {
    ...blank,
    id: 6,
    kind: 'video',
    project_slug: 'indigo-delera',
    title: 'Your video: a walk around the site',
    image: image('delera/03', 'Indigo Delera seen from across the junction'),
    is_sample: true,
  },
  {
    ...blank,
    id: 7,
    kind: 'video',
    project_slug: 'indigo-hanora',
    title: 'Your video: a minute with the engineer',
    image: image('hanora/02', 'Looking up at Indigo Hanora from the gate'),
    is_sample: true,
  },
]
