#!/usr/bin/env node
import { load, save } from './store.js'
import { completeTask, createTask, nextId } from './task.js'
import { formatList } from './format.js'

const [command, ...args] = process.argv.slice(2)
const tasks = load()

switch (command) {
  case 'add': {
    const task = createTask(nextId(tasks), args.join(' '))
    save([...tasks, task])
    console.log(`Added #${task.id}`)
    break
  }
  case 'done': {
    const id = Number(args[0])
    if (!tasks.some((t) => t.id === id)) {
      console.error(`No task #${args[0]}`)
      process.exit(1)
    }
    save(tasks.map((t) => (t.id === id ? completeTask(t) : t)))
    console.log(`Completed #${id}`)
    break
  }
  case 'list':
  case undefined:
    console.log(formatList(tasks))
    break
  default:
    console.error(`Unknown command: ${command}`)
    process.exit(1)
}
