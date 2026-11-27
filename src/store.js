import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

export const DEFAULT_PATH = join(homedir(), '.tasks.json')

export function load(path = DEFAULT_PATH) {
  if (!existsSync(path)) return []
  const data = JSON.parse(readFileSync(path, 'utf8'))
  return Array.isArray(data) ? data : []
}

export function save(tasks, path = DEFAULT_PATH) {
  writeFileSync(path, JSON.stringify(tasks, null, 2) + '\n')
}
