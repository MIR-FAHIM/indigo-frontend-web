// What a land owner can choose on the Land Wanted form.
export const sqftPerKatha = 720

// The side of a square plot, in feet.
export const sideOf = (katha) => Math.sqrt(katha * sqftPerKatha)

export const plotSizes = { min: 2, max: 12, step: 0.5, start: 5 }

// `label` for the drawing, `words` for sentences. The largest size also covers bigger plots.
export function plotSize(katha) {
  const isLargest = katha >= plotSizes.max
  const sqft = (katha * sqftPerKatha).toLocaleString('en')
  return {
    isLargest,
    label: isLargest ? `${katha}+ katha` : `${katha} katha`,
    words: isLargest ? `${katha} katha or larger` : `${katha} katha`,
    sqft: isLargest ? `${sqft} square feet or more` : `${sqft} square feet`,
  }
}

export const roadSides = [
  { key: 'north', label: 'North' },
  { key: 'east', label: 'East' },
  { key: 'south', label: 'South' },
  { key: 'west', label: 'West' },
]

// `feet` is the width used in the drawing.
export const roadWidths = [
  { key: 'under_20', label: 'Under 20 ft', feet: 15 },
  { key: '20', label: '20 ft', feet: 20 },
  { key: '30', label: '30 ft', feet: 30 },
  { key: '40', label: '40 ft', feet: 40 },
  { key: '60', label: '60 ft or more', feet: 60 },
  { key: 'unknown', label: 'Not sure', feet: 25 },
]

export const landAreas = [
  { key: 'uttara', label: 'Uttara' },
  { key: 'elsewhere', label: 'Another area' },
]

export const landRoles = [
  { key: 'owner', label: 'The owner', opening: 'I own a plot of land' },
  { key: 'family', label: "In the owner's family", opening: 'My family owns a plot of land' },
  { key: 'agent', label: 'Asking for the owner', opening: 'I am writing for the owner of a plot of land' },
]
