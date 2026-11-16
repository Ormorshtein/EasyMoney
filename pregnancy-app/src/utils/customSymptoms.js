import { symptomAdvice } from '../data/symptoms'

// Symptoms named by the AI assistant, with the advice it gave: { [name]: { tip, seeDoctor, explanation, urgency } }
const STORAGE_KEY = 'custom_symptoms'

export function getCustomSymptoms() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

export function saveCustomSymptom(name, info) {
  if (symptomAdvice[name]) return
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...getCustomSymptoms(), [name]: info }))
}

export function adviceFor(name) {
  return symptomAdvice[name] || getCustomSymptoms()[name] || null
}

export async function requestSymptomName({ description, week, knownNames }) {
  const response = await fetch('/api/name-symptom', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ description, week, knownNames }),
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.error || 'The assistant is unavailable right now.')
  return body
}
