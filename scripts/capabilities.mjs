import { capabilities } from './content.mjs'

const dark = '#16263b'
const cream = '#ffe8bc'
const amber = '#ffc382'
const mint = '#82d8bf'
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('')
const box = (x, y, w, h, color, radius = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${color}"/>`
const dot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const stroke = (path, color, width = 2) =>
  `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`

function matcha() {
  return `<g transform="rotate(-7 37 44)">
    ${box(17, 10, 38, 63, '#c38a54', 7)}${box(18, 10, 37, 62, dark, 7)}
    ${box(21, 13, 31, 55, cream, 4)}${box(30, 12, 13, 4, dark, 2)}
    ${box(24, 20, 25, 17, '#399687', 3)}${stroke('M27 33l5-5 5 3 8-8', cream, 1.5)}
    ${repeat(3, i => dot(27, 43 + 8*i, 2.5, i === 1 ? '#df875a' : '#77aca3') +
      box(32, 42 + 8*i, 15 - 2*i, 2.5, '#577282', 1))}
    ${box(31, 65, 11, 1.5, dark, 1)}</g>
    <ellipse cx="67" cy="72" rx="22" ry="4" fill="#623640"/>
    ${stroke('M79 54Q94 52 86 63L78 66', cream, 4)}
    <path d="M49 52H82Q82 73 66 73T49 52" fill="${cream}"/>
    <ellipse cx="65.5" cy="52" rx="16.5" ry="4" fill="#fff9e1"/>
    <ellipse cx="65.5" cy="52" rx="14" ry="3" fill="#80a354"/>
    <path d="M65 54Q53 49 65 51Q77 49 65 54" fill="${cream}"/>
    <g class="steam">${stroke('M63 44q-3-3 0-7t0-7M70 42q4-4 0-7', cream, 1.6)}</g>`
}

function laptop() {
  const drops = repeat(26, i => `M${i*31%96} ${i*13%62-10}l-2 6`)
  return `${repeat(7, i => box(i*14, 25+i*7%17, 13, 36, '#46647b') + box(i*14+4, 35+i*7%17, 3, 4, amber))}
    <g class="rain">${stroke(drops, '#b8ecfc', 1.4)}</g>
    ${box(16, 19, 64, 47, '#8d9cad', 4)}${box(17, 20, 62, 46, dark, 4)}
    ${box(20, 23, 56, 38, '#263f5c')}${box(20, 23, 56, 7, '#506788')}
    ${[amber, cream, mint].map((color, i) => dot(24+i*5, 26, 1.4, color)).join('')}
    ${stroke('M40 39l-7 6 7 6M56 39l7 6-7 6', amber, 3)}${stroke('M51 36l-6 18', mint, 3)}
    <path d="M16 65h64l8 7H8Z" fill="#c9d7db"/><path d="M8 72H88L84 75H12Z" fill="#76899b"/>
    ${box(39, 68, 18, 2.5, '#889cac', 1)}`
}

function crane() {
  const stars = [[15, 19], [74, 40], [33, 67], [59, 12], [81, 68]]
  return `<g class="spark">${stars.map(([x, y]) =>
    `<path transform="translate(${x} ${y})" d="M0-6Q0 0 5 0Q0 0 0 6Q0 0-5 0Q0 0 0-6" fill="${amber}"/>`).join('')}</g>
    <g class="crane">
    <path d="M9 34L20 24L45 44L32 13L54 36L86 16L61 49L86 51L48 58L21 30Z" fill="${cream}"/>
    <path d="M9 34L20 24L21 30ZM21 30L45 44L48 58ZM32 13L54 36L45 44Z" fill="#eb876a"/>
    <path d="M45 44L86 16L55 45L46 68Z" fill="#fff9ea"/>
    <path d="M46 68L55 45L86 16ZM56 54L61 49L86 51Z" fill="#efae74"/></g>`
}

function servers() {
  const shelf = i => `<g transform="translate(20 ${14 + i*19})">
    ${box(0, 0, 56, 17, '#536882', 2)}${box(2, 2, 52, 13, '#243751', 1)}
    ${repeat(6, j => box(5+j*4, 5, 2, 7, '#73869a', 1))}
    ${dot(37, 8, 2, amber)}<g class="sync" style="animation-delay:-${i}s">${dot(46, 8, 2.5, mint)}</g></g>`
  return `${stroke('M18 32C3 28 6 63 18 58M75 22C94 19 89 47 72 44', '#c37951', 3)}
    ${box(16, 10, 64, 64, dark, 4)}${repeat(3, shelf)}${box(24, 73, 9, 3, dark)}${box(63, 73, 9, 3, dark)}`
}

const motion = `<style>@media(prefers-reduced-motion:no-preference){
  .steam {animation:drift 3s ease-in-out infinite alternate}
  .rain {animation:shower 1.8s linear infinite}
  .crane {animation:float 3.4s ease-in-out -.6s infinite alternate}
  .spark,.sync {animation:glow 2s ease-in-out infinite alternate}
  @keyframes drift {to{transform:translate(2px,-6px);opacity:.25}}
  @keyframes shower {0%,100%{opacity:0}20%,80%{opacity:.65}100%{transform:translate(-5px,15px)}}
  @keyframes float {to{transform:translateY(-5px)}}
  @keyframes glow {to{opacity:.22}}
}</style>`

const illustrations = [matcha, laptop, crane, servers]
const serif = 'Georgia, serif'

function miniature(index, theme) {
  const day = theme === 'morning'
  const wall = box(0, 0, 96, 84, day ? '#82b4bf' : '#324468')
  const counter = box(0, 59, 96, 25, day ? '#b76d45' : '#844737') + box(0, 59, 96, 3, '#edac6b')
  return `<clipPath id="scene${index}"><rect width="96" height="84" rx="8"/></clipPath>
    <g clip-path="url(#scene${index})">${wall}${index === 2 ? '' : counter}${illustrations[index]()}</g>`
}

export function buildList({ c, mobile, theme, still, text, wrap, lines }) {
  const [margin, top, width, columns] = mobile ? [16, 52, 328, 1] : [24, 64, 345, 2]
  const rowHeight = 156
  let art = still ? '' : motion
  art += text(margin, top - 16, 'What I can build', mobile ? 24 : 30, c.ink, serif, 700)
  for (const [i, [title, description]] of capabilities.entries()) {
    const x = margin + i % columns * 366
    const y = top + Math.floor(i / columns) * rowHeight
    const rows = wrap(description, mobile ? 28 : 30)
    const titles = wrap(title, 24)
    const baseline = 26 + titles.length * 21
    art += `<g transform="translate(${x} ${y})">
      <path d="M0 0H${width}" stroke="${c.line}"/>
      <g transform="translate(0 14)">${miniature(i, theme)}</g>
      ${titles.map((line, i) => text(110, 26 + 21*i, line, 17, c.ink, serif, 700)).join('')}
      ${lines(rows, baseline + 3, c.text, 110, 15, 20)}</g>`
  }
  return [art, top + Math.ceil(capabilities.length / columns) * rowHeight]
}
