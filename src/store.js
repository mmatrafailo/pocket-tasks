import { copyFileSync, existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

export const DEFAULT_PATH = join(homedir(), '.tasks.json')

// A file that no longer parses is moved aside rather than overwritten, so a bad
// edit by hand never costs the user their task list.
export function load(path = DEFAULT_PATH) {
  if (!existsSync(path)) return []
  const text = readFileSync(path, 'utf8')
  try {
    const data = JSON.parse(text)
    return Array.isArray(data) ? data : []
  } catch {
    const backup = `${path}.corrupt-${Date.now()}`
    copyFileSync(path, backup)
    console.error(`${path} is not valid JSON; saved a copy to ${backup} and started fresh.`)
    return []
  }
}

// Write to a sibling temp file and rename it over the original: rename is atomic on
// the same filesystem, so a crash mid-write leaves the old list intact.
export function save(tasks, path = DEFAULT_PATH) {
  const temp = `${path}.${process.pid}.tmp`
  writeFileSync(temp, JSON.stringify(tasks, null, 2) + '\n')
  renameSync(temp, path)
}
