// Run node scripts/build.mjs to regenerate both views and their SVGs.
// Run node scripts/build.mjs --check to detect drift without writing files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

import { availability, contacts, invitation, awards, bio, capabilities, links, projects, skills } from './content.mjs'
import { medals } from './awards.mjs'
import { buildList } from './capabilities.mjs'
import { activity, languageMenu, languageShares } from './receipt.mjs'
import { menu, contact } from './shelves.mjs'
import { bayview, crossing } from './station.mjs'
import { illustration } from './scenes.mjs'
import { animate } from './motion.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
// SVG images are isolated documents, so each carries its own licensed font data.
const fontFaces = [
  ['Newsreader', 500, 'newsreader-500'],
  ['DM Sans', 400, 'dm-sans-400'],
  ['DM Sans', 700, 'dm-sans-700']
].map(([family, weight, file]) => {
  const bytes = readFileSync(root + 'assets/fonts/' + file + '.woff2').toString('base64')
  return `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${bytes}) format("woff2")}`
}).join('')
const typography = `<style>${fontFaces}
text{font-family:"DM Sans",sans-serif}
text[font-family*="Georgia"],text[font-family*="Newsreader"]{font-family:Newsreader,serif;font-weight:500}
</style>`
const stats = JSON.parse(readFileSync(root + 'scripts/stats.json', 'utf8'))
const totals = ['Stars · ' + stats.stars, 'Commits last year · ' + stats.commits, 'Pull requests · ' + stats.prs,
  'Issues · ' + stats.issues, 'Repositories contributed to last year · ' + stats.contributed].join(' / ')
const languages = languageShares(stats.languages).map(row => row.name + ' ' + row.percent + '%').join(' · ')
const check = process.argv.includes('--check')
const palette = {
  night: { paper: '#101c2c', ink: '#f8edd7', text: '#d0dae6', accent: '#ffc382', line: '#314055', teal: '#68ada6' },
  morning: { paper: '#fff5e3', ink: '#16283b', text: '#324659', accent: '#90401c', line: '#dec8a9', teal: '#246e68' }
}
const width = 760
const margin = 30
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const serif = 'Georgia, "Times New Roman", serif'
const sans = 'Arial, Helvetica, sans-serif'

function emit(path, data) {
  const file = root + path
  if (check) {
    assert(readFileSync(file, 'utf8').replaceAll('\r\n', '\n') === data, path + ' needs rebuilding')
    return
  }
  if (existsSync(file) && readFileSync(file, 'utf8').replaceAll('\r\n', '\n') === data) return
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, data)
}

function text(x, y, value, size, color, font = sans, weight = 400, anchor = 'start') {
  return `<text x="${x}" y="${y}" font-family='${font}' font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${escape(value)}</text>`
}

function lines(copy, y, color, x = margin, size = 27, step = 36) {
  return copy.map((line, i) => text(x, y + i * step, line, size, color)).join('\n')
}

function svg(label, art, w, h, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escape(label)}">
${typography}<rect width="${w}" height="${h}" rx="16" fill="${bg}"/>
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

function screenshot(name) {
  // Desktop BU GWA uses the original light capture in both themes.
  const src = readFileSync(root + `assets/cafe/still/night/${name}.svg`, 'utf8')
  const screen = src.match(/href="(data:image\/webp;base64,[^"]+)"/)?.[1]
  assert(screen, 'Missing screenshot for ' + name)
  return screen
}

function project({ c, theme, still, mobile }, item, index) {
  const screen = screenshot(item.name)
  const image = illustration({ name: item.name, theme, still, screen })
  const x = mobile ? 15 : index % 2 ? 22 : 378
  const start = index === 0 ? (mobile ? 46 : 57) : 0
  const title = item.name === 'bu-gwa' ? 'BU GWA Calculator' : item.title
  const top = mobile ? start + 191 : start
  let art = start ? text(mobile ? 15 : 24, start - 12, 'Selected work', mobile ? 24 : 30, c.ink, serif, 700) : ''
  const left = mobile ? 14 : index % 2 ? 405 : 15
  const w = mobile ? 332 : 340
  const h = mobile ? 176 : 180
  const rows = wrap(item.summary, mobile ? 40 : 44)
  const techY = top + 74 + rows.length * 23
  const imageY = mobile ? start + 15 : Math.round((techY + 53 + start - h) / 2)
  art += `<clipPath id="frame"><rect x="${left}" y="${imageY}" width="${w}" height="${h}" rx="8"/></clipPath>
    <g clip-path="url(#frame)"><svg x="${left}" y="${imageY}" width="${w}" height="${h}"
      viewBox="0 0 340 180" overflow="hidden">${image}</svg></g>`
  art += text(x, top + 36, title, 24, c.ink, serif, 700)
  art += lines(rows, top + 64, c.text, x, 16, 23)
  art += text(x, techY, item.tech, 14, c.accent)
  art += text(x, techY + 31, item.label + ' ↗', 16, c.accent, sans, 700)
  return [art, Math.max(start + 210, techY + 53)]
}

function connect({ mobile, c }) {
  const x = mobile ? 180 : 380
  const rule = (a, b) => `<path d="M${a} 23H${b}" stroke="${c.line}"/>`
  return [rule(15, x - 112) + rule(x + 112, x * 2 - 15) +
    text(x, 30, 'Connect with me', 23, c.ink, serif, 700, 'middle'), 46]
}

// Each illustration links as one unit. Embedded SVG links do not work in an img.
const sections = [
  ['hero', 'Allen P. Del Valle · Full-stack web and mobile developer · AI enthusiast.', links.Portfolio, ({ draw }) => ['<svg width="760" height="320" overflow="hidden">' + draw('hero', -22) + '</svg>', 320]],
  ['about', 'About me. ' + bio.join(' '), '', about],
  ['connect', 'Connect with me', '', connect],
  ...projects.map((p, i) => [p.name, [p.title, p.summary, p.detail, p.full, p.label].join(' '), p.url, ctx => project(ctx, p, i)]),
  ['wall', awards.map(a => a.project + ' — ' + a.event + ' — ' + a.caption.join(' · ') + '. ' + a.lines.join(' ') + (a.honors ? ' ' + a.honors : '')).join('. '), '', honors],
  ['build', 'What I can build. ' + capabilities.flat().join(' · '), '', buildList],
  ['station', 'GitHub activity. ' + totals, links.GitHub, ctx => activity({ ...ctx, stats })],
  ['languages', 'Programming languages. ' + languages, links.GitHub, ctx => languageMenu({ ...ctx, stats })],
  ['shelf', 'Tech stack & tools. ' + skills.flat().join(' · '), '', menu],
  ['closing', invitation + ' ' + availability + ' Get in touch with Allen P. Del Valle at ' + links.Email.slice(7), links.Email, ctx => crossing({ ...ctx, availability, email: links.Email.slice(7) })]
]

function renderSection([name, alt, , render], theme, still, mobile = false) {
  const c = palette[theme]
  const draw = (key, ...bounds) => scene(key, theme, still, ...bounds)
  const [body, height] = render({ c, draw, still, theme, mobile, text, wrap, lines })
  const folder = (still ? 'still/' : '') + theme + (mobile ? '-mobile' : '')
  emit(`assets/profile/${folder}/${name}.svg`, svg(alt, body, mobile ? 360 : width, height, c.paper))

  if (name === 'closing') {
    const full = mobile ? 360 : width
    // Split between stacked actions so both linked images share the profile width.
    const split = mobile ? 383 : 181
    const panel = svg(alt, body, full, height, c.paper)
    for (const [key, y, span] of [['email', 0, split], ['portfolio', split, height-split]]) {
      const slice = panel.replace(`viewBox="0 0 ${full} ${height}"`, `width="${full}" height="${span}" viewBox="0 ${y} ${full} ${span}"`)
      emit(`assets/profile/${folder}/closing-row-${key}.svg`, slice)
    }
  }
}

function renderControls(theme) {
  const c = palette[theme]
  for (const [name, handle] of contacts) {
    for (const still of [true, false]) {
      const body = contact(name, handle, c, still, text)
      const folder = (still ? 'still/' : '') + theme
      emit(`assets/profile/${folder}/${name.toLowerCase()}.svg`, svg(name, body, 152, 48, c.paper))
    }
  }
}

function image(key, alt, url, still, size = '100%', responsive = true) {
  const path = './assets/profile/'
  const src = (theme, frozen, phone = false) =>
    path + (frozen ? 'still/' : '') + theme + (phone ? '-mobile' : '') + '/' + key + '.svg'
  const variants = responsive && key !== 'hero' ? [true, false] : [false]
  let html = '<picture>'
  for (const phone of variants) {
    for (const frozen of !still ? [true, false] : [still]) {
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
  const cards = contacts.map(([name, handle]) =>
    image(name.toLowerCase(), name, links[name], still, '144', false))
  const panels = sections.map(([key, alt, url]) => key === 'closing'
    ? image('closing-row-email', alt, links.Email, still, String(width)) + '<br>' + image('closing-row-portfolio', 'Visit Allen P. Del Valle’s portfolio', links.Portfolio, still, String(width))
    : image(key, alt, url, still, '760'))
  const afterHeading = sections.findIndex(([name]) => name === 'connect') + 1
  panels.splice(afterHeading, 0, cards.join(' '))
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
