import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const service = 'https://github-readme-stats-dun-rho-69.vercel.app/api'
const account = 'username=tsugumii21&disable_animations=true'

async function card(path) {
  const response = await fetch(service + path, { signal: AbortSignal.timeout(25000) })
  assert(response.ok, 'Stats service returned HTTP ' + response.status)
  assert(response.headers.get('content-type')?.includes('image/svg+xml'), 'Expected an SVG card')
  return response.text()
}

// Read exact counts from the accessible description, even when the visual card abbreviates them.
export function parseStats(totals, usage) {
  const description = totals.match(/<desc\b[^>]*>([^<]*)<\/desc>/)?.[1].replace(/\s+/g, ' ')
  const counts = description?.match(/^Total Stars Earned: (\d+), Total Commits \(last year\)\s*: (\d+), Total PRs: (\d+), Total Issues: (\d+), Contributed to \(last year\): (\d+)$/)
  assert(counts, 'Incomplete totals. Keeping previous profile data.')
  const [stars, commits, prs, issues, contributed] = counts.slice(1).map(Number)
  const entries = [...usage.matchAll(/<text data-testid="lang-name"[^>]*>([^<]*)<\/text>/g)]
  const languages = entries.map(([, value]) => {
    const match = value.trim().match(/^([A-Za-z0-9.+#* -]{1,24}) ([\d.]+)%$/)
    assert(match, 'Unexpected language label')
    return { name: match[1], percent: Number(match[2]) }
  })
  const names = new Set(languages.map(row => row.name.toLowerCase()))
  assert(names.size === languages.length && languages.every(row => row.percent >= 0 && row.percent <= 100),
    'Invalid language shares')
  const sum = languages.reduce((total, row) => total + row.percent, 0)
  assert(languages.length <= 100 && Math.abs(sum - 100) < 0.1, 'Invalid language percentages')
  return { stars, commits, prs, issues, contributed, languages }
}

// Keep the data date stable when a scheduled check finds no changes.
export function snapshot(previous, data, now = new Date()) {
  const { updated, ...last } = previous
  if (updated && JSON.stringify(last) === JSON.stringify(data)) return previous
  return { ...data, updated: now.toISOString() }
}

if (import.meta.main) {
  const data = parseStats(...await Promise.all([
    card('?' + account + '&show_icons=true&count_private=false&hide_rank=true'),
    card('/top-langs/?' + account + '&layout=compact&langs_count=100')
  ]))
  const path = new URL('./stats.json', import.meta.url)
  const previous = JSON.parse(readFileSync(path, 'utf8'))
  writeFileSync(path, JSON.stringify(snapshot(previous, data), null, 2) + '\n')
}
