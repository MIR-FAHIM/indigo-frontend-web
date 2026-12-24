// The three kinds of project, in the order the site lists them.
export const projectStatuses = [
  {
    key: 'ongoing',
    label: 'Ongoing',
    intro: 'Under construction now, with flats you can book.',
    empty: 'No ongoing projects are listed right now.',
  },
  {
    key: 'handed_over',
    label: 'Handed over',
    intro: 'Finished buildings where families have their keys.',
    empty: 'Handed-over projects will be listed here.',
    action: 'Read its story',
  },
  {
    key: 'planned',
    label: 'Planned',
    intro: 'Early ideas you can still help to shape.',
    empty: 'Planned projects will be listed here.',
    action: 'Shape this building',
  },
]

export const flatStatuses = {
  available: { label: 'Available', swatch: 'bg-leaf', tint: 'fill-leaf/30' },
  booked: { label: 'Booked', swatch: 'bg-brick', tint: 'fill-brick/35' },
  sold: { label: 'Sold', swatch: 'bg-indigo', tint: 'fill-indigo/35' },
}

export function statusLabel(key) {
  return projectStatuses.find((status) => status.key === key)?.label ?? key
}

export function countAvailable(flats) {
  return flats.filter((flat) => flat.status === 'available').length
}
