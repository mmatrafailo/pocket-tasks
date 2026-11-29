import { test } from 'node:test'
import assert from 'node:assert/strict'
import { byPriority, parsePriority } from '../src/priority.js'

test('parsePriority defaults to normal', () => {
  assert.equal(parsePriority(undefined), 'normal')
})

test('parsePriority rejects unknown values', () => {
  assert.throws(() => parsePriority('urgent'))
})

test('byPriority puts high first, then earlier due dates', () => {
  const tasks = [
    { id: 1, priority: 'low', due: null },
    { id: 2, priority: 'normal', due: '2026-12-05' },
    { id: 3, priority: 'high', due: null },
    { id: 4, priority: 'normal', due: '2026-12-01' },
  ]
  assert.deepEqual(tasks.sort(byPriority).map((t) => t.id), [3, 4, 2, 1])
})
