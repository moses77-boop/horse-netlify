// All network requests live in this file, so components never call fetch directly.

// Used for problems we want to explain in plain words (bad endpoint, no network...)
export class ApiError extends Error {
  constructor(message) {
    super(message)
    this.name = 'ApiError'
  }
}

// Tidies what someone typed into the endpoint box:
// removes spaces, removes our own web address if they pasted a full URL,
// and adds the leading / if they forgot it.
export function cleanEndpoint(text, origin = window.location.origin) {
  let path = text.trim()
  if (origin && path.startsWith(origin)) path = path.slice(origin.length)
  if (path.startsWith('api/')) path = `/${path}`
  return path
}

// Sends a GET request to one of our own endpoints and returns the details.
// HTTP errors such as 404 are NOT thrown: the API's JSON error body is useful to show.
export async function sendRequest(endpoint, { signal } = {}) {
  const path = endpoint.trim()

  if (!path.startsWith('/api/')) {
    throw new ApiError('Endpoints must start with /api/, for example /api/horses/random')
  }

  const startedAt = performance.now()

  let response
  try {
    response = await fetch(path, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError('Could not reach the API. Check your connection and try again.')
  }

  let body = null
  try {
    body = await response.json()
  } catch {
    // The reply was not JSON (for example an HTML error page)
  }

  if (body === null) {
    throw new ApiError(`The server did not return JSON (status ${response.status}).`)
  }

  return {
    ok: response.ok,
    status: response.status,
    body,
    durationMs: Math.round(performance.now() - startedAt),
  }
}

// The endpoints this API offers, so no one types them out by hand
export const endpoints = {
  allHorses: '/api/horses',
  randomHorse: '/api/horses/random',
  horse: (id) => `/api/horses/${encodeURIComponent(id)}`,
  allBreeds: '/api/breeds',
  randomBreed: '/api/breeds/random',
  breed: (slug) => `/api/breeds/${encodeURIComponent(slug)}`,
  searchBreeds: (text) => `/api/breeds?search=${encodeURIComponent(text)}`,
}

// Ready-made requests for the example buttons
export const examples = [
  { label: 'Random horse', endpoint: endpoints.randomHorse },
  { label: 'All horses', endpoint: endpoints.allHorses },
  { label: 'Horse 1', endpoint: endpoints.horse(1) },
  { label: 'Random breed', endpoint: endpoints.randomBreed },
  { label: 'All breeds', endpoint: endpoints.allBreeds },
  { label: 'Shire', endpoint: endpoints.breed('shire') },
  { label: 'Search "cob"', endpoint: endpoints.searchBreeds('cob') },
  { label: 'Unknown horse (404)', endpoint: endpoints.horse(99) },
]
