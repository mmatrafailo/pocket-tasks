import { isOverdue } from './dates.js'

// Colour only when writing to a terminal, so piped output stays plain.
const tty = process.stdout.isTTY
const paint = (code, text) => (tty ? `\x1b[${code}m${text}\x1b[0m` : text)

export function renderTask(task) {
  const box = task.done ? paint(32, '[x]') : '[ ]'
  const due = task.due ? ` ${isOverdue(task) ? paint(31, `due ${task.due}`) : paint(2, `due ${task.due}`)}` : ''
  const flag = task.priority === 'high' ? paint(33, '!') : task.priority === 'low' ? paint(2, '-') : ' '
  return `${String(task.id).padStart(3)} ${box} ${flag} ${task.title}${due}`
}

export function renderList(tasks) {
  if (!tasks.length) return 'Nothing here. Add a task with: pocket add "<title>" [--due YYYY-MM-DD]'
  return tasks.map(renderTask).join('\n')
}
