export function formatTask(task) {
  const box = task.done ? '[x]' : '[ ]'
  return `${String(task.id).padStart(3)} ${box} ${task.title}`
}

export function formatList(tasks) {
  if (!tasks.length) return 'No tasks yet. Add one with: pocket add "<title>"'
  return tasks.map(formatTask).join('\n')
}
