export const PRIORITIES = ['high', 'normal', 'low']

export function parsePriority(input) {
  if (input == null) return 'normal'
  const value = input.toLowerCase()
  if (!PRIORITIES.includes(value)) throw new Error(`Priority must be one of: ${PRIORITIES.join(', ')}`)
  return value
}
