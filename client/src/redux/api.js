const apiBase = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '')
const serverBase = (import.meta.env.VITE_SERVER_URL || apiBase.replace(/\/api$/i, '')).replace(/\/+$/, '')

export async function apiRequest(path, { token, body, method = 'GET' } = {}) {
  const headers = {}
  let requestBody

  if (token) headers.Authorization = `Bearer ${token}`
  if (body instanceof FormData) {
    requestBody = body
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    requestBody = JSON.stringify(body)
  }

  const response = await fetch(`${apiBase}${path}`, { method, headers, body: requestBody })
  const text = await response.text()
  let data = {}

  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      throw new Error('The server returned an invalid response')
    }
  }

  if (!response.ok) {
    throw new Error(data.message || 'The request could not be completed')
  }
  return data
}

export function getAssetUrl(path) {
  if (!path) return ''
  if (/^https?:\/\//i.test(path)) return path
  return `${serverBase}${path.startsWith('/') ? path : `/${path}`}`
}
