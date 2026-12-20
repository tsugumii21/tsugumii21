// Run node scripts/build.mjs to regenerate both views and their SVGs.
// Run node scripts/build.mjs --check to detect drift without writing files.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

import { availability, awards, bio, capabilities, links, projects, skills } from './content.mjs'
import { medals } from './awards.mjs'
import { station, bayview, crossing } from './station.mjs'
import { illustration } from './scenes.mjs'
import { animate } from './motion.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const stats = JSON.parse(readFileSync(root + 'scripts/stats.json', 'utf8'))
const totals = ['Stars · ' + stats.stars, 'Commits last year · ' + stats.commits, 'Pull requests · ' + stats.prs,
  'Issues · ' + stats.issues, 'Repositories contributed to last year · ' + stats.contributed].join(' / ')
const languages = stats.languages.map(row => row.name + ' ' + row.percent + '%').join(' · ')
const check = process.argv.includes('--check')
const palette = {
  night: { paper: '#101c2c', ink: '#f8edd7', text: '#d0dae6', accent: '#ffc382', line: '#314055', teal: '#68ada6' },
  morning: { paper: '#fff5e3', ink: '#16283b', text: '#324659', accent: '#90401c', line: '#dec8a9', teal: '#246e68' }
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
<clipPath id="panel"><rect width="${w}" height="${h}" rx="14"/></clipPath>
<g clip-path="url(#panel)">${art}</g>
</svg>
`
}

function scene(name, theme, still, y = 0, w = width, x = 0) {
  const original = readFileSync(root + `assets/cafe/still/${theme}/${name}.svg`, 'utf8')
    .replace('Software engineer', 'Full-stack developer').replace('y="221" font-size="29"', 'y="221" font-size="25"')
    .replace('Mobile · Web · AI', 'Mobile · Web · AI enthusiast').replace('y="249" font-size="24"', 'y="249" font-size="20"')
  const height = Number(original.match(/viewBox="0 0 1000 (\d+)"/)[1])
  const body = original.slice(original.indexOf('>') + 1, original.lastIndexOf('</svg>'))
  const drawing = still ? body : animate(name, body)
  // Preserve the original crop. Some scene geometry extends past the window.
  return `<svg x="${x}" y="${y}" width="${w}" height="${height * w / 1000}" viewBox="0 0 1000 ${height}" overflow="hidden" font-family="Segoe UI, sans-serif">${drawing}</svg>`
}

function heading(title, y, c) {
  return text(margin, y, title, 30, c.ink, serif, 700)
}

function wrap(copy, limit) {
  const rows = ['']
  for (const word of copy.split(' ')) {
    const next = (rows.at(-1) + ' ' + word).trim()
    if (next.length <= limit) rows[rows.length - 1] = next
    else rows.push(word)
  }
  return rows
}

function about({ c, mobile, theme, still }) {
  const [x, y, w, h] = mobile ? [14, 14, 332, 128] : [20, 18, 196, 172]
  const window = `<clipPath id="bay"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>
  <g clip-path="url(#bay)"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 305 198"
    preserveAspectRatio="xMidYMid slice" overflow="hidden">${bayview({ theme, still })}</svg></g>`
  const start = mobile ? 16 : 238
  let art = window + text(start, mobile ? 178 : 49, 'About me', mobile ? 24 : 30, c.ink, serif, 700)
  let lineY = mobile ? 207 : 78
  for (const paragraph of bio) {
    const rows = wrap(paragraph, mobile ? 42 : 54)
    art += lines(rows, lineY, c.text, start, mobile ? 15 : 16, 22)
    lineY += rows.length * 22 + 7
  }
  return [art, Math.max(mobile ? 0 : 208, lineY - 4)]
}

const capabilityIcons = [
'<rect x="9" y="2" width="21" height="34" rx="4"/><path d="M16 31h7M16 6h6M13 14h13M13 19h9"/>',
'<rect x="2" y="5" width="34" height="26" rx="3"/><path d="M2 12h34M8 8h1M13 8h1M13 17l-4 4 4 4M25 17l4 4-4 4M20 16l-3 10"/>',
'<path d="M18 3Q17 18 3 19Q17 20 18 35Q19 20 33 19Q19 18 18 3ZM31 1V11M26 6H36"/>',
'<ellipse cx="19" cy="8" rx="15" ry="5"/><path d="M4 8v22c0 7 30 7 30 0V8M4 18c0 7 30 7 30 0"/>']

function buildList({ c, mobile }) {
  let art = text(mobile ? 16 : 24, mobile ? 37 : 46, 'What I can build', mobile ? 24 : 30, c.ink, serif, 700)
  for (const [i, [title, description, examples]] of capabilities.entries()) {
    const x = mobile ? 16 : 24 + i % 2 * 366
    const y = mobile ? 53 + i * 114 : 65 + Math.floor(i / 2) * 123
    const color = i % 2 ? c.teal : c.accent
    art += `<path d="M${x} ${y}h${mobile ? 328 : 345}" stroke="${c.line}"/>
      <g transform="translate(${x} ${y+16})" fill="none" stroke="${color}" stroke-width="2"
      stroke-linejoin="round" stroke-linecap="round">${capabilityIcons[i]}</g>`
    art += text(x + 54, y + 32, title, 20, c.ink, serif, 700)
    art += lines(wrap(description, 36), y + 57, c.text, x + 54, 15, 20)
    art += text(x + 54, y + 100, examples, 14, c.accent, sans, 600)
  }
  return [art, mobile ? 514 : 309]
}

function honors({ c, mobile }) {
  const w = mobile ? 360 : width
  const y = mobile ? 96 : 202
  let art = `<svg width="${w}" height="${y}" viewBox="0 0 760 202">${medals}</svg>
    <path d="M${w/2} ${y+13}v${mobile ? 92 : 104}" stroke="${c.line}"/>`
  for (const [i, award] of awards.entries()) {
    const x = (i + .5) * w / 2
    const center = (dy, copy, size, color, font, weight) =>
      text(x, y + dy, copy, size, color, font, weight, 'middle')
    art += center(26, award.project, mobile ? 13 : 15, c.accent, sans, 600)
    art += center(51, award.short, mobile ? 13 : 20, c.ink, serif, 700)
    art += center(76, award.caption[0], mobile ? 11.5 : 16, c.text)
    art += center(97, award.caption[1], mobile ? 13 : 16, c.text)
  }
  return [art, y + (mobile ? 116 : 124)]
}

function screenshot(name, theme, mobile) {
  if (mobile && ['bu-gwa', 'saro'].includes(name)) {
    const file = name === 'saro' ? name : name + '-' + theme
    return 'data:image/webp;base64,' + readFileSync(root + 'assets/screens/' + file + '.webp').toString('base64')
  }
  // Desktop BU GWA uses the original light capture in both themes.
  const src = readFileSync(root + `assets/cafe/still/night/${name}.svg`, 'utf8')
  const screen = src.match(/href="(data:image\/webp;base64,[^"]+)"/)?.[1]
  assert(screen, 'Missing screenshot for ' + name)
  return screen
}

function project({ c, theme, still, mobile }, item, index) {
  const screen = screenshot(item.name, theme, mobile)
  const image = illustration({ name: item.name, theme, still, screen, mobile })
  const x = mobile ? 15 : index % 2 ? 22 : 378
  const start = index === 0 ? (mobile ? 46 : 57) : 0
  const title = item.name === 'bu-gwa' ? 'BU GWA Calculator' : item.title
  const top = mobile ? start + 191 : start
  let art = start ? text(mobile ? 15 : 24, start - 12, 'Selected work', mobile ? 24 : 30, c.ink, serif, 700) : ''
  const left = mobile ? 14 : index % 2 ? 405 : 15
  const w = mobile ? 332 : 340
  const h = mobile ? 176 : 180
  art += `<clipPath id="frame"><rect x="${left}" y="${start+15}" width="${w}" height="${h}" rx="8"/></clipPath>
    <g clip-path="url(#frame)"><svg x="${left}" y="${start+15}" width="${w}" height="${h}"
      viewBox="0 0 340 180" overflow="hidden">${image}</svg></g>`
  art += text(x, top + 36, title, 24, c.ink, serif, 700)
  const rows = wrap(item.summary.join(' '), mobile ? 41 : 43)
  art += lines(rows, top + 64, c.text, x, 16, 23)
  const techY = top + 74 + rows.length * 23
  art += text(x, techY, item.tech, 14, c.accent)
  art += text(x, techY + 31, item.label + ' ↗', 16, c.accent, sans, 700)
  return [art, Math.max(start + 210, techY + 53)]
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

function menu({ c, mobile }) {
  if (mobile) return phoneMenu(c)
  let art = heading('Tech stack & tools', 42, c)
  const labels = ['Languages', 'Frameworks', 'Backend & cloud', 'AI & dev tools', 'Design', 'Systems']
  let y = 66
  for (const [i, [, ...copy]] of skills.entries()) {
    art += rule(y - 7, c.line) + icon(margin, y + 5, menuIcons[i], c.accent, .8)
    art += text(69, y + 25, labels[i], 20, c.ink, serif, 700)
    art += lines(copy, y + 14, c.text, 262, 18, 21)
    y += Math.max(49, 18 + copy.length * 21)
  }
  return [art, y + 4]
}

function phoneMenu(c) {
  let art = text(16, 38, 'Tech stack & tools', 24, c.ink, serif, 700)
  let y = 54
  const labels = ['Languages', 'Frameworks', 'Backend & cloud', 'AI & development', 'Design', 'Systems']
  for (const [i, [, ...copy]] of skills.entries()) {
    const rows = copy
    art += `<path d="M16 ${y}h328" stroke="${c.line}"/>`
    art += text(16, y + 25, labels[i], 17, c.ink, serif, 700) + lines(rows, y + 49, c.text, 16, 14, 21)
    y += 42 + 21 * rows.length
  }
  return [art, y + 6]
}

// Each illustration links as one unit. Embedded SVG links do not work in an img.
const sections = [
  ['hero', 'Allen Del Valle · Full-stack web and mobile developer · AI enthusiast.', links.Portfolio, ({ draw }) => ['<svg width="760" height="320" overflow="hidden">' + draw('hero', -22) + '</svg>', 320]],
  ['about', 'About me. ' + bio.join(' '), '', about],
  ['build', 'What I can build. ' + capabilities.flat().join(' · '), '', buildList],
  ['wall', awards.map(a => a.project + ' — ' + a.event + ' — ' + a.caption.join(' · ') + '. ' + a.lines.join(' ') + (a.honors ? ' ' + a.honors : '')).join('. '), '', honors],
  ...projects.map((p, i) => [p.name, [p.title, ...p.lines, p.full, p.label].join(' '), p.url, ctx => project(ctx, p, i)]),
  ['shelf', 'Tech stack & tools. ' + skills.flat().join(' · '), '', menu],
  ['station', 'GitHub statistics. ' + totals + '. ' + languages, links.GitHub, ctx => station({ ...ctx, stats })],
  ['closing', availability + ' Get in touch with Allen at ' + links.Email.slice(7), links.Email, ctx => crossing({ ...ctx, availability, email: links.Email.slice(7) })]
]

function renderSection([name, alt, , render], theme, still, mobile = false) {
  const c = palette[theme]
  const draw = (key, ...bounds) => scene(key, theme, still, ...bounds)
  const [body, height] = render({ c, draw, still, theme, mobile })
  const folder = (still ? 'still/' : '') + theme + (mobile ? '-mobile' : '')
  emit(`assets/profile/${folder}/${name}.svg`, svg(alt, body, mobile ? 360 : width, height, c.paper))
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
  const src = (theme, frozen, phone = false) =>
    path + (frozen ? 'still/' : '') + theme + (phone ? '-mobile' : '') + '/' + key + '.svg'
  const variants = animated && key !== 'hero' ? [true, false] : [false]
  let html = '<picture>'
  for (const phone of variants) {
    for (const frozen of animated && !still ? [true, false] : [still]) {
      for (const theme of ['morning', 'night']) {
        const conditions = [
          phone && '(max-width: 767px)',
          frozen && !still && '(prefers-reduced-motion: reduce)',
          theme === 'morning' && '(prefers-color-scheme: light)'
        ].filter(Boolean)
        if (conditions.length) html += `<source media="${conditions.join(' and ')}" srcset="${src(theme, frozen, phone)}">`
      }
    }
  }
  html += `<img src="${src('night', still)}" width="${size}" alt="${escape(alt)}"></picture>`
  return url ? `<a href="${url}">${html}</a>` : html
}

function page(still) {
  const nav = Object.entries(links).map(([label, url]) =>
    image(label.toLowerCase(), label, url, false, '16.5%')).join(' ')
  const panels = sections.map(([key, alt, url]) => image(key, alt, url, still, '760', true))
  panels.splice(1, 0, nav)
  return [
    '<!-- Generated with node scripts/build.mjs. Edit scripts/content.mjs for profile copy. -->',
    ...panels.map(panel => '<p align="center">' + panel + '</p>')
  ].join('\n\n') + '\n'
}

for (const theme of Object.keys(palette)) {
  renderControls(theme)
  for (const section of sections) {
    for (const still of [false, true]) {
      renderSection(section, theme, still)
      if (section[0] !== 'hero') renderSection(section, theme, still, true)
    }
  }
}
emit('README.md', page(false))
emit('README-still.md', page(true))
console.log(check ? 'Both profiles and all SVGs match their sources.' : 'Built both profiles.')
