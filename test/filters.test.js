import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applyFilter } from '../src/filters.js'
import { parseDue } from '../src/dates.js'

const tasks = [
  { id: 1, title: 'a', done: false, due: '2000-01-01' },
  { id: 2, title: 'b', done: true, due: null },
  { id: 3, title: 'c', done: false, due: null },
]

test('open is the default filter', () => {
  assert.deepEqual(applyFilter(tasks).map((t) => t.id), [1, 3])
})

test('overdue finds open tasks past their due date', () => {
  assert.deepEqual(applyFilter(tasks, 'overdue').map((t) => t.id), [1])
})

test('an unknown filter is an error', () => {
  assert.throws(() => applyFilter(tasks, 'someday'), /Unknown filter/)
})

test('parseDue understands tomorrow', () => {
  assert.equal(parseDue('tomorrow', new Date('2026-03-31T12:00:00Z')), '2026-04-01')
})

test('parseDue rejects a malformed date', () => {
  assert.throws(() => parseDue('next week'))
})
