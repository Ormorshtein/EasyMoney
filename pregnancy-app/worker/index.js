// Cloudflare Worker: serves the API under /api/*; everything else is the static app (ASSETS).
import Anthropic from '@anthropic-ai/sdk'
import { MAX_DESCRIPTION_CHARS, nameSymptom, SymptomNamingError } from './_symptomNamer.js'

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

async function readRequest(request) {
  let body
  try {
    body = await request.json()
  } catch {
    throw new SymptomNamingError('Invalid JSON body.', 400)
  }
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  if (!description) throw new SymptomNamingError('Please describe the symptom.', 400)
  if (description.length > MAX_DESCRIPTION_CHARS) throw new SymptomNamingError(`Please keep it under ${MAX_DESCRIPTION_CHARS} characters.`, 400)
  const week = Number.isInteger(body.week) ? body.week : null
  const knownNames = Array.isArray(body.knownNames) ? body.knownNames.filter((n) => typeof n === 'string').map((n) => n.slice(0, 60)) : []
  return { description, week, knownNames }
}

async function handleNameSymptom(request, env) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  if (!env.ANTHROPIC_API_KEY) return json({ error: 'The AI assistant is not set up yet.' }, 503)

  if (env.SYMPTOM_LIMITER) {
    const ip = request.headers.get('cf-connecting-ip') || 'unknown'
    const { success } = await env.SYMPTOM_LIMITER.limit({ key: ip })
    if (!success) return json({ error: 'Too many requests — please wait a minute.' }, 429)
  }

  try {
    const input = await readRequest(request)
    const result = await nameSymptom({ apiKey: env.ANTHROPIC_API_KEY, ...input })
    return json(result)
  } catch (error) {
    if (error instanceof SymptomNamingError) return json({ error: error.message }, error.status)
    if (error instanceof Anthropic.RateLimitError) return json({ error: 'The assistant is busy — please try again shortly.' }, 503)
    if (error instanceof Anthropic.APIError) {
      console.error('Anthropic API error', error.status, error.message)
      return json({ error: 'The assistant is unavailable right now.' }, 502)
    }
    console.error('Unexpected error', error)
    return json({ error: 'Something went wrong.' }, 500)
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/name-symptom') return handleNameSymptom(request, env)
    if (pathname.startsWith('/api/')) return json({ error: 'Not found' }, 404)
    return env.ASSETS.fetch(request)
  },
}
