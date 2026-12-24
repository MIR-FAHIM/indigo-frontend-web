import { apiGet, usesSampleData } from './client.js'

export async function getMedia() {
  if (!usesSampleData) return apiGet('/media')
  const { media } = await import('../sample-data/media.js')
  return media
}

export async function getNews() {
  if (!usesSampleData) return apiGet('/news')
  const { news } = await import('../sample-data/news.js')
  return news
}
