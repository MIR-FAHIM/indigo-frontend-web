// Stand-in for GET /projects until the Laravel API exists. The field names and
// nesting here are the contract the API should return.
//
// Facts (address, sizes, rooms, facing) come from indigolandmark.com.
// Fields named in `sample_fields` are invented for layout and must be replaced
// with real values; the site marks them "Sample" while they are listed there.
// A project with `is_sample` is invented from top to bottom.
import outlines from './floor-outlines.json' with { type: 'json' }
import { image } from '../site-pictures/image.js'

// Sector centres from OpenStreetMap. Replace with each plot's own position, and set
// `precise` to true, once the exact coordinates are known.
const uttara = { area: 'Uttara 3rd Phase', city: 'Dhaka' }

// One flat per floor, ground floor for parking. `statuses` runs from floor 1 up.
// `outline` marks the floor in `floor_picture`, as [x, y] percentages.
function flats(slug, size, statuses) {
  return statuses.map((status, index) => ({
    id: `${slug}-${index + 1}`,
    name: `Floor ${index + 1}`,
    floor: index + 1,
    size_sqft: size,
    status,
    outline: outlines[slug][index],
  }))
}

// `current` is the position of the stage being worked on now.
function progress(floorsBuilt, current) {
  const stages = [
    ['Foundation', 'Piles, basement tank and the ground floor columns.'],
    ['Structure', 'Columns and slabs, one floor at a time.'],
    ['Walls and windows', 'Brickwork, window frames and balcony railings.'],
    ['Water and electricity', 'Pipes, wiring, lift and generator.'],
    ['Finishing', 'Tiles, paint, doors and planting.'],
    ['Handover', 'Final checks with each owner, then the keys.'],
  ]
  return {
    floors_built: floorsBuilt,
    stages: stages.map(([name, text], index) => ({
      name,
      text,
      status: index < current ? 'done' : index === current ? 'now' : 'next',
    })),
  }
}

// `focus` is the spot to zoom to, as fractions of the picture from the top left.
function feature(title, text, picture, x, y, zoom = 2.1) {
  return { title, text, image: picture, focus: { x, y, zoom } }
}

// Every project has all of these fields. Lists are empty when they do not apply.
const blank = {
  is_sample: false,
  address: null,
  cover_image: null,
  floor_picture: null,
  images: [],
  flats: [],
  construction_progress: null,
  architecture_features: [],
  milestones: [],
  problems_solved: [],
  achievements: [],
  reviews: [],
  concept: [],
  sample_fields: [],
}

const deleraFront = image('delera/01', 'Indigo Delera from the street, with planted balconies on every floor')
const hanoraFront = image('hanora/01', 'Indigo Hanora from the street, with brick balconies and a framed roof garden')
const sofiyaaFront = image('sofiyaa/05', 'Indigo Sofiyaa from the street, with brick columns and hanging plants')

export const projects = [
  {
    ...blank,
    id: 1,
    slug: 'indigo-delera',
    floors: 7,
    name: 'Indigo Delera',
    type: 'Residential apartment',
    status: 'ongoing',
    summary:
      'An east-facing building on Road 04 with a planted balcony on every floor and a roof garden above.',
    address: { plot: '21', road: '04', block: 'J', sector: '16', ...uttara, lat: 23.8667, lng: 90.3559, precise: false },
    facing: 'East',
    plot_size_katha: 3,
    flat_size_sqft: 1700,
    bedrooms: 3,
    bathrooms: 4,
    balconies: 3,
    car_parking: 1,
    flats: flats('indigo-delera', 1700, ['sold', 'booked', 'sold', 'available', 'booked', 'available', 'available']),
    cover_image: deleraFront,
    floor_picture: image('delera/02', 'Indigo Delera from the road, showing the corner balconies and entrance'),
    images: [
      image('delera/02', 'Indigo Delera from the road, showing the corner balconies and entrance'),
      image('delera/07', 'Looking up at the glass and hanging plants of Indigo Delera'),
      image('delera/05', 'Timber gate and brick planters at the entrance of Indigo Delera'),
      image('delera/03', 'Indigo Delera seen from across the junction'),
      image('delera/06', 'Indigo Delera from above, showing the roof garden'),
      image('delera/04', 'Children playing in a park with Indigo Delera behind'),
    ],
    construction_progress: progress(4, 1),
    architecture_features: [
      feature('Roof garden in a frame', 'Trees and seating sit inside a white frame at the top, with an open slatted cover for shade.', deleraFront, 0.55, 0.23),
      feature('Planters built into the front', 'A brick planter runs along each floor, and climbing plants hang down the corner from top to bottom.', deleraFront, 0.55, 0.47),
      feature('A second line of balconies', 'More balconies open on the side of the building, away from the road.', deleraFront, 0.34, 0.48),
      feature('Timber gate, brick planters', 'The entrance is made of upright timber slats between two brick planters, with the address on the wall.', image('delera/05', 'Timber gate and brick planters at the entrance of Indigo Delera'), 0.45, 0.55, 1.3),
    ],
    sample_fields: ['status', 'flats', 'construction_progress'],
  },
  {
    ...blank,
    id: 2,
    slug: 'indigo-hanora',
    floors: 8,
    name: 'Indigo Hanora',
    type: 'Residential apartment',
    status: 'ongoing',
    summary:
      'A west-facing building in Sector 15 that mixes white frames, brick balconies and a garden at the top.',
    address: { plot: '09', road: '08', block: 'B', sector: '15', ...uttara, lat: 23.8662, lng: 90.3683, precise: false },
    facing: 'West',
    plot_size_katha: 3,
    flat_size_sqft: 1600,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 3,
    car_parking: 7,
    flats: flats('indigo-hanora', 1600, [
      'available', 'sold', 'available', 'booked', 'available', 'available', 'sold', 'available',
    ]),
    cover_image: hanoraFront,
    floor_picture: hanoraFront,
    images: [
      image('hanora/04', 'Front corner of Indigo Hanora with glass on every floor'),
      image('hanora/06', 'Brick entrance wall of Indigo Hanora with the company logo'),
      image('hanora/02', 'Looking up at Indigo Hanora from the gate'),
      image('hanora/03', 'Indigo Hanora from above, showing the roof garden'),
      image('hanora/07', 'Gate and planters at the entrance of Indigo Hanora'),
      image('hanora/05', 'Indigo Hanora from the street in daylight'),
    ],
    construction_progress: progress(2, 1),
    architecture_features: [
      feature('A tall frame around the sky', 'The white frame rises above the last floor and holds the roof garden like a picture.', hanoraFront, 0.56, 0.2),
      feature('Brick from bottom to top', 'One strip of brick climbs the whole building between the glass and the side balconies.', hanoraFront, 0.44, 0.5),
      feature('Corner balconies', 'Balconies wrap the side of the building, with plants that hang from floor to floor.', hanoraFront, 0.36, 0.58),
      feature('Brick at the gate', 'A brick pillar carries the name at the entrance, with planted beds on both sides.', image('hanora/07', 'Gate and planters at the entrance of Indigo Hanora'), 0.62, 0.5, 1.3),
    ],
    sample_fields: ['status', 'flats', 'construction_progress'],
  },
  {
    ...blank,
    id: 3,
    slug: 'indigo-sofiyaa',
    floors: 6,
    name: 'Indigo Sofiyaa',
    type: 'Residential apartment',
    status: 'ongoing',
    summary:
      'A west-facing building in Sector 17 with brick columns, glass balconies and plants that hang down the front.',
    address: { plot: '04', road: '2A', block: 'J', sector: '17', ...uttara, lat: 23.8476, lng: 90.3719, precise: false },
    facing: 'West',
    plot_size_katha: 3,
    flat_size_sqft: 1700,
    bedrooms: 3,
    bathrooms: 4,
    balconies: 3,
    car_parking: 7,
    flats: flats('indigo-sofiyaa', 1700, ['sold', 'sold', 'booked', 'available', 'sold', 'available']),
    cover_image: sofiyaaFront,
    floor_picture: sofiyaaFront,
    images: [
      image('sofiyaa/03', 'Brick and glass front of Indigo Sofiyaa seen from below'),
      image('sofiyaa/07', 'Indigo Sofiyaa at night from above, with the roof garden lit'),
      image('sofiyaa/06', 'Entrance of Indigo Sofiyaa with brick planters'),
      image('sofiyaa/01', 'Indigo Sofiyaa at dusk'),
      image('sofiyaa/08', 'Indigo Sofiyaa at sunset'),
      image('sofiyaa/04', 'Hanging plants on the top floors of Indigo Sofiyaa'),
      image('sofiyaa/02', 'Looking up at Indigo Sofiyaa from the entrance'),
    ],
    construction_progress: progress(6, 2),
    architecture_features: [
      feature('Roof frame that comes to a point', 'The top frame lifts towards the corner, with a tree and planting underneath.', sofiyaaFront, 0.52, 0.2),
      feature('Plants over glass', 'Balcony railings are glass, and thick planting hangs over them on the left side.', sofiyaaFront, 0.34, 0.5),
      feature('Patterned brick panels', 'Red brick with small openings closes the ends of the balconies and lets air through.', sofiyaaFront, 0.62, 0.58),
      feature('A glass room at the gate', 'A small room in brick and glass stands beside the slatted gate, behind long planters.', image('sofiyaa/06', 'Entrance of Indigo Sofiyaa with brick planters'), 0.42, 0.5, 1.4),
    ],
    sample_fields: ['status', 'flats', 'construction_progress'],
  },

  // The next two projects are invented, to show how these pages will look.
  // Delete each one when the first real project of its kind is added.
  {
    ...blank,
    id: 4,
    slug: 'sample-building',
    name: 'Sample Building',
    is_sample: true,
    type: 'Residential apartment',
    status: 'handed_over',
    summary:
      'This page shows how a finished building will look here. The story, dates and reviews are examples until yours arrive.',
    floors: 7,
    milestones: [
      { when: 'Month 1', title: 'Agreement with the land owner', text: 'Both sides sign, and the plot is measured and cleared.', floors_built: null },
      { when: 'Month 5', title: 'Out of the ground', text: 'The foundation is finished and the ground floor slab is cast.', floors_built: 0 },
      { when: 'Month 11', title: 'Half way up', text: 'Floor 4 is cast, and brickwork starts on the floors below.', floors_built: 4 },
      { when: 'Month 17', title: 'The roof', text: 'The last slab is done. Windows, pipes and wiring follow.', floors_built: 7 },
      { when: 'Month 26', title: 'Keys handed over', text: 'Families move in, and the lights go on.', floors_built: 7 },
    ],
    problems_solved: [
      { problem: 'The road in front floods in the monsoon', solution: 'The ground floor was raised, and a covered drain was added along the gate.' },
      { problem: 'The plot is narrow, with buildings on both sides', solution: 'Each flat takes a whole floor, so its rooms still get light from the front and the back.' },
      { problem: 'Families live next to the site', solution: 'Deliveries came before school time, and noisy work ended in the afternoon.' },
    ],
    achievements: [
      { title: 'Example: a date you kept', text: 'Say when you promised the keys and when you gave them.' },
      { title: 'Example: a number you are proud of', text: 'Trees planted, families housed, or flats sold before the roof was cast.' },
      { title: 'Example: something others noticed', text: 'An award, a newspaper story or a visit by a university class.' },
    ],
    reviews: [
      { quote: "Your customer's own words go here. Two or three sentences about living in the building work best.", name: 'Customer name', detail: 'Floor 5' },
      { quote: 'Ask one family what changed for them after they moved in, and put their answer here.', name: 'Customer name', detail: 'Floor 2' },
    ],
    architecture_features: [
      { title: 'Roof garden', text: 'What grows there, and who uses it in the evening.', image: null, focus: null },
      { title: 'Light and air', text: 'How the windows and balconies were placed, and why.', image: null, focus: null },
      { title: 'Materials', text: 'The brick, timber, glass or stone that people see first.', image: null, focus: null },
      { title: 'Entrance', text: 'What families pass on the way from the street to the lift.', image: null, focus: null },
    ],
  },
  {
    ...blank,
    id: 5,
    slug: 'sample-plan',
    name: 'Sample Plan',
    is_sample: true,
    type: 'Residential apartment',
    status: 'planned',
    summary: 'An idea for a building in Uttara that is still on paper. Tell us what you would want before the design is fixed.',
    floors: 8,
    concept: [
      { title: 'One home on every floor', text: 'The same idea as our other buildings, with no neighbour across the landing.' },
      { title: 'A ground floor that works', text: 'Space for cars, and room for children and guests as well.' },
      { title: 'A roof people use', text: 'Shade, plants and seats, instead of water tanks and wires.' },
    ],
  },
]
