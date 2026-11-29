import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { load, save } from '../src/store.js'

const scratch = () => mkdtempSync(join(tmpdir(), 'pocket-'))

test('save then load round-trips the tasks', () => {
  const path = join(scratch(), 'tasks.json')
  save([{ id: 1, title: 'x', done: false }], path)
  assert.deepEqual(load(path), [{ id: 1, title: 'x', done: false }])
})

test('save leaves no temp file behind', () => {
  const dir = scratch()
  save([], join(dir, 'tasks.json'))
  assert.deepEqual(readdirSync(dir), ['tasks.json'])
})

test('a corrupt file is backed up and treated as empty', () => {
  const dir = scratch()
  const path = join(dir, 'tasks.json')
  writeFileSync(path, '{ not json')
  assert.deepEqual(load(path), [])
  assert.ok(readdirSync(dir).some((f) => f.startsWith('tasks.json.corrupt-')))
})
