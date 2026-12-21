import { skills } from './content.mjs'
import { logo } from './icons.mjs'

const serif = 'Georgia, serif'
const ivory = '#fff2d5'
const copper = '#d58f56'
const walnut = '#683e35'
const wood = '#ae6944'
const pine = '#41776c'
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const group = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`
const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`

const lighting = `<defs>
  <radialGradient id="halo"><stop stop-color="#ffd87b" stop-opacity=".58"/><stop offset="1" stop-color="#de782e" stop-opacity="0"/></radialGradient>
  <linearGradient id="clay" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#efdebc"/></linearGradient>
  <linearGradient id="board" x2="0" y2="1"><stop stop-color="${copper}"/><stop offset=".3" stop-color="${wood}"/><stop offset="1" stop-color="${walnut}"/></linearGradient>
</defs>`
const ambience = `<style>@media(prefers-reduced-motion:no-preference){
  .lamps{animation:soft 5s ease-in-out infinite alternate}
  .dust{animation:drift 7s ease-in-out infinite}
  @keyframes soft{from{opacity:.63}to{opacity:1}}
  @keyframes drift{0%,100%{opacity:0;transform:translate(0,9px)}50%{opacity:.65;transform:translate(4px,-9px)}}
}</style>`

function lamp(x, y) {
  return group(x, y, `<path d="M0 -60V0" stroke="${walnut}" stroke-width="2"/>
    <circle class="lamps" cy="10" r="46" fill="url(#halo)"/>
    <path d="M-22 4Q-14 0-8-9H8Q14 0 22 4" fill="${pine}"/>
    <circle cy="5" r="6" fill="#ffeaa5"/><ellipse cy="4" rx="22" ry="2.5" fill="#ffd28a"/>`)
}

function plant(x, y) {
  return group(x, y, repeat(9, i => `<path transform="rotate(${i * 19 - 76} 0 -12)" d="M0 -12Q-11 -24 0 -${34 + i%3 * 5}Q9 -24 0 -12"
    fill="${[pine, '#86a063', '#539986'][i % 3]}"/>`) +
    `<path d="M-13 -15H13L10 0H-10Z" fill="#ca6944"/>` + box(-15,-18,30,5,'#f29e6c',1))
}

function books(x, y) {
  return group(x, y, repeat(5, i => {
    const h = [29,34,39,34,26][i]
    return box(i*10, -h, 9, h, [pine,wood,'#92718a','#bc5844','#d99a54'][i],1) +
      box(i*10+1,-h+5,7,2,ivory)
  }))
}

function pencils(x, y) {
  const pencils = [pine, '#de8d4c', '#dc6152', '#659db7'].map((color,i) =>
    `<g transform="rotate(${i*11 - 17} 0 -10)"><path d="M-2 -39L0 -46L2 -39" fill="${ivory}"/>
      ${box(-2,-39,4,31,color)}</g>`).join('')
  return group(x, y, pencils + box(-12,-24,24,24,wood,3) + box(-13,-24,26,4,copper,2))
}

function cat(x, y) {
  return group(x,y,`<ellipse cx="2" cy="-13" rx="35" ry="15" fill="#d89158"/>
    <path d="M12 -24q10 6 7 12M2 -26q9 6 6 12" stroke="${walnut}" opacity=".6" stroke-width="4" fill="none"/>
    <path d="M-36 -20l1 -17 11 9 9 -1 9 -9 2 19Q-3 0 -20 0T-36 -20" fill="#f6bb75"/>
    <path d="M-31 -18q4 5 8 0m5 0q4 5 8 0m-12 4h4l-2 2Z" fill="none" stroke="${walnut}" stroke-width="2"/>
    <path d="M32 -18Q47 -3 12 -4H-6" fill="none" stroke="#f6bb75" stroke-linecap="round" stroke-width="8"/>`)
}

function shelf(x, y, span, labels, mobile) {
  const size = mobile ? 32 : 40
  const gap = mobile ? 40 : 54
  const items = labels.map((name, i) => {
    const left = x + i * gap
    const inset = ['JavaScript','TypeScript'].includes(name) ? 6 : 4
    return group(left, y - size, box(0,2,size,size,walnut,7) +
      box(0,0,size,size,'url(#clay)',7) + logo(name,inset,inset,size - inset * 2))
  }).join('')
  return items + box(x-8,y+1,span,8,'url(#board)',2) +
    box(x+1,y+9,span-18,3,'#19111d44',1)
}

export function menu({ c, theme, still, mobile, text }) {
  const [w, start, step, left] = mobile ? [360,115,81,22] : [760,111,63,248]
  let art = lighting + (still ? '' : ambience)
  art += text(20, mobile ? 36 : 43,'Tech stack & tools', mobile ? 23 : 29,c.ink,serif,700)
  art += lamp(w-55,24) + lamp(w-(mobile ? 89 : 119),14)
  for (const [i, [label, ...icons]] of skills.entries()) {
    const y = start + i * step
    art += text(20, y - (mobile ? 46 : 13),label,mobile ? 16 : 17,c.ink,serif,700)
    if (label === 'Development tools') art += books(w - 81, y)
    if (label === 'Backend & database' || label === 'Design & notes') art += plant(w - 47, y)
    if (label === 'AI tools') art += cat(w - 78, y - 1)
    if (label === 'Design & notes') art += pencils(w - 112, y)
    if (!mobile && label === 'AI tools') art += books(w - 180, y)
    art += shelf(left, y, w - left - 9, icons, mobile)
    if (theme === 'night') art += repeat(4,j =>
      `<circle class="dust" cx="${w - 170 + (i*47+j*23)%145}" cy="${y-38+j*4}" r="1" fill="#ffdf94" opacity=".3" style="animation-delay:-${(i+j)*.74}s"/>`)
  }
  return [art, start + (skills.length - 1)*step + 26]
}

export function contact(name, handle, c, still, text) {
  const glyphs = {
    Portfolio: '<path d="M3 8h8l2 2h8v10H3z M3 8V5h7l2 3"/>',
    LinkedIn: '<circle cx="5" cy="5" r="1.4" fill="currentColor" stroke="none"/><path d="M5 10v10m5-10v10m0-6c0-6 9-6 9 0v6" stroke-width="3"/>',
    GitHub: '<path d="M8 4v13m9-10v2q0 5-9 5"/><circle cx="8" cy="4" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="8" cy="20" r="2.5"/>',
    Facebook: '<path d="M13 22V8q0-5 5-5h2m-12 9h10" stroke-width="3.6"/>',
    Email: '<rect x="2" y="5" width="20" height="15" rx="2"/><path d="m3 7 9 7 9-7"/>'
  }
  const icon = `<g transform="translate(14 12)" color="${c.accent}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${glyphs[name]}</g>`
  return box(1,1,150,46,c.line,10) + box(2,2,148,44,c.paper,9) + icon +
    text(49,30,name,17,c.ink,'Trebuchet MS, Verdana, sans-serif',600)
}
