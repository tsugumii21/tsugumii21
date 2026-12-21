import { logo } from './icons.mjs'

const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const group = (x, y, art) => `<g transform="translate(${x} ${y})">${art}</g>`
const box = (x, y, w, h, fill, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const text = (x, y, value, size, color, align = 'start', attrs = '') =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${align}" ${attrs}>${value}</text>`
const heading = 'font-family="Georgia, serif" font-weight="bold"'
const motion = (still, css) => still ? '' : `<style>@media(prefers-reduced-motion:no-preference){${css}}</style>`
const gradient = (id, colors, vertical = false) =>
  `<linearGradient id="${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${colors.map((color, i) =>
    `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join('')}</linearGradient>`

const ink = '#182230'
const brass = 'url(#brass)'
const silver = 'url(#steel)'
const light = 'url(#light)'
const materials = `<defs>
${gradient('brass', ['#753731', '#d98548', '#ffe099', '#e09a57', '#ac5641', '#693734', '#e39755'])}
${gradient('steel', ['#435164', '#bed7d5', '#fff3cf', '#969487', '#58606b', '#fff0bd', '#687480'])}
${gradient('board', ['#f6bc71', '#a35332', '#683533'], true)}
<radialGradient id="light"><stop stop-color="#fff6a9"/><stop offset=".22" stop-color="#ffc16a" stop-opacity=".68"/>
<stop offset="1" stop-color="#ff9148" stop-opacity="0"/></radialGradient></defs>`

function pendant(x, y) {
  return group(x, y, `<path d="M0 -60V0" stroke="#673c31" stroke-width="3"/>
    ${box(-5, -5, 10, 15, brass, 3)}${circle(0, 21, 52, light)}${circle(0, 19, 9, '#fff6b6')}
    <path d="M-21 18Q-15 2 0 2T21 18Z" fill="${brass}" stroke="#713835"/>
    <ellipse cy="18" rx="21" ry="3" fill="#ffe593"/>${circle(0, 21, 6, '#fffee0')}`)
}

function wood(width) {
  return box(0, 0, width, 14, 'url(#board)', 2) + box(0, 1, width, 2, '#ffc480') +
    repeat(Math.floor(width / 79), i => group(i * 79, 0,
      '<path d="M2 7q20 2 33 0t39 -1M11 11q17 0 28 -2t23 1" fill="none" stroke="#642b25" opacity=".54"/>'))
}

const brew = `
.needle{animation:pressure 8s ease-in-out infinite}
.pilot{animation:pilot 8s ease-in-out infinite}
.stream{animation:pour 8s linear infinite}
.drink{animation:fillCup 8s linear infinite}
.vapor{animation:steam 8s ease-out infinite backwards}
@keyframes pressure{0%,79%,100%{transform:rotate(-110deg)}19%{transform:rotate(42deg)}26%,54%{transform:rotate(30deg)}}
@keyframes pilot{0%,76%,100%{opacity:.12}10%,57%{opacity:1}}
@keyframes pour{0%,15%,100%{transform:scaleY(0);opacity:0}16%{opacity:1}20%,52%{transform:scaleY(1);opacity:1}56%,99%{opacity:0;transform:scaleY(1)}}
@keyframes fillCup{0%,20%,100%{transform:translateY(34px)}55%,91%{transform:translateY(0)}}
@keyframes steam{0%,52%,100%{opacity:0;transform:translateY(6px)}63%{opacity:.8}88%,99%{opacity:0;transform:translate(3px,-12px)}}`

function gauge() {
  const ticks = repeat(13, i => `<path transform="rotate(${i * 20 - 120})" d="M0 -17v${i % 3 ? 2 : 5}" stroke="${i >= 10 ? '#bb513a' : ink}" stroke-width="1.5"/>`)
  return group(150, 86, circle(0, 2, 25, ink) + circle(0, 0, 24, brass) + circle(0, 0, 21, ink) +
    circle(0, 0, 19, '#fff2d0') + ticks +
    '<path class="needle" d="M-2 4L0 -15L2 4Z" fill="#bc4134"/>' + circle(0, 0, 3, ink) +
    '<path d="M-5 10H5M-3 13H3" stroke="#78503e"/>')
}

function cup() {
  return `<clipPath id="cup"><path d="M116 185H184L179 209Q177 216 168 216H132Q123 216 121 209Z"/></clipPath>
    <ellipse cx="150" cy="222" rx="50" ry="5" fill="${ink}"/>
    <path d="M101 218H199L190 224H110Z" fill="${silver}"/>
    <path d="M181 190C207 178 205 209 178 209" stroke="#f6e3bb" stroke-width="5" fill="none"/>
    <path d="M113 183H187L181 211Q180 219 169 219H131Q120 219 119 211Z" fill="#acd5d4" fill-opacity=".36" stroke="#f5edcd" stroke-width="2"/>
    ${group(150, 153, '<g class="stream"><path d="M-5 0H5L2 62H-2Z" fill="#ab4c1d"/><path d="M-2 0V59" stroke="#ffb143" stroke-width="2"/></g>')}
    <g clip-path="url(#cup)"><g class="drink">${box(115, 189, 70, 30, 'url(#espresso)')}
    <ellipse cx="150" cy="189" rx="35" ry="3" fill="#f9bd60"/><ellipse cx="153" cy="189" rx="23" ry="1.7" fill="#de8137"/></g></g>
    <path d="M122 188L126 207M129 211h7" fill="none" stroke="#fff4d9" stroke-width="3" opacity=".68"/>
    <ellipse cx="150" cy="183" rx="37" ry="2" fill="none" stroke="#fff2cb" stroke-width="2"/>
    <g fill="none" stroke="#fff2cd" stroke-width="2.4" stroke-linecap="round" opacity=".75">
    <path class="vapor" d="M134 180q6 -5 0 -10t0 -11"/>
    <path class="vapor" style="animation-delay:.55s" d="M166 180q-6 -5 0 -9t0 -10"/></g>`
}

function controls() {
  const dial = circle(0, 2, 17, ink) + circle(0, 0, 16, brass) + circle(0, 0, 12, '#273344') +
    '<path d="M-6 -6L-3 -3M-7 6Q0 12 7 6" fill="none" stroke="#ffdc98" stroke-width="2"/>'
  return box(48, 51, 204, 69, ink, 14) + box(50, 52, 200, 63, 'url(#enamel)', 13) +
    '<path d="M56 62Q58 56 66 56H233M51 108H249" fill="none" stroke="#ffe5a1" stroke-width="2"/>' +
    group(77, 84, dial) + group(223, 84, dial) + gauge() +
    repeat(2, i => group(110 + 80 * i, 84, circle(0, 0, 7, ink) + circle(0, 0, 5, i ? '#ff9540' : '#87fcd6') +
      `<g class="pilot">${circle(0, 0, 21, light)}${circle(0, 0, 3, '#fffcd3')}</g>`))
}

function machine() {
  const china = '<path d="M11 0C22 0 21 13 11 12M-14 15H14" fill="none" stroke="#ffeecd" stroke-width="3"/>' +
    '<path d="M-15 -2H15L12 9Q0 17 -12 9Z" fill="#fff2cf"/><path d="M-14 2H14L13 5H-13" fill="#e29049"/>'
  return box(55, 104, 190, 137, ink, 9) + box(69, 112, 162, 114, '#283340') +
    circle(150, 141, 81, light) + repeat(2, i => box(56 + i * 171, 100, 17, 127, brass)) +
    repeat(4, i => group(93 + i * 38, 33, china)) + box(59, 46, 182, 8, silver, 4) +
    box(48, 224, 204, 21, 'url(#enamel)', 5) + box(47, 224, 206, 6, silver, 3) +
    repeat(16, i => box(60 + 11.5 * i, 225, 6, 3, ink, 1)) +
    repeat(2, i => box(59 + i * 155, 245, 27, 6, ink, 2)) +
    '<path d="M229 118L256 147V171L270 195" stroke="#d6d4bd" stroke-width="6" fill="none"/>' +
    box(120, 116, 60, 17, silver, 4) + box(127, 133, 46, 14, brass, 6) + box(142, 146, 16, 9, silver, 3) +
    box(170, 134, 57, 7, silver) + box(210, 130, 94, 15, '#39212a', 7) +
    box(216, 132, 83, 6, '#955139', 3) + box(210, 130, 9, 15, brass) + controls() + cup() +
    '<path d="M301 198C338 185 330 229 306 231" stroke="#b9cac6" stroke-width="5" fill="none"/>' +
    `<path d="M248 184L263 189H303L312 243Q311 253 258 249L260 201Z" fill="${silver}" stroke="${ink}"/>` +
    box(265, 200, 11, 35, '#fff2ce', 4)
}

function counter(day) {
  return `<defs>${gradient('enamel', ['#68ada6', '#266767', '#18434a'], true)}
    ${gradient('espresso', ['#de8c35', '#8c3716', '#38191b'], true)}
    <pattern id="tile" width="58" height="50" patternUnits="userSpaceOnUse">
    <path d="M0 0H58M0 25H58M29 0V25M0 25V50" stroke="${day ? '#fff5dc' : '#778999'}" opacity=".34" stroke-width="2"/></pattern></defs>
    ${box(0, 0, 360, 246, day ? '#91bdb4' : '#23374a')}${box(0, 0, 360, 246, 'url(#tile)')}
    ${pendant(30, 12)}${pendant(311, 35)}${box(0, 241, 360, 31, '#b36740')}
    ${group(0, 270, wood(360))}<ellipse cx="182" cy="250" rx="152" ry="10" fill="#502732" opacity=".66"/>${machine()}`
}

const ledger = [
  ['commits', 'Commits', 'M-11 0H-5M5 0H11M-5 0a5 5 0 1 1 10 0a5 5 0 1 1 -10 0'],
  ['contributed', 'Repos contributed to', 'M8 9V-9H-6Q-9 -9 -9 -6V7Q-9 4 -6 4H8M-9 7Q-9 9 -6 9H8M-4 -5V0'],
  ['prs', 'Pull requests', 'M-6 -5V5M1 -6H4Q7 -6 7 -3V5M4 -9L1 -6L4 -3M-6 -5a2 2 0 1 0 0 -4a2 2 0 1 0 0 4M-6 5a2 2 0 1 0 0 4a2 2 0 1 0 0 -4M7 5a2 2 0 1 0 0 4a2 2 0 1 0 0 -4'],
  ['issues', 'Issues', 'M-9 0a9 9 0 1 1 18 0a9 9 0 1 1 -18 0M-1 0H1'],
  ['stars', 'Stars', 'M0 -10L3 -3L10 -3L5 2L6 9L0 6L-6 9L-5 2L-10 -3L-3 -3Z']
]

/** Keep all five totals legible while the brewing loop runs separately. */
export function activity({ mobile, theme, stats, still, c }) {
  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Manila'
  }).format(new Date(stats.updated))
  const edge = mobile ? 342 : 374
  const left = mobile ? 18 : 26
  const rows = ledger.map(([key, label, path], i) => {
    const value = stats[key].toLocaleString('en-US')
    const y = 77 + 43 * i
    return box(left, y - 27, edge - left, 1, c.line) +
      group(left + 11, y - 6, `<path d="${path}" fill="none" stroke="${c.teal}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`) +
      text(edge, y + 3, value, Math.min(27, 148 / value.length), c.accent, 'end', 'font-weight="bold"') +
      text(left + 35, y, label, mobile ? 17 : 19, c.text)
  }).join('')
  const copy = text(left, 34, 'GitHub statistics', mobile ? 24 : 28, c.ink, 'start', heading) +
    text(edge, 33, date, 14, c.text, 'end') + rows +
    text(left, 284, 'Commits and repo contributions cover the past year.', mobile ? 13 : 14, c.text)
  const scene = group(mobile ? 0 : 400, mobile ? 0 : 10, counter(theme === 'morning'))
  return [materials + motion(still, brew) + scene +
    `<g font-family="Arial,sans-serif" style="font-variant-numeric:tabular-nums">${group(0, mobile ? 286 : 0, copy)}</g>`, mobile ? 590 : 306]
}

const roasts = ['#c16732', '#95402a', '#d38542', '#86452e', '#b75b32', '#8a473b']
const glass = `<defs>
<clipPath id="cavity">${box(-38, 0, 76, 100, '#fff', 7)}</clipPath>
<g id="bean"><ellipse rx="6.5" ry="4" stroke="#451d20" stroke-width="1.4"/>
<path d="M-6 0C-2 -3 2 3 6 0" fill="none" stroke="#512222" stroke-width="1.5"/>
<path d="M-5 -1Q-2 -4 2 -2" stroke="#ffcd75" fill="none" opacity=".8"/></g>
${roasts.map((color, index) => `<pattern id="roast${index}" width="36" height="26" patternUnits="userSpaceOnUse">
${box(0, 0, 36, 26, '#59262a')}
${repeat(5, i => repeat(4, j => `<use href="#bean" fill="${(i + j) % 3 ? color : '#9c4724'}" transform="translate(${i * 12 + j % 2 * 6 - 6} ${j * 8.67}) rotate(${[23, -38, 62][(i + j + index) % 3]})"/>`))}
</pattern>`).join('')}
<g id="lid">${box(-33, -17, 66, 13, brass, 4)}
${box(-35, -22, 70, 12, 'url(#board)', 4)}${box(-33, -21, 66, 2, '#ffcc90', 1)}
<path d="M-30 -14q11 -3 24 -1t34 -1M-20 -12h26" fill="none" stroke="#612929"/></g>
<g id="shine" fill="none" stroke="#fff9dc" stroke-linecap="round">
<path d="M-33 34V10Q-33 4 -27 3M-33 40V46M34 84V55" opacity=".7" stroke-width="3"/>
<path d="M-26 8V72M28 11V90" stroke-width="6" opacity=".16"/>
<path d="M-30 100Q0 103 30 100M-26 -3H26" opacity=".8"/></g></defs>`

const glints = `
.glint{animation:sparkle 8s ease-in-out infinite}
.dust{animation:drift 9s ease-in-out infinite alternate}
@keyframes sparkle{0%,40%,65%,100%{opacity:.1;transform:scale(.4)}52%{opacity:1;transform:scale(1)}}
@keyframes drift{from{opacity:.2}to{opacity:.7;transform:translate(6px,-15px)}}`

function jar({ name, percent }, index, c, day, mobile) {
  const label = name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const fit = name.length > 10 ? 'textLength="99" lengthAdjust="spacingAndGlyphs"' : ''
  // The usable cavity is exactly 100 units tall. Never round up a small share to one whole bean.
  return `<g data-percent="${percent}">
    <ellipse cy="105" rx="49" ry="4" fill="#33151f" opacity=".45"/>
    <path d="M-33 -8H33Q43 -3 43 7V93Q43 106 30 106H-30Q-43 106 -43 93V7Q-43 -3 -33 -8Z"
      fill="${day ? '#9ac6c6' : '#406472'}" fill-opacity=".63" stroke="${day ? '#487279' : '#94c2bf'}" stroke-width="2"/>
    <g clip-path="url(#cavity)">${box(-38, 100 - percent, 76, percent, `url(#roast${index})`)}</g>
    ${repeat(9, i => box(29, 10 + 10 * i, i === 4 ? 9 : 5, 1, '#fff4d3'))}
    <use href="#lid"/><use href="#shine"/>
    ${circle(0, 32, 22, brass)}${circle(0, 32, 20, '#fff6de')}${logo(name, -14, 18, 28)}
    ${group(index % 2 ? 32 : -33, 11, `<path class="glint" style="animation-delay:-${[2, 7, 4, 1, 5, 3][index]}s" d="M0 -9L2 -2L7 0L2 2L0 9L-2 2L-7 0L-2 -2Z" fill="#fffddd"/>`)}
    ${text(0, 144, label, mobile ? 16 : 17, c.ink, 'middle', fit)}
    ${text(0, 170, percent.toFixed(2) + '%', 22, c.accent, 'middle', 'font-weight="bold"')}</g>`
}

/** Center partial rows so each language still occupies one full jar. */
export function jars({ stats, mobile, still, theme, c }) {
  const [width, columns, pitch] = mobile ? [360, 3, 111] : [760, 6, 118]
  const rowHeight = 212
  const rows = Math.ceil(stats.languages.length / columns)
  const art = repeat(rows, row => {
    const start = row * columns
    const items = stats.languages.slice(start, start + columns)
    const shelf = group(12, 105, wood(width - 24))
    const dust = repeat(23, i => circle(19 + i * 71 % (width - 38), i * 41 % 114 - 16, i % 2 + .7, c.accent))
    return group(0, 90 + rowHeight * row, shelf + `<g class="dust" opacity=".4">${dust}</g>` +
      items.map((item, i) => group(width / 2 + pitch * (i - (items.length - 1) / 2), 0,
        jar(item, start + i, c, theme === 'morning', mobile))).join(''))
  })
  return [materials + glass + motion(still, glints) +
    text(width / 2, 40, 'Languages', mobile ? 24 : 28, c.ink, 'middle', heading) +
    pendant(54, 19) + pendant(width - 54, 19) + `<g font-family="Arial,sans-serif" style="font-variant-numeric:tabular-nums">${art}</g>`, 68 + rows * rowHeight]
}
