import { test } from 'node:test'
import assert from 'node:assert/strict'
import { completeTask, createTask, nextId } from '../src/task.js'

test('createTask trims the title', () => {
  assert.equal(createTask(1, '  milk  ').title, 'milk')
})

test('createTask rejects an empty title', () => {
  assert.throws(() => createTask(1, '   '))
})

test('completeTask marks the task done', () => {
  assert.equal(completeTask(createTask(1, 'x')).done, true)
})

test('nextId follows the highest id', () => {
  assert.equal(nextId([{ id: 2 }, { id: 7 }]), 8)
  assert.equal(nextId([]), 1)
})
