// Run node scripts/build.mjs to regenerate both views and their SVGs.
// Run node scripts/build.mjs --check to detect drift without writing files.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

import { awards, bio, capabilities, links, projects, skills } from './content.mjs'
import { station, crossing } from './station.mjs'
import { illustration } from './scenes.mjs'
import { animate } from './motion.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const stats = JSON.parse(readFileSync(root + 'scripts/stats.json', 'utf8'))
const totals = ['Stars · ' + stats.stars, 'Commits last year · ' + stats.commits, 'Pull requests · ' + stats.prs,
  'Issues · ' + stats.issues, 'Repositories contributed to last year · ' + stats.contributed].join(' / ')
const languages = stats.languages.map(row => row.name + ' ' + row.percent + '%').join(' · ')
const check = process.argv.includes('--check')
const palette = {
  night: { paper: '#101827', ink: '#f4e8cf', text: '#e2e6ef', accent: '#eab16d', line: '#394258' },
  morning: { paper: '#fff3d9', ink: '#19253a', text: '#28364a', accent: '#903c20', line: '#d4ba98' }
}
const width = 760
const margin = 30
const edge = width - margin
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const serif = 'Georgia, "Times New Roman", serif'
const sans = 'Arial, Helvetica, sans-serif'

function emit(path, data) {
  const file = root + path
  if (check) {
    assert(readFileSync(file, 'utf8').replaceAll('\r\n', '\n') === data, path + ' needs rebuilding')
    return
  }
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, data)
}

function text(x, y, value, size, color, font = sans, weight = 400, anchor = 'start') {
  return `<text x="${x}" y="${y}" font-family='${font}' font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${escape(value)}</text>`
}

function lines(copy, y, color, x = margin, size = 27, step = 36) {
  return copy.map((line, i) => text(x, y + i * step, line, size, color)).join('\n')
}

function rule(y, color, x = margin) {
  return `<path d="M${x} ${y}H${edge}" stroke="${color}" stroke-width="1.6"/>`
}

function icon(x, y, path, color, scale = 1) {
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
}

function svg(label, art, w, h, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escape(label)}">
<rect width="${w}" height="${h}" rx="16" fill="${bg}"/>
${art}
</svg>
`
}

function scene(name, theme, still, y = 0, w = width, x = 0) {
  const original = readFileSync(root + `assets/cafe/still/${theme}/${name}.svg`, 'utf8')
  const height = Number(original.match(/viewBox="0 0 1000 (\d+)"/)[1])
  const body = original.slice(original.indexOf('>') + 1, original.lastIndexOf('</svg>'))
  const drawing = still ? body : animate(name, body)
  // Preserve the original crop. Some scene geometry extends past the window.
  return `<svg x="${x}" y="${y}" width="${w}" height="${height * w / 1000}" viewBox="0 0 1000 ${height}" overflow="hidden" font-family="Segoe UI, sans-serif">${drawing}</svg>`
}

function heading(title, y, c) {
  return text(margin, y, title, 30, c.ink, serif, 700)
}

function about({ c, draw }) {
  const window = `<clipPath id="bay"><rect x="15" y="14" width="160" height="127" rx="8"/></clipPath>
  <g clip-path="url(#bay)">${draw('hero', -127, 520, 15)}
  <path stroke="${c.paper}" stroke-width="5" d="M92 14V141M15 45H175"/></g>`
  return [window + text(196, 43, 'About me', 29, c.ink, serif, 700) +
    lines(bio, 74, c.text, 196, 21, 27), 155]
}

const capabilityIcons = [
  'M6 1H24V30H6ZM13 26H17M11 5H19',
  'M1 3H30V26H1ZM1 10H30M5 7H8M12 14L9 18L12 22M19 14L22 18L19 22',
  'M12 4Q12 16 1 16Q12 16 12 28Q12 16 24 16Q12 16 12 4ZM24 1V9M20 5H28',
  'M3 1H27V29L21 25L15 29L9 25L3 29ZM8 7H22M8 13H22M8 19H14'
]

function buildList({ c }) {
  let art = heading('What I can build', 41, c) + rule(56, c.line)
  for (const [i, [title, description]] of capabilities.entries()) {
    const x = i % 2 === 0 ? 25 : 390
    const y = 88 + Math.floor(i / 2) * 62
    art += icon(x, y - 15, capabilityIcons[i], c.accent, .84)
    art += text(x + 36, y, title, 22, c.ink, serif, 700)
    art += text(x + 36, y + 24, description, 17, c.text)
  }
  return [art, 193]
}

function honors({ c, draw }) {
  let art = heading('Awards & recognition', 43, c) + draw('wall', 69, 294, 23)
  for (const [i, award] of awards.entries()) {
    const y = 80 + i * 66
    art += text(337, y, award.event, 21, c.ink, serif, 700)
    art += text(337, y + 26, award.result, 20, c.accent)
  }
  return [art, 190]
}

function project({ c, theme, still }, item, index) {
  const src = readFileSync(root + `assets/cafe/still/night/${item.name}.svg`, 'utf8')
  const screen = src.match(/href="(data:image\/webp;base64,[^"]+)"/)?.[1]
  assert(screen, 'Missing screenshot for ' + item.name)
  const image = illustration({ name: item.name, theme, still, screen })
  const x = index % 2 ? 22 : 378
  const start = index === 0 ? 57 : 0
  const title = item.name === 'bu-gwa' ? 'BU GWA Calculator' : item.title
  let art = start ? heading('Selected work', 43, c) : ''
  art += `<svg x="${index % 2 ? 405 : 15}" y="${start+15}" width="340" height="180" viewBox="0 0 340 180" overflow="hidden">${image}</svg>`
  art += text(x, start + 39, title, 29, c.ink, serif, 700)
  art += lines(item.summary, start + 73, c.text, x, 21, 25)
  art += text(x, start + 154, item.tech, 16, c.accent)
  art += text(x, start + 186, item.label + ' ↗', 20, c.ink, sans, 700)
  return [art, start + 210]
}

// Six hand-drawn chapter marks for the menu, in the same order as the skill groups.
const menuIcons = [
  'M9 7L2 14L9 21M22 7L29 14L22 21M18 2L13 26',
  'M1 8L16 1L31 8L16 15ZM1 14L16 21L31 14M1 20L16 27L31 20',
  'M2 7a14 5 0 1 1 28 0a14 5 0 1 1 -28 0v15a14 5 0 0 0 28 0V7M2 15a14 5 0 0 0 28 0',
  'M2 5H30V26H2ZM3 10H29M7 14L11 18L7 22M15 22H22',
  'M3 25L6 17L22 1L29 8L13 24L3 26ZM6 17L13 24M18 5L25 12M19 26H30',
  'M11 1H21V9H11ZM16 9V15M6 20V15H26V20M1 20H11V28H1ZM21 20H31V28H21Z'
]

function menu({ c }) {
  let art = heading('Tech stack & tools', 42, c)
  const labels = ['Languages', 'Frameworks', 'Backend & cloud', 'AI & dev tools', 'Design', 'Systems']
  let y = 66
  for (const [i, [, ...copy]] of skills.entries()) {
    art += rule(y - 7, c.line) + icon(margin, y + 5, menuIcons[i], c.accent, .8)
    art += text(69, y + 25, labels[i], 20, c.ink, serif, 700)
    art += lines(copy, y + 14, c.text, 262, 18, 21)
    y += 12 + copy.length * 21
  }
  return [art, y + 4]
}

// Each illustration links as one unit. Embedded SVG links do not work in an img.
const sections = [
  ['hero', 'Allen Del Valle · Software engineer · Mobile, web and AI.', links.Portfolio, ({ draw }) => ['<svg width="760" height="320" overflow="hidden">' + draw('hero', -22) + '</svg>', 320]],
  ['about', 'About me. ' + bio.join(' '), '', about],
  ['build', 'What I can build. ' + capabilities.flat().join(' · '), '', buildList],
  ['wall', awards.map(a => a.event + ' — ' + a.result).join('. '), '', honors],
  ...projects.map((p, i) => [p.name, [p.title, ...p.lines, p.tech, p.label].join(' '), p.url, ctx => project(ctx, p, i)]),
  ['shelf', 'Tech stack & tools. ' + skills.flat().join(' · '), '', menu],
  ['station', 'GitHub statistics. ' + totals + '. ' + languages, links.GitHub, ctx => [station({ ...ctx, stats }), 240]],
  ['closing', 'Get in touch with Allen at ' + links.Email.slice(7), links.Email, ctx => [crossing({ ...ctx, email: links.Email.slice(7) }), 140]]
]

function renderSection([name, alt, , render], theme, still) {
  const c = palette[theme]
  const draw = (key, ...bounds) => scene(key, theme, still, ...bounds)
  const [body, height] = render({ c, draw, still, theme })
  const folder = (still ? 'still/' : '') + theme
  emit(`assets/profile/${folder}/${name}.svg`, svg(alt, body, width, height, c.paper))
}

function renderControls(theme) {
  const c = palette[theme]
  const paths = {
    Portfolio: 'M1 8H29V26H1ZM10 8V3H20V8M1 15H29M15 14V18',
    GitHub: 'M4 5H26V25H4ZM12 11L8 15L12 19M18 11L22 15L18 19',
    LinkedIn: 'M4 3H27V26H4ZM10 13V21M10 8V9M15 21V13M15 16Q21 10 21 16V21',
    Facebook: 'M3 3H27V27H3ZM14 26V12Q14 7 20 8M10 16H20',
    Email: 'M1 5H29V25H1ZM1 5L15 17L29 5'
  }
  for (const [name, path] of Object.entries(paths)) {
    const body = icon(11, 19, path, c.accent, .82) + text(91, 39, name, 21, c.ink, sans, 600, 'middle')
    emit(`assets/profile/${theme}/${name.toLowerCase()}.svg`, svg(name, body, 152, 62, c.paper))
  }

}

function image(key, alt, url, still, size = '100%', animated = false) {
  const path = './assets/profile/'
  const src = (theme, frozen) => path + (frozen ? 'still/' : '') + theme + '/' + key + '.svg'
  const source = (media, file) => `<source media="${media}" srcset="${file}">`
  const light = '(prefers-color-scheme: light)'
  const reduce = '(prefers-reduced-motion: reduce)'
  let html = '<picture>'
  if (animated && !still) {
    html += source(reduce + ' and ' + light, src('morning', true))
    html += source(reduce, src('night', true))
  }
  html += source(light, src('morning', still))
  html += `<img src="${src('night', still)}" width="${size}" alt="${escape(alt)}"></picture>`
  return url ? `<a href="${url}">${html}</a>` : html
}

const link = (name, url) => `[${name}](${url})`
function transcript() {
  const parts = [
    '<details>\n<summary>Read as text · Full tech stacks and awards</summary>',
    '## Allen Del Valle · Software engineer', '### About me', bio.join(' '),
    '### What I can build', ...capabilities.map(([title, copy]) => '**' + title + '** · ' + copy),
    Object.entries(links).map(([name, url]) => link(name, url)).join(' · '),
    '### Awards & recognition'
  ]
  for (const a of awards) {
    parts.push('**' + a.event + ' · ' + a.result + '**', a.lines.join(' '))
    if (a.honors) parts.push(a.honors + '.')
  }
  parts.push('### Selected work')
  for (const p of projects) parts.push('**' + link(p.title, p.url) + '**', p.lines.join(' '), p.full)
  parts.push('### Tech stack & tools')
  for (const [title, ...rows] of skills) parts.push('**' + title + '** · ' + rows.join(' · '))
  parts.push('### GitHub statistics', totals, languages, link('Get in touch', links.Email), '</details>')
  return parts.join('\n\n')
}

function page(still) {
  const nav = Object.entries(links).map(([label, url]) =>
    image(label.toLowerCase(), label, url, false, '16.5%')).join(' ')
  const panels = sections.map(([key, alt, url]) => image(key, alt, url, still, '760', true))
  panels.splice(1, 0, nav)
  return [
    '<!-- Generated with node scripts/build.mjs. Edit scripts/content.mjs for profile copy. -->',
    ...panels.map(panel => '<p align="center">' + panel + '</p>'),
    transcript()
  ].join('\n\n') + '\n'
}

for (const theme of Object.keys(palette)) {
  renderControls(theme)
  for (const section of sections) {
    for (const still of [false, true]) renderSection(section, theme, still)
  }
}
emit('README.md', page(false))
emit('README-still.md', page(true))
console.log(check ? 'Both profiles and all SVGs match their sources.' : 'Built both profiles.')
