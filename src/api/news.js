import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export async function getArticles({ category, search, limit = 50 } = {}) {
  const params = {}
  if (category && category !== 'all') params.category = category
  if (search?.trim()) params.search = search.trim()
  params.limit = limit
  const { data } = await api.get('/articles', { params })
  return data
}

export async function getAlerts() {
  const { data } = await api.get('/articles/alerts')
  return data
}

export async function getStats() {
  const { data } = await api.get('/stats')
  return data
}

export async function triggerScrape() {
  const { data } = await api.post('/scrape')
  return data
}
