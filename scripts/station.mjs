import { garden } from './pond.mjs'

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

function counts(stats, c, mobile) {
  const metrics = [[stats.commits, 'Commits'], [stats.prs, 'Pull requests'],
    [stats.issues, 'Issues'], [stats.stars, 'Stars'], [stats.contributed, 'Repos']]
  const positions = mobile ? [17, 91, 185, 246, 302] : [25, 119, 233, 310, 376]
  return metrics.map(([count, label], i) => {
    const value = count.toLocaleString('en-US')
    const size = Math.min(mobile ? 25 : 30, 100 / value.length)
    return type(positions[i], mobile ? 70 : 98, value, size, c.accent, 'font-family="Consolas,monospace" font-weight="bold"') +
      type(positions[i], mobile ? 91 : 121, label, mobile ? 13 : 14, c.text)
  }).join('')
}

function languageBoard(languages, c, mobile, day) {
  const colors = day ? ['#cf6c32','#389889','#497dbe','#be596b','#8968b8','#b48c27']
    : ['#ff9763','#71cbbb','#85bdfa','#fbabb6','#bdacee','#edcd79']
  const w = mobile ? 155 : 184
  return languages.map(({ name, percent }, i) => {
    const y = (mobile ? 169 : 204) + Math.floor(i / 2) * (mobile ? 36 : 39)
    const x = (mobile ? 17 : 25) + i % 2 * (mobile ? 171 : 208)
    const limit = mobile ? 13 : 15
    const label = name.length > limit ? name.slice(0, limit - 1) + '…' : name
    return type(x, y, label, mobile ? 13 : 14, c.text) +
      type(x + w, y, percent.toFixed(2) + '%', mobile ? 12 : 13, c.ink, number + ' font-weight="bold"') +
      rect(x, y + 7, w, 4, day ? '#dfd4c3' : '#33465a', 2) +
      rect(x, y + 7, w * percent / 100, 4, colors[i], 2)
  }).join('')
}

/** Keep the data separate from the moving water and the fish. */
export function station({ theme, still, stats, c, mobile }) {
  const day = theme === 'morning'
  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Manila'
  }).format(new Date(stats.updated))
  const [x, right, y, height] = mobile ? [17, 343, 137, 596] : [25, 417, 177, 347]
  const copy = type(x, mobile ? 32 : 48, 'GitHub statistics', mobile ? 24 : 30, c.ink, heading) +
    counts(stats, c, mobile) + rect(x, y - 35, right - x, 1, c.line) +
    type(x, y, 'Languages', 19, c.ink, heading) + type(right, y, date, 12, c.text, number) +
    languageBoard(stats.languages, c, mobile, day) +
    type(x, mobile ? 279 : 324, 'Commits and repo contributions cover the past year.', mobile ? 11.5 : 12, c.text)
  return [garden({ mobile, theme, still }) +
    `<g font-family="Arial,sans-serif">${group(0, mobile ? 296 : 0, copy)}</g>`, height]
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
  return rect(0, 100, 330, 40, wood) + rect(0, 100, 330, 4, '#db9865') +
    group(275, 133, cup)
}

const colors = ['#f5c27b','#71c7bd','#82a3eb','#ea907b','#a4bf87','#b699d0']
const code = ['const allen = {','  mobile: true,','  web: true,','  ai: true,','  openToWork: true','}','connect(allen)']
const ide = `<g transform="translate(38 4)">
<rect width="190" height="118" rx="7" fill="#0b1220" stroke="#907d6f" stroke-width="2"/><rect x="6" y="6" width="178" height="104" fill="#15263a"/>
<path fill="#293957" d="M6 6H184V19H6ZM6 19H26V110H6Z"/>
${repeat(3,k=>`<circle cx="${13+7*k}" cy="12" r="2.2" fill="${colors[k]}"/>`)}
<g font-family="Consolas,monospace" font-size="8" fill="#e3e8ef"><text x="52" y="15">contact.ts</text>
${code.map((l,k)=>`<text x="13" y="${31+11*k}" fill="#a6aec5">${k+1}</text><g class="type t${k}"><text x="32" y="${31+11*k}" xml:space="preserve" fill="${colors[k%6]}">${l}</text></g>`).join('')}
<path class="cursor" d="M102 90v10" stroke="white" stroke-width="2"/></g>
<path d="M-14 119H204L212 128H-22Z" fill="#b1bac1"/><path d="M-22 128H212L207 132H-18Z" fill="#697889"/><rect x="69" y="122" width="50" height="4" rx="2" fill="#6f7a86"/></g>`

const typing = code.map((line, i) => `
  .t${i}{transform-box:fill-box;animation:line${i} 12s steps(${line.length},end) -4.6s infinite}
  @keyframes line${i}{
    0%,${2+i*10}%{clip-path:inset(0 100% 0 0)}
    ${11+i*10}%,94%{clip-path:inset(0)}
    100%{clip-path:inset(0 100% 0 0)}
  }`).join('')
const pass = `.train{animation:pass 18s linear -6s infinite}
  @keyframes pass{from{transform:translateX(-344px)}to{transform:translateX(500px)}}
  .signal{animation:lamp 1.4s ease-in-out infinite alternate}
  @keyframes lamp{to{opacity:0}}`

export function bayview({ theme, still }) {
  const view = bay(themes[theme]) + railway() + rain(330, 120)
  return motion(still, weather + pass) + `<g transform="translate(-100 -5) scale(1.8)">${view}</g>
<path stroke="#192739" stroke-width="7" d="M0 42h305M76 0v198M238 0v198"/>
<path d="M0 170H305V198H0" fill="#a66143"/><path d="M0 176H305" stroke="#573639" stroke-width="6"/>
<g transform="translate(228 165)"><ellipse cy="6" rx="35" ry="6" fill="#f4d7ac"/><ellipse cx="24" cy="-9" rx="11" ry="9" fill="none" stroke="#ffdda7" stroke-width="5"/><path d="M-24 -19H24Q22 8 4 7H-6Q-21 8 -24 -19" fill="#ffe6c3"/><ellipse cy="-19" rx="24" ry="5" fill="#643529"/></g>`
}

export function crossing({ theme, still, email, availability, c, mobile }) {
  const css = `.vapour{animation:steam 4.7s ease-in-out infinite alternate}
    @keyframes steam{to{transform:translate(3px,-7px);opacity:.2}}
    .cursor{animation:blink 1.3s ease-in-out infinite,wait 12s -4.6s infinite}
    @keyframes wait{0%,70%,96%,100%{visibility:hidden}71%,95%{visibility:visible}}
    @keyframes blink{50%{opacity:.1}}`
  const scene = bay(themes[theme]) + railway() + rain(330, 110) + counter() + ide
  const [x, y, w, h] = mobile ? [14, 14, 332, 146] : [0, 0, 318, 140]
  const copy = type(0, 0, 'Get in touch', mobile ? 24 : 30, c.ink, heading) +
    type(0, 30, availability, 15, c.text) +
    type(0, 62, email + ' ↗', 16, c.accent, 'font-weight="bold"')
  return [motion(still, weather + css + pass + typing) +
    `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 318 140" overflow="hidden">${scene}</svg>
     <g font-family="Arial,sans-serif">${group(mobile ? 16 : 340, mobile ? 194 : 50, copy)}</g>`, mobile ? 277 : 140]
}
