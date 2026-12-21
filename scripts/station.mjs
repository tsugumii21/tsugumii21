import { invitation } from './content.mjs'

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

function carriage() {
  const windows = repeat(4, i => rect(10 + i * 24, 5, 19, 13, ink, 2) + rect(12 + i * 24, 6, 15, 10, gold, 1))
  return rect(0, 0, 112, 32, '#acc2c6', 6) + windows + rect(1, 20, 110, 6, '#a34b35') +
    rect(6, 30, 100, 4, ink, 2) + dot(107, 23, 2, cream)
}
function mountain(day) {
  const roofs = repeat(17, i => {
    const h = 10 + (i * 19) % 29
    const windows = repeat(3, j => rect(3 + j*5, 5 + (i+j)%2 * 6, 3, 4, i%3 ? cream : gold))
    return group(i * 20, 156 - h, rect(0, 0, 19, h, day ? '#587078' : '#223252') +
      '<path d="M-2 1L8-6L21 1Z" fill="#48394c"/>' + `<g class="village" style="animation-delay:-${i*.85}s">${windows}</g>`)
  })
  const stars = repeat(21, i => `<g class="glimmer" style="animation-delay:-${i*.97}s">${dot(i*73%336, i*23%76, .8 + i%2*.4, cream)}</g>`)
  return `<defs>
    <linearGradient id="horizon" x2="0" y2="1">
      <stop stop-color="${day ? '#75bacc' : '#1c2b51'}"/>
      <stop offset=".68" stop-color="${day ? '#ffdf9d' : '#856081'}"/>
      <stop offset="1" stop-color="#ee9966"/>
    </linearGradient></defs>
    ${rect(0, 0, 336, 148, 'url(#horizon)')}${day ? '' : stars}
    ${dot(230, 52, 25, day ? '#fff5bb' : cream)}
    <path class="cloud" fill="#fff4dc" opacity=".6" d="M0 59q10-13 23-9q15-27 38-6q12-6 23 4q16-1 22 11ZM201 68q8-7 20-6q22-15 38-2q9-5 21 0l13 8Z"/>
    <path d="M0 130Q104 102 153 43H163Q226 110 336 123V164H0Z" fill="${day ? '#567e92' : '#38446b'}"/>
    <path d="M153 43H163Q226 110 336 123L216 112L180 80L194 103L163 63L168 84L156 55L136 74Z" fill="${day ? '#8eb0af' : '#656085'}"/>
    <path d="M0 87Q69 93 164 146Q268 95 336 84V162H0Z" fill="${day ? '#40696c' : '#242f50'}"/>${roofs}`
}

function desk() {
  const leaves = [-60,-32,-8,18,44,67].map((angle, i) =>
    `<path transform="rotate(${angle})" d="M0 0Q-15-22 0-38Q14-23 0 0" fill="${i%2 ? '#7fb684' : '#419486'}"/>`).join('')
  const mug = `<ellipse cy="2" rx="28" ry="5" fill="#e1af77"/>
    <path d="M14-21Q34-24 26-11Q23-6 13-6" fill="none" stroke="#ffe3ab" stroke-width="5"/>
    <path d="M-19-24H19Q18 1 0 1T-19-24" fill="#ffe5bb"/>
    <ellipse cy="-24" rx="19" ry="4" fill="#573834"/>
    <path class="vapour" d="M-6-33q-4-6 0-11t0-11M4-32q-4-6 0-11" fill="none" stroke="#fff4d4" stroke-width="2" opacity=".7"/>`
  return `${rect(0, 154, 336, 78, wood)}${rect(0, 154, 336, 6, '#e5a06b')}
    <path d="M0 174H336M0 194H336M0 215H336" stroke="#6b3837" stroke-width="2"/>
    ${group(37, 152, leaves + '<path d="M-18-2H18L13 28H-13Z" fill="#e98955"/>' + rect(-20,-4,40,8,cream,2))}
    ${group(282, 210, mug)}`
}

function windowFrame() {
  return `<path d="M0 17H336M85 0V154M256 0V154M0 151H336" stroke="#342836" stroke-width="7"/>
    <path d="M297 0V27" stroke="${ink}" stroke-width="3"/>
    <g class="lamplight">${dot(297, 57, 36, '#ffce7526')}${dot(297, 57, 23, '#ffce7544')}${dot(297, 57, 10, '#fff5ac')}</g>
    ${rect(290, 25, 14, 13, ink, 3)}
    <path d="M270 56Q278 30 297 30T324 56Z" fill="#bf5b3d"/>
    ${rect(269, 55, 56, 4, gold, 2)}`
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

const colors = ['#f5c27b','#71c7bd','#82a3eb','#ea907b','#a4bf87','#b699d0']
const code = ['const allen = {','  mobile: true,','  web: true,','  ai: true,','  openToWork: true','}','connect(allen)']
const ide = `<g transform="translate(38 4)">
<rect width="190" height="118" rx="7" fill="#0b1220" stroke="#907d6f" stroke-width="2"/><rect x="6" y="6" width="178" height="104" fill="#15263a"/>
<path fill="#293957" d="M6 6H184V19H6ZM6 19H26V110H6Z"/>
${repeat(3,k=>`<circle cx="${13+7*k}" cy="12" r="2.2" fill="${colors[k]}"/>`)}
<g font-family="Consolas,monospace" font-size="8" fill="#e3e8ef"><text x="52" y="15">contact.ts</text>
${code.map((line, i) => {
  const y = 31 + i * 11
  const width = line.length * 4.8
  return `<text x="13" y="${y}" fill="#a6aec5">${i+1}</text>
    <clipPath id="typed${i}"><rect class="t${i}" x="32" y="${y-8}" width="${width}" height="11"/></clipPath>
    <text clip-path="url(#typed${i})" x="32" y="${y}" xml:space="preserve" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="${colors[i%colors.length]}">${line}</text>`
}).join('')}
<path class="cursor" d="M102 90v10" stroke="white" stroke-width="2"/></g>
<path d="M-14 119H204L212 128H-22Z" fill="#b1bac1"/><path d="M-22 128H212L207 132H-18Z" fill="#697889"/><rect x="69" y="122" width="50" height="4" rx="2" fill="#6f7a86"/></g>`

const typing = code.map((line, i) => `
  .t${i}{transform-box:fill-box;transform-origin:left;animation:line${i} 12s steps(${line.length},end) -4.6s infinite}
  @keyframes line${i}{
    0%,${2+i*10}%,100%{transform:scaleX(0)}
    ${11+i*10}%,98%{transform:scaleX(1)}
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

export function crossing({ theme, still, email, availability, c, mobile, wrap, lines }) {
  const css = `.vapour{animation:steam 4.7s ease-in-out infinite alternate}
    @keyframes steam{to{transform:translate(3px,-7px);opacity:.2}}
    .glimmer{animation:hush 3.4s ease-in-out infinite alternate}
    .village{animation:hush 6s ease-in-out infinite alternate}
    .lamplight{animation:warm 5s ease-in-out infinite alternate}
    @keyframes warm{to{opacity:.74}}
    @keyframes hush{to{opacity:.3}}
    .cloud{animation:float 16s ease-in-out infinite alternate}
    @keyframes float{to{transform:translateX(18px)}}
    .cursor{animation:blink 12s -4.6s infinite}
    @keyframes blink{0%,71%,79%,89%,97%,100%{opacity:0}73%,84%,94%{opacity:1}}`
  const scene = mountain(theme === 'morning') + windowFrame() + desk() +
    `<g transform="translate(39 99) scale(.88)">${ide}</g>`
  const uiFont = 'font-family="Trebuchet MS, Verdana, sans-serif"'
  const addressFont = 'font-family="Consolas, Menlo, monospace"'
  const buttonY = mobile ? 76 : 58
  const copy = type(0, 0, invitation, mobile ? 24 : 28, c.ink, 'font-family="Newsreader,serif" font-weight="500"') +
    wrap(availability, mobile ? 42 : 50).map((row, i) => type(0, 33+i*21, row, 15, c.text, uiFont)).join('') +
    `<rect x="0.5" y="${buttonY}" width="${mobile ? 242 : 224}" height="42" rx="7" fill="none" stroke="${c.teal}"/>` +
    type(14, buttonY+26, email + ' ↗', 15, c.accent, addressFont) +
    `<rect x="${mobile ? 266 : 237}" y="${buttonY}" width="${mobile ? 72 : 104}" height="42" rx="7" fill="none" stroke="${c.teal}"/>` +
    type(mobile ? 273 : 250, buttonY+26, 'Portfolio ↗', mobile ? 13 : 15, c.accent, uiFont)
  return [motion(still, css + typing) +
    `<svg x="${mobile ? 12 : 0}" y="${mobile ? 12 : 0}" width="336" height="232" viewBox="0 0 336 232" overflow="hidden">${scene}</svg>
     <g font-family="Arial,sans-serif">${group(mobile ? 16 : 359, mobile ? 273 : 83, copy)}</g>`, mobile ? 405 : 232]
}
