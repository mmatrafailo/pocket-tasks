// A task is a plain object so the store can write it as JSON without a mapping layer.
export function createTask(id, title, { due = null, priority = 'normal' } = {}) {
  const clean = String(title ?? '').trim()
  if (!clean) throw new Error('A task needs a title')
  return { id, title: clean, done: false, due, priority, created: new Date().toISOString() }
}

export function completeTask(task) {
  return { ...task, done: true, completed: new Date().toISOString() }
}

export function nextId(tasks) {
  return tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1
}
