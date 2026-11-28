export const PRIORITIES = ['high', 'normal', 'low']

export function parsePriority(input) {
  if (input == null) return 'normal'
  const value = input.toLowerCase()
  if (!PRIORITIES.includes(value)) throw new Error(`Priority must be one of: ${PRIORITIES.join(', ')}`)
  return value
}

// High first, then by due date (undated last), then by id so the order is stable.
export function byPriority(a, b) {
  const rank = (t) => PRIORITIES.indexOf(t.priority ?? 'normal')
  return rank(a) - rank(b) || (a.due ?? '9999').localeCompare(b.due ?? '9999') || a.id - b.id
}
