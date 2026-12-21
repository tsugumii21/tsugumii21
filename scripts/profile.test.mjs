import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { activity, languageMenu, languageShares } from './receipt.mjs'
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

test('invalid and duplicate language shares cannot replace the saved data', () => {
  const total = '<desc>Total Stars Earned: 1, Total Commits (last year): 10, Total PRs: 2, Total Issues: 1, Contributed to (last year): 1</desc>'
  const usage = (...rows) => rows.map(row => '<text data-testid="lang-name">' + row + '</text>').join('')
  assert.throws(() => parseStats(total, usage('Lua 100.09%')), /Invalid language/)
  assert.throws(() => parseStats(total, usage('Lua 65%', 'Lua 35%')), /Invalid language/)
  assert.equal(parseStats(total, usage('F* 100%')).languages[0].name, 'F*')
})

test('unchanged counts leave the last update and generated profile stable', () => {
  assert.deepEqual(snapshot(current, { ...data }), current)
})

test('a changed count advances the recorded update', () => {
  const later = new Date('2026-12-21T00:00:00Z')
  const next = snapshot(current, { ...data, commits: 1201 }, later)
  assert.deepEqual(next, { ...current, commits: 1201, updated: later.toISOString() })
})

test('all activity and language variants use the snapshot, local date and requested motion', () => {
  const c = { ink: '#123', text: '#345', accent: '#789', line: '#aaa', teal: '#368' }
  for (const theme of ['morning', 'night']) {
    for (const mobile of [false, true]) {
      for (const still of [false, true]) {
        const ctx = { theme, mobile, still, stats: current, c }
        const [image] = activity(ctx)
        const [shelf] = languageMenu(ctx)
        assert.match(image, />1,200</)
        assert.match(image, />20 Dec 2026</)
        assert.match(shelf, /65\.20%/)
        assert.match(shelf, /34\.80%/)
        for (const panel of [image, shelf]) {
          assert.doesNotMatch(panel, /undefined|NaN/)
          assert.equal(panel.includes('@keyframes'), !still)
        }
      }
    }
  }
})

test('a single new language still gets its own label and full share', () => {
  const [art] = languageMenu({ stats: { ...current, languages: [{ name: 'Lua', percent: 100 }] }, c: {}, still: true })
  assert.match(art, /Lua/)
  assert.match(art, /100\.00%/)
})

test('both generated pages resolve every asset and expose the same accessible content', () => {
  const pages = ['README.md', 'README-still.md'].map(file => readFileSync(new URL('../' + file, import.meta.url), 'utf8'))
  for (const page of pages) {
    assert.doesNotMatch(page, /<details>|calendar|Turn motion off/i)
    assert.match(page, /portfolio\.svg[\s\S]+sukli\.svg[\s\S]+station\.svg[\s\S]+languages\.svg[\s\S]+shelf\.svg[\s\S]+closing-row-email\.svg[\s\S]+closing-row-portfolio\.svg/)
    assert.doesNotMatch(page, /OpenAI|pond\.svg/)
    const footerImages = [...page.matchAll(/<img src="[^"]*closing-row-(?:email|portfolio)\.svg" width="([^"]+)"/g)]
    assert.deepEqual(footerImages.map(match => match[1]), ['760', '760'])
    assert.match(page, /ChatGPT/)
    for (const [, path] of page.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
      const image = readFileSync(new URL('../' + path, import.meta.url), 'utf8')
      if (path.includes('/still/')) assert.doesNotMatch(image, /@keyframes/)
    }
  }
  const labels = pages.map(page => [...page.matchAll(/alt="([^"]+)"/g)].map(m => m[1]))
  assert.deepEqual(labels[0], labels[1])
})

test('Others combines C# and every language outside the first five', () => {
  const rows = ['C#','A','B','C','D','E','F'].map((name,i) => ({name,percent: 20-i}))
  assert.deepEqual(languageShares(rows).at(-1), {name:'Others',percent:34})
})
