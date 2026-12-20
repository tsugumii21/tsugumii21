// Run node scripts/build.mjs to regenerate both views and their SVGs.
// Run node scripts/build.mjs --check to detect drift without writing files.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

import { awards, bio, links, projects, skills } from './content.mjs'
import { animate } from './motion.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const check = process.argv.includes('--check')
const palette = {
  night: { paper: '#101727', ink: '#fff0cc', text: '#e2e6ef', accent: '#ffc47e', line: '#394258', board: '#163237' },
  morning: { paper: '#fff3d9', ink: '#19253a', text: '#28364a', accent: '#903c20', line: '#d4ba98', board: '#f4e2bf' }
}
const width = 760
const margin = 36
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
<rect width="${w}" height="${h}" fill="${bg}"/>
${art}
</svg>
`
}

function scene(name, theme, still, y = 0) {
  const original = readFileSync(root + `assets/cafe/still/${theme}/${name}.svg`, 'utf8')
  const height = Number(original.match(/viewBox="0 0 1000 (\d+)"/)[1])
  const body = original.slice(original.indexOf('>') + 1, original.lastIndexOf('</svg>'))
  const drawing = still ? body : animate(name, body)
  // Preserve the original crop. Some scene geometry extends past the window.
  return `<svg y="${y}" width="${width}" height="${height * width / 1000}" viewBox="0 0 1000 ${height}" overflow="hidden" font-family="Segoe UI, sans-serif">${drawing}</svg>`
}

function heading(title, y, c) {
  const sprig = 'M0 27Q12 9 30 4M9 16Q3 3 15 0Q19 11 9 16M14 12Q28 8 30 17Q19 22 14 12M20 7Q29 -4 36 0Q32 10 20 7'
  return text(margin, y, title, 46, c.ink, serif) + icon(677, y - 31, sprig, c.accent, 1.14)
}

function intro(ctx) {
  const { c, draw } = ctx
  return [draw('hero') + heading('From the window seat', 483, c) +
    lines(bio, 535, c.text) + rule(643, c.line), 644]
}

function honors({ c, draw }) {
  let art = heading('Awards & recognition', 73, c) + draw('wall', 110)
  for (const [i, award] of awards.entries()) {
    const y = i === 0 ? 416 : 671
    art += text(margin, y, award.event, 35, c.ink, serif, 700)
    art += text(margin, y + 44, award.result, 27, c.accent, sans, 700)
    art += lines(award.lines, y + 91, c.text)
  }
  return [art + rule(621, c.line), 850]
}

function project({ c, draw }, item, index) {
  const start = index === 0 ? 110 : 0
  const y = start + 405
  let art = (start ? heading('Selected work', 72, c) : '') + draw(item.name, start)
  art += text(margin, y - 4, String(index + 1).padStart(2, '0'), 25, c.accent, sans, 700)
  const titleSize = item.title.length > 24 ? 36 : 42
  art += text(95, y, item.title, titleSize, c.ink, serif, 700)
  art += lines(item.lines, y + 53, c.text)
  art += text(margin, y + 175, item.tech, 24, c.accent)
  art += rule(y + 206, c.line)
  art += text(margin, y + 257, item.label, 27, c.ink, sans, 700)
  art += icon(edge - 32, y + 231, 'M0 22L22 0M3 0H22V19', c.accent, 1.25)
  return [art, y + 289]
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

function menu({ c, draw }) {
  let art = draw('shelf') + heading('Tech stack & tools', 185, c)
  let y = 234
  for (const [i, [title, ...copy]] of skills.entries()) {
    if (i) art += rule(y - 30, c.line)
    art += icon(margin, y + 1, menuIcons[i], c.accent, 1.42)
    art += text(107, y + 30, title, 32, c.ink, serif, 700)
    art += lines(copy, y + 74, c.text, 107, 25, 34)
    y += 102 + copy.length * 34
  }
  art += rule(y - 31, c.line) + heading('GitHub statistics', y + 43, c)
  return [art, y + 80]
}

function contact({ c, draw }) {
  const envelope = 'M0 0H76V49H0ZM0 1L38 30L76 1M1 48L26 22M75 48L50 22'
  let art = draw('closing') + heading('Thanks for stopping by.', 419, c)
  art += `<rect x="36" y="458" width="688" height="149" rx="9" fill="${c.board}" stroke="${c.line}" stroke-width="2"/>`
  art += icon(69, 503, envelope, c.accent, 1.17)
  art += text(196, 522, 'Get in touch', 39, c.ink, serif, 700)
  art += text(196, 565, links.Email.slice(7), 26, c.text)
  art += icon(660, 496, 'M0 22L22 0M3 0H22V19', c.accent, 1.2)
  return [art, 647]
}

// Each illustration links as one unit. Embedded SVG links do not work in an img.
const sections = [
  ['hero', 'Allen Del Valle · Software engineer · Mobile, web and AI. ' + bio.join(' '), links.Portfolio, intro],
  ['wall', awards.map(a => a.event + ' — ' + a.result).join('. '), '', honors],
  ...projects.map((p, i) => [p.name, [p.title, ...p.lines, p.tech, p.label].join(' '), p.url, ctx => project(ctx, p, i)]),
  ['shelf', 'Tech stack & tools. ' + skills.flat().join(' · ') + '. GitHub statistics.', '', menu],
  ['closing', 'Get in touch with Allen at ' + links.Email.slice(7), links.Email, contact]
]

function renderSection([name, alt, , render], theme, still) {
  const c = palette[theme]
  const draw = (key, y) => scene(key, theme, still, y)
  const [body, height] = render({ c, draw })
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
    const body = icon(55, 21, path, c.accent, 1.4) + text(76, 91, name, 25, c.ink, sans, 600, 'middle')
    emit(`assets/profile/${theme}/${name.toLowerCase()}.svg`, svg(name, body, 152, 119, c.paper))
  }
  for (const state of ['on', 'off']) {
    const path = state === 'on' ? 'M7 4L25 15L7 26Z' : 'M10 4V25M20 4V25'
    const label = 'Turn motion ' + state
    const body = icon(18, 12, path, c.accent) + text(62, 35, label, 23, c.ink)
    emit(`assets/profile/${theme}/${state}.svg`, svg(label, body, 240, 54, c.paper))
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

function statCard(kind, alt) {
  const host = 'https://github-readme-stats-dun-rho-69.vercel.app/api'
  const route = kind === 'stats' ? '' : '/top-langs/'
  const options = kind === 'stats'
    ? 'show_icons=true&count_private=false&hide_rank=true&custom_title=GitHub%20Stats&card_width=400'
    : 'layout=compact&card_width=350&custom_title=Top%20Languages'
  function url(light) {
    const [bg, fg, icon] = light ? ['F5F2EB', '101010', 'BE3020'] : ['101727', 'F3E8D5', 'F2B56B']
    const colors = `bg_color=${bg}&text_color=${fg}&title_color=${fg}&icon_color=${icon}`
    return escape(`${host}${route}?username=tsugumii21&${colors}&hide_border=true&border_radius=0&disable_animations=true&${options}`)
  }
  return `<picture><source media="(prefers-color-scheme: light)" srcset="${url(true)}"><img src="${url(false)}" alt="${alt}"></picture>`
}

const link = (name, url) => `[${name}](${url})`
function transcript() {
  const parts = [
    '<details>\n<summary>Read as text · Full tech stacks and awards</summary>',
    '## Allen Del Valle · Software engineer', bio.join(' '),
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
  parts.push(link('Get in touch', links.Email), '</details>')
  return parts.join('\n\n')
}

function page(still) {
  const toggle = still ? 'on' : 'off'
  const destination = still ? './README.md' : './README-still.md'
  const control = image(toggle, 'Turn motion ' + toggle, destination, false, '155')
  const nav = Object.entries(links).map(([label, url]) =>
    image(label.toLowerCase(), label, url, false, '19.95%')).join('')
  const panels = sections.map(([key, alt, url]) => image(key, alt, url, still, '100%', true))
  const stats = [statCard('stats', 'Allen’s GitHub statistics'), statCard('languages', 'Allen’s top programming languages')]
  const footer = panels.pop()
  panels.splice(1, 0, nav)
  return [
    '<!-- Generated with node scripts/build.mjs. Edit scripts/content.mjs for profile copy. -->',
    '<p align="right">' + control + '</p>',
    '<p align="center">\n' + panels.join('<br>\n') + '\n</p>',
    '<p align="center">' + stats.join(' ') + '</p>',
    footer, transcript()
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
