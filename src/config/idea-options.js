// What visitors can choose when they shape a planned building. Each feature key
// has its own shape in src/components/building-drawing.jsx. `phrase` is used in the message.
export const flatSizes = { min: 1200, max: 2400, step: 100, start: 1600 }

export const bedroomChoices = [2, 3, 4]

export const ideaFeatures = [
  { key: 'roof_garden', label: 'Roof garden', phrase: 'a roof garden' },
  { key: 'solar_panels', label: 'Solar panels', phrase: 'solar panels' },
  { key: 'community_room', label: 'Community room', phrase: 'a community room' },
  { key: 'prayer_room', label: 'Prayer room', phrase: 'a prayer room' },
  { key: 'play_area', label: "Children's play area", phrase: "a children's play area" },
  { key: 'ev_charging', label: 'Electric car charging', phrase: 'electric car charging' },
  { key: 'backup_power', label: 'Backup generator', phrase: 'a backup generator' },
  { key: 'rainwater_tank', label: 'Rainwater tank', phrase: 'a rainwater tank' },
]
