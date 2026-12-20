const ink = '#121c2c'
const cream = '#fff1cf'
const gold = '#ffc278'
const wood = '#874936'
const themes = {
  night: { sky: '#303e66', skyline: '#1b2845', window: '#e0a27b', water: '#35486a', trim: '#553d40', text: cream, accent: gold },
  morning: { sky: '#a3cfdf', skyline: '#638496', window: '#ffdd94', water: '#75a9b7', trim: '#a26144', text: ink, accent: '#8a381e' }
}
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const rect = (x, y, w, h, fill, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const group = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`
const type = (x, y, copy, size, color, attr = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${attr}>${escape(copy)}</text>`
const heading = 'font-family="Georgia, serif" font-weight="bold"'
const number = 'style="font-variant-numeric:tabular-nums" text-anchor="end"'
const motion = (still, css) => still ? '' : `<style>@media(prefers-reduced-motion:no-preference){${css}}</style>`

function bay(c) {
  const buildings = repeat(19, i => {
    const h = 12 + (i * 13) % 23
    const windows = repeat(3, j => rect(3 + 5 * j, 5 + ((j + i) % 2) * 4, 2, 3, c.window))
    return group(i * 18, 68 - h, rect(0, 0, 18, h, c.skyline) + windows)
  })
  const reflected = repeat(30, i => rect(i * 29 % 313, 70 + i * 11 % 27, 7 + i % 6, 1, c.window))
  return rect(0, 0, 331, 100, c.sky) + dot(240, 24, 14, cream) +
    '<path d="M0 63 Q70 52 112 18 Q155 51 233 54 L330 42 V68 H0Z" fill="#506789"/>' +
    buildings + rect(0, 68, 331, 36, c.water) + `<g opacity=".5">${reflected}</g>`
}

function rain(width, height) {
  const drops = repeat(Math.ceil(width / 4), i => `M${i * 71 % width} ${i * 23 % (height + 50) - 40}l-2 8`)
  return `<path class="drizzle" d="${drops}" stroke="#c0dcf3" opacity=".2"/>`
}
const weather = `.drizzle { animation: drizzle 1.8s linear infinite }
@keyframes drizzle { 0%,100% { opacity:0 } 18%,82% { opacity:.26 } 100% { transform:translate(-12px,48px) } }`

function clock() {
  const ticks = repeat(12, i => `<path d="M0 -15v3" stroke="${ink}" transform="rotate(${30 * i})"/>`)
  return group(55, 44, dot(0, 0, 20, wood) + dot(0, 0, 17, cream) + ticks +
    `<path stroke="${ink}" stroke-width="2" d="M-8 -6L0 0L8 -9" fill="none"/>
     <path class="second" stroke="#be4930" stroke-width="1.5" d="M0 3V-13"/>` + dot(0, 0, 2, ink))
}

function board(c) {
  const windows = repeat(3, i => group(i * 330, 0, bay(c)))
  const canopy = rect(0, 0, 760, 11, c.trim) + repeat(27, i => rect(i * 29, 0, 4, 11, ink))
  const fixtures = repeat(2, i => group(27 + i * 351, 0,
    rect(0, 1, 306, 10, ink, 3) + rect(7, 5, 292, 5, gold, 2) + rect(23, 6, 260, 3, cream, 2)))
  const rivets = [27, 733].map(x => dot(x, 24, 2, gold) + dot(x, 215, 2, gold)).join('')
  return windows + rect(0, 100, 760, 140, c.water) + rain(760, 240) +
    rect(16, 12, 728, 217, c.trim, 6) + rect(21, 17, 718, 206, ink, 4) +
    rect(367, 30, 2, 179, '#435063') + canopy + fixtures + rivets + clock()
}

function counts(stats) {
  const rows = [
    ['Stars', stats.stars], ['Commits · last year', stats.commits], ['Pull requests', stats.prs],
    ['Issues', stats.issues], ['Repos contributed to · 1y', stats.contributed]
  ]
  return type(85, 53, 'GitHub statistics', 26, cream, heading) + rows.map(([label, value], i) => {
    const y = 89 + 29 * i
    return type(41, y, label, 20, cream) + type(342, y, value.toLocaleString('en-US'), 21, gold, number)
  }).join('')
}

function languageBoard(languages) {
  const colors = ['#ffc278', '#85d1c3', '#f3a590', '#a5c0e2', '#bad193', '#d4a8cc']
  const max = Math.max(1, ...languages.map(item => item.percent))
  return type(391, 53, 'Top languages', 26, cream, heading) + languages.slice(0, 6).map(({name, percent}, i) => {
    const y = 84 + 25 * i
    const bar = rect(0, 0, 109 * percent / max, 7, colors[i], 3)
    const label = name.length > 13 ? name.slice(0, 12) + '…' : name
    return type(391, y, label, 18, cream) + rect(531, y - 10, 109, 7, '#354256', 3) +
      group(531, y - 10, `<g class="meter" style="animation-delay:${i * .07}s">${bar}</g>`) +
      type(717, y, percent.toFixed(1) + '%', 18, cream, number)
  }).join('')
}

/** A split station board displaying the last successful statistics refresh. */
export function station({ theme, still, stats }) {
  const css = `.second { animation: tick 60s linear infinite }
    @keyframes tick { to { transform:rotate(360deg) } }
    .meter { animation: readout .8s cubic-bezier(.23,1,.32,1) backwards }
    @keyframes readout { from { opacity:.55; transform:scaleX(.83) } }
    .glint { animation: sweep 11s linear infinite }
    @keyframes sweep { 0%,50% { transform:translateX(-90px) } 100% { transform:translateX(810px) } }`
  return motion(still, weather + css) + `<g font-family="Arial,sans-serif">${board(themes[theme])}
    ${counts(stats)}${languageBoard(stats.languages)}
    <path class="glint" d="M0 20H58L0 220H-58Z" fill="${cream}" opacity=".035"/></g>`
}

function carriage() {
  const windows = repeat(4, i => rect(10 + i * 24, 5, 19, 13, ink, 2) + rect(12 + i * 24, 6, 15, 10, gold, 1))
  return rect(0, 0, 112, 32, '#acc2c6', 6) + windows + rect(1, 20, 110, 6, '#a34b35') +
    rect(6, 30, 100, 4, ink, 2) + dot(107, 23, 2, cream)
}

function railway() {
  const cars = repeat(3, i => group(i * 115, 0, carriage()))
  const crossing = rect(-2, 8, 5, 70, ink) + repeat(4, i => rect(-2, 25 + i * 13, 5, 6, gold)) +
    '<path d="M-11 -7L11 7M-11 7L11 -7" stroke="#ffb952" stroke-width="5"/>' +
    rect(-15, 10, 30, 14, ink, 7) + dot(-7, 17, 4, '#ff594a') +
    `<g class="signal">${dot(-7, 17, 4, wood)}${dot(7, 17, 4, '#ff594a')}</g>`
  return `<g class="train">${group(0, 50, cars)}
    <g opacity=".21" transform="translate(0 115) scale(1 -.32)">${cars}</g></g>` +
    rect(0, 84, 330, 5, ink) + group(53, 16, crossing)
}

function counter() {
  const cup = '<ellipse cx="0" cy="0" rx="31" ry="6" fill="#e1af77"/>' +
    '<path d="M15 -21Q35 -24 27 -11Q24 -6 13 -6" fill="none" stroke="#ffe3ab" stroke-width="5"/>' +
    '<path d="M-21 -25H21Q20 1 0 1Q-20 1 -21 -25" fill="#ffe5bb"/>' +
    '<ellipse cx="0" cy="-24" rx="19" ry="4" fill="#573834"/>' +
    '<path class="vapour" d="M-6 -33q-4 -6 0 -11t0 -11M4 -32q-4 -6 0 -11" fill="none" stroke="#fff4d4" stroke-width="2" opacity=".7"/>'
  const letter = `<g transform="rotate(-9)">${rect(0, 0, 76, 30, cream, 2)}
    <path d="M0 0L38 21L76 0" stroke="#ca966d" fill="none"/>${dot(38, 19, 5, '#bf4a33')}</g>`
  return rect(0, 100, 330, 40, wood) + rect(0, 100, 330, 4, '#db9865') +
    group(239, 125, cup) + group(112, 107, letter)
}

/** A passing train behind an envelope and coffee on the café windowsill. */
export function crossing({ theme, still, email }) {
  const c = themes[theme]
  const css = `.train { animation: pass 18s linear -4s infinite }
    @keyframes pass { 0%,12% { transform:translateX(-360px) } 68%,100% { transform:translateX(350px) } }
    .signal { animation: alternateLamp 1.25s ease-in-out infinite alternate }
    @keyframes alternateLamp { to { opacity:0 } }
    .vapour { animation: steam 4.8s ease-in-out infinite alternate }
    @keyframes steam { to { transform:translate(4px,-6px); opacity:.35 } }`
  return motion(still, weather + css) + `<svg width="317" height="140" overflow="hidden">${bay(c)}
    ${railway()}${rain(318, 115)}${counter()}${rect(309, 0, 8, 140, c.trim)}</svg>` +
    `<g font-family="Arial,sans-serif">${type(340, 44, 'Get in touch', 31, c.text, heading)}
    ${type(340, 78, 'Tell me what you’d like to build.', 21, c.text)}
    ${type(340, 112, email.replace(/^mailto:/, '') + ' ↗', 21, c.accent, 'font-weight="bold"')}</g>`
}
