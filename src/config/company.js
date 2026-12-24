// The company's own story, shown on the About page.
// Facts come from the old indigolandmark.com. Entries with `is_sample` still need yours.
export const story = [
  'Indigo Landmark Limited was established in 2019. We develop residential and commercial buildings, and our office is in Sector 13, Uttara.',
  'Our engineers, architects and project managers work as one team, from the first sketch to the finished building.',
  'We plan homes around daylight, moving air and rooms that are easy to live in.',
]

export const history = [
  { when: '2019', title: 'The company is established', text: 'Indigo Landmark Limited opens for business.' },
  {
    when: 'Year',
    title: 'Your first building',
    text: 'Where it stands, how many families live there, and what it taught you.',
    is_sample: true,
  },
  {
    when: 'Year',
    title: 'A step you are proud of',
    text: 'The first keys handed over, a new office, or a bigger team.',
    is_sample: true,
  },
]

// In the order they happen. Each `key` lights up its part of src/about/service-drawing.jsx.
export const services = [
  {
    key: 'site',
    title: 'Site planning',
    text: 'We measure the plot, follow the sun across it, and place the building, the cars and the entrance.',
  },
  {
    key: 'architecture',
    title: 'Architecture',
    text: 'Windows, balconies and rooms are drawn together, so daylight and air reach each flat.',
  },
  {
    key: 'structure',
    title: 'Structural design',
    text: 'The piles, columns and floors are sized to carry the building. You never see most of them.',
  },
  {
    key: 'construction',
    title: 'Construction',
    text: 'The building goes up one floor at a time, from the foundation to the roof.',
  },
  {
    key: 'interior',
    title: 'Interior design',
    text: 'Kitchens, lighting and furniture are planned around the people who will live there.',
  },
  {
    key: 'landscape',
    title: 'Landscape',
    text: 'The roof garden, the planters on the balconies and the green at the gate.',
  },
]
