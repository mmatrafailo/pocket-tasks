import { isOverdue } from './dates.js'

export const FILTERS = {
  all: () => true,
  open: (t) => !t.done,
  done: (t) => t.done,
  overdue: (t) => isOverdue(t),
}

export function applyFilter(tasks, name = 'open') {
  const keep = FILTERS[name]
  if (!keep) throw new Error(`Unknown filter "${name}". Try: ${Object.keys(FILTERS).join(', ')}`)
  return tasks.filter(keep)
}
