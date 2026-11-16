import Anthropic from '@anthropic-ai/sdk'

const MODEL = 'claude-opus-5-5'
export const MAX_DESCRIPTION_CHARS = 400
const MAX_KNOWN_NAMES = 60

const SYSTEM_PROMPT = `You help a pregnant woman keep a symptom diary in a pregnancy companion app used in Israel.
She describes something she feels in her own words. Give it a short, recognisable name so the same symptom is always logged under the same label and can be filtered later.

Naming:
- 2-5 words, plain English, Title Case. Prefer names a midwife would use but a layperson understands (e.g. "Round Ligament Pain", "Right-Side Abdominal Pain", "Pelvic Pressure").
- Keep location or side when she gives it, because she wants to compare days: "sharp pain on the right of the tummy" -> "Right-Side Abdominal Pain", not just "Abdominal Pain".
- If the description is the same symptom as one of her existing names, return that existing name exactly, character for character.
- Name what she feels, not a diagnosis. Never imply a condition she has not been told she has.

Urgency (be cautious - when unsure, choose the more urgent level):
- "emergency": signs that need care now - e.g. heavy bleeding, severe or constant abdominal pain, fluid leaking, baby moving much less, severe headache with vision changes, chest pain, fainting, fever with pain, regular painful contractions before 37 weeks.
- "call_doctor": should be checked by her doctor or HMO nurse line within a day.
- "routine": common in pregnancy; mention it at her next checkup if it continues.

Write explanation, tip and see_doctor_if as one or two short, warm sentences each. Do not diagnose or prescribe medication.
If the text is not a physical or emotional symptom, set status to "not_a_symptom" and leave the other text fields empty.`

const RESULT_SCHEMA = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['named', 'not_a_symptom'] },
    name: { type: 'string', description: 'Short label for the symptom diary' },
    is_existing: { type: 'boolean', description: 'True when name is copied from her existing names' },
    explanation: { type: 'string', description: 'What this commonly is in pregnancy, without diagnosing' },
    tip: { type: 'string', description: 'Gentle, non-medication things that may help' },
    see_doctor_if: { type: 'string', description: 'Warning signs that mean she should get checked' },
    urgency: { type: 'string', enum: ['routine', 'call_doctor', 'emergency'] },
  },
  required: ['status', 'name', 'is_existing', 'explanation', 'tip', 'see_doctor_if', 'urgency'],
  additionalProperties: false,
}

export class SymptomNamingError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

function userMessage({ description, week, knownNames }) {
  const names = knownNames.slice(0, MAX_KNOWN_NAMES).map((n) => `- ${n}`).join('\n') || '(none yet)'
  return `Pregnancy week: ${week ?? 'unknown'}

Her existing symptom names:
${names}

What she wrote:
"""${description}"""`
}

export async function nameSymptom({ apiKey, description, week, knownNames }) {
  const client = new Anthropic({ apiKey })
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'low', format: { type: 'json_schema', schema: RESULT_SCHEMA } },
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userMessage({ description, week, knownNames }) }],
  })

  if (response.stop_reason === 'refusal') throw new SymptomNamingError('The assistant could not name this symptom.', 422)
  if (response.stop_reason === 'max_tokens') throw new SymptomNamingError('The answer was cut off. Please try again.', 502)

  const text = response.content.find((block) => block.type === 'text')?.text
  if (!text) throw new SymptomNamingError('Empty answer from the assistant.', 502)
  return JSON.parse(text)
}
