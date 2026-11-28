#!/usr/bin/env node
import { load, save } from './store.js'
import { completeTask, createTask, nextId } from './task.js'
import { parseDue } from './dates.js'
import { applyFilter } from './filters.js'
import { byPriority, parsePriority } from './priority.js'
import { renderList } from './render.js'

const [command, ...rest] = process.argv.slice(2)
const tasks = load()

// Pulls "--flag value" pairs out of the arguments and leaves the words behind.
function parseFlags(args) {
  const flags = {}
  const words = []
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) flags[args[i].slice(2)] = args[++i]
    else words.push(args[i])
  }
  return { flags, words }
}

function fail(message) {
  console.error(message)
  process.exit(1)
}

const { flags, words } = parseFlags(rest)

try {
  switch (command) {
    case 'add': {
      const task = createTask(nextId(tasks), words.join(' '), {
        due: parseDue(flags.due),
        priority: parsePriority(flags.priority),
      })
      save([...tasks, task])
      console.log(`Added #${task.id}${task.due ? ` (due ${task.due})` : ''}`)
      break
    }
    case 'done': {
      const id = Number(words[0])
      if (!tasks.some((t) => t.id === id)) fail(`No task #${words[0]}`)
      save(tasks.map((t) => (t.id === id ? completeTask(t) : t)))
      console.log(`Completed #${id}`)
      break
    }
    case 'list':
    case undefined:
      console.log(renderList(applyFilter(tasks, words[0]).sort(byPriority)))
      break
    default:
      fail(`Unknown command: ${command}`)
  }
} catch (error) {
  fail(error.message)
}
