const DAY = 24 * 60 * 60 * 1000

// Accepts YYYY-MM-DD, "today" or "tomorrow" so due dates are quick to type.
export function parseDue(input, now = new Date()) {
  if (!input) return null
  const word = input.toLowerCase()
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  if (word === 'today') return start.toISOString().slice(0, 10)
  if (word === 'tomorrow') return new Date(start.getTime() + DAY).toISOString().slice(0, 10)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input) || Number.isNaN(Date.parse(input))) {
    throw new Error(`Can't read "${input}" as a date. Use YYYY-MM-DD, today or tomorrow.`)
  }
  return input
}

export function isOverdue(task, now = new Date()) {
  return !task.done && !!task.due && task.due < now.toISOString().slice(0, 10)
}
