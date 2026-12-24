import { apiGet, usesSampleData } from './client.js'

export async function getTeam() {
  if (!usesSampleData) return apiGet('/team')
  const { team } = await import('../sample-data/team.js')
  return team
}
