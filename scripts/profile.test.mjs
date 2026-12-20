import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { station } from './station.mjs'
import { parseStats, snapshot } from './stats.mjs'

const data = parseStats(
  '<desc>Total Stars Earned: 1, Total Commits (last year): 1200, Total PRs: 20, Total Issues: 3, Contributed to (last year): 2</desc>',
  '<text data-testid="lang-name">Dart 65.2%</text><text data-testid="lang-name">C# 34.8%</text>'
)
const stamp = new Date('2026-12-19T18:00:00Z')
const current = snapshot({}, data, stamp)

test('rejects incomplete provider responses before replacing the snapshot', () => {
  assert.throws(() => parseStats('<svg/>', ''), /Incomplete totals/)
})

test('unchanged counts leave the last update and generated profile stable', () => {
  assert.deepEqual(snapshot(current, { ...data }), current)
})

test('a changed count advances the recorded update', () => {
  const later = new Date('2026-12-21T00:00:00Z')
  const next = snapshot(current, { ...data, commits: 1201 }, later)
  assert.deepEqual(next, { ...current, commits: 1201, updated: later.toISOString() })
})

test('all eight pond variants use the snapshot, local date and requested motion', () => {
  const c = { ink: '#123', text: '#345', accent: '#789', line: '#aaa' }
  for (const theme of ['morning', 'night']) {
    for (const mobile of [false, true]) {
      for (const still of [false, true]) {
        const [image] = station({ theme, mobile, still, stats: current, c })
        assert.match(image, />1,200<.*>Commits</s)
        assert.match(image, />65\.20%</)
        assert.match(image, />20 Dec 2026</)
        assert.equal(image.includes('@keyframes circlePond'), !still)
      }
    }
  }
})

test('both generated pages resolve every asset and expose the same accessible content', () => {
  const pages = ['README.md', 'README-still.md'].map(file => readFileSync(new URL('../' + file, import.meta.url), 'utf8'))
  for (const page of pages) {
    assert.doesNotMatch(page, /<details>|calendar|Turn motion off/i)
    for (const [, path] of page.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
      const image = readFileSync(new URL('../' + path, import.meta.url), 'utf8')
      if (path.includes('/still/')) assert.doesNotMatch(image, /@keyframes/)
    }
  }
  const labels = pages.map(page => [...page.matchAll(/alt="([^"]+)"/g)].map(m => m[1]))
  assert.deepEqual(labels[0], labels[1])
})
