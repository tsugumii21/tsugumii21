const paper = '#f6e7c9'
const ink = '#342e32'
const copper = '#985538'
const font = 'Georgia,serif'
const label = (x, y, value, size, color, align = 'start', family = 'Arial,sans-serif') =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" text-anchor="${align}">${value}</text>`
const motion = (still, css) => still ? '' : `<style>@media(prefers-reduced-motion:no-preference){${css}}</style>`

export function languageShares(rows) {
  const sorted = [...rows].sort((a, b) => b.percent - a.percent)
  const named = sorted.filter(row => !['c#', 'others'].includes(row.name.toLowerCase())).slice(0, 5)
  const remainder = sorted.filter(row => !named.includes(row))
  const total = remainder.reduce((sum, row) => sum + Math.round(row.percent * 100), 0)
  return remainder.length ? [...named, { name: 'Others', percent: total / 100 }] : named
}

function pourOver(day) {
  return `<rect width="340" height="270" rx="12" fill="${day ? '#abc2bd' : '#35465b'}"/>
  <circle cx="262" cy="52" r="19" fill="#ffe9ba"/>
  <g class="mist" fill="#dce2d3" opacity=".45"><path d="M16 62q9-13 19-8 14-21 32-3 14-2 20 11Z"/><path d="M198 35q9-10 18-6 11-15 23-2 12-2 18 8Z"/></g>
  <path d="M0 142L72 76l38 33 57-78 95 100 40-44 38 36v45H0Z" fill="#586b77"/>
  <path d="M0 145q61-49 120-13t120-9 100-6v69H0Z" fill="#344d55"/>
  <path class="rain" d="M20 40l-5 12m44-20-3 8m237 32-5 12m28 28-3 8m-96-84-4 10" stroke="#d3e0d3" opacity=".6"/>
  <path d="M36 0v165M303 0v165M0 163h340" stroke="#5c423e" stroke-width="7"/>
  <path d="M0 168h340v102H0Z" fill="#a76e52"/><path d="M0 218h340m-281 24h59m100-49h67" stroke="#82523f"/>
  <ellipse cx="171" cy="232" rx="76" ry="8" fill="#744c40"/>
  <path d="M111 227V110q0-9 9-9h80" fill="none" stroke="#d8ac73" stroke-width="7"/>
  <path d="M129 75l18-9 18 4 17-5 19 10-20 41h-33Z" fill="#fff0d2"/>
  <path d="M128 80h76l-22 47h-31Z" fill="#518b86"/>
  <path d="M139 84l17 37m-3-37 9 37m14-37-6 37m18-37-12 37" stroke="#a7c8ae" stroke-width="3"/>
  <rect x="143" y="125" width="46" height="5" rx="2" fill="#355e60"/>
  <ellipse class="drop" cx="166" cy="146" rx="2" ry="3.3" fill="#693623"/>
  <path d="M195 174q32-9 22 15-5 11-24 9" fill="none" stroke="#f1d6a7" stroke-width="7"/>
  <path d="M132 170h68l-6 38q-4 13-28 13t-28-13Z" fill="#f4dcaf"/>
  <ellipse cx="166" cy="170" rx="34" ry="6" fill="#d3aa79"/><ellipse cx="166" cy="170" rx="28" ry="3.5" fill="#694236"/>
  <path d="M124 224q43 9 85 0" fill="none" stroke="#fee6bb" stroke-width="5"/>`
}

export function activity({ stats, mobile, still, theme }) {
  const date = new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'short', year:'numeric', timeZone:'Asia/Manila' }).format(new Date(stats.updated))
  const metrics = [['Commits','commits'],['Repos contributed to','contributed'],['Pull requests','prs'],['Issues','issues'],['Stars','stars']]
  const rows = metrics.map(([name,key], i) => label(22,78+i*27,name,15,ink) +
    label(302,78+i*27,stats[key].toLocaleString('en-US'),18,ink,'end','monospace')).join('')
  const receipt = `<path d="M0 0h324v247l-9-4-9 4${' -9-4-9 4'.repeat(17)}V0Z" fill="${paper}"/>
    <path d="M20 52h284M20 198h284" stroke="#9c8065" stroke-dasharray="3 3"/>` +
    label(21,37,'GitHub statistics',28,ink,'start',font) + rows +
    label(21,217,'Commits and repo contributions cover the past year.',12,ink) + label(21,236,date,12,copper)
  return [motion(still,'.mist{animation:drift 18s ease-in-out infinite alternate}@keyframes drift{from{transform:translateX(-10px)}to{transform:translateX(22px)}}.rain{animation:fall 2.4s linear infinite}@keyframes fall{0%{opacity:0;transform:translate(3px,-8px)}25%,70%{opacity:.65}100%{opacity:0;transform:translate(-5px,16px)}}.drop{animation:drip 3.7s ease-in infinite}@keyframes drip{0%,56%{opacity:0;transform:translateY(-13px)}64%{opacity:1}86%,100%{opacity:0;transform:translateY(22px)}}') +
    `<g transform="translate(${mobile ? 10 : 395} 12)">${pourOver(theme === 'morning')}</g><g transform="translate(${mobile ? 18 : 32} ${mobile ? 296 : 24})">${receipt}</g>`, mobile ? 558 : 294]
}

export function languageMenu({ stats, mobile, still, c }) {
  const rows = languageShares(stats.languages)
  const width = mobile ? 360 : 760
  const barX = mobile ? 128 : 205
  const barWidth = width - barX - (mobile ? 95 : 132)
  const art = rows.map(({name,percent},i) => {
    const y = 80 + i*31
    return label(25,y,name,17,c.ink,'start') +
      `<rect x="${barX}" y="${y-8}" width="${barWidth}" height="5" rx="2" fill="${c.line}"/>
      <rect class="stroke" x="${barX}" y="${y-8}" width="${barWidth*percent/100}" height="5" rx="2" fill="${c.teal}"/>` +
      label(width-26,y,percent.toFixed(2)+'%',15,c.accent,'end','monospace')
  }).join('')
  return [motion(still,'.stroke{transform-box:fill-box;transform-origin:left;animation:draw .7s ease-out}@keyframes draw{from{transform:scaleX(0)}}') +
    label(24,40,'Languages',29,c.ink,'start',font) + `<path d="M24 51H${width-24}" stroke="${c.accent}" stroke-dasharray="2 4"/>` + art, 81+31*rows.length]
}
