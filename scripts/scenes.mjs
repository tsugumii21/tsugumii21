// Original artwork uses a 340 × 180 coordinate system. Screens retain their capture ratios.
const ink = '#12182c', cream = '#ffefc5', amber = '#f8ad56', rust = '#ab4a35'
const wood = '#5d3234', slate = '#2a3e55', pine = '#27615d'
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('')
const rect = (x, y, w, h, fill, radius = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${radius}"/>`
const path = (d, color) => `<path d="${d}" fill="${color}"/>`
const line = (d, color, w = 1) => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none"/>`
const group = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`
const moving = (key, body) => `<g class="scene-${key}">${body}</g>`
const glow = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#scene-light)"/>`
const disc = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`

const shade = (top, bottom) => `<linearGradient id="scene-sky" x2="0" y2="1">
  <stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>` + rect(0, 0, 340, 180, 'url(#scene-sky)')

const animate = (key, time, frames) =>
  `.scene-${key}{animation:scene-${key} ${time} infinite}
    @keyframes scene-${key}{${frames}}`

const motion = {
  sukli: animate('receipt', '8s ease-in-out',
    '0%,8%{transform:translateY(52px)}22%,26%{transform:translateY(29px)}41%,43%{transform:translateY(12px)}53%,80%{transform:translateY(0);opacity:1}89%,100%{transform:translateY(-15px);opacity:0}') +
    animate('steam', '4.5s ease-out', '0%{opacity:0;transform:translateY(6px)}25%{opacity:.8}100%{opacity:0;transform:translate(6px,-24px)}'),
  'bu-gwa': animate('bu-gwa', '2s linear', '0%{transform:translate(6px,-25px);opacity:0}15%,80%{opacity:.7}100%{transform:translate(-6px,26px);opacity:0}'),
  merkadogo: animate('lantern', '6s ease-in-out', '0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}') +
    animate('warmth', '5s ease-in-out', '0%,100%{opacity:.57}50%{opacity:1}') +
    animate('leaf', '9s ease-in-out', '0%,100%{opacity:0;transform:translate(0,0)}22%,70%{opacity:.7}90%{opacity:0;transform:translate(32px,105px) rotate(140deg)}'),
  'pieces-of-home': animate('meteor', '18s linear', '0%{opacity:0}1%{opacity:1}5%,100%{opacity:0;transform:translate(-85px,39px)}') +
    animate('lunar', '8s ease-in-out', '0%,100%{opacity:.6}50%{opacity:1}') +
    animate('star', '5s ease-in-out', '0%,100%{opacity:.25}45%{opacity:1}'),
  saro: animate('ambulance', '14s linear', '0%{transform:translateX(128px)}54%,100%{transform:translateX(-360px)}') +
    animate('wheel', '14s linear', '54%,100%{transform:rotate(-11turn)}') +
    animate('beacon', '2.6s ease-in-out', '0%,100%{opacity:.22}50%{opacity:.95}') +
    animate('rain', '1.7s linear', '0%{transform:translate(5px,-22px);opacity:0}18%,75%{opacity:.65}100%{transform:translate(-5px,18px);opacity:0}')
}

function lightAndMotion(name, still) {
  const style = `<style>@media(prefers-reduced-motion:no-preference){
    ${motion[name]}
  }</style>`
  return `<defs><radialGradient id="scene-light"><stop stop-color="#fff6bb" stop-opacity=".85"/>
    <stop offset="1" stop-color="#ff8812" stop-opacity="0"/></radialGradient></defs>${still ? '' : style}`
}

function phased(key, delay, body, opacity = 1) {
  return `<g class="scene-${key}" opacity="${opacity}" style="animation-delay:${delay}s">${body}</g>`
}

function device(screen, x, y, width, ratio) {
  const height = width * ratio, phone = ratio > 1
  const radius = phone ? 7 : 2
  const shadow = `<ellipse cx="${width / 2}" cy="${height + 7}" rx="${width * .59}" ry="6" fill="#10122377"/>`
  const bezel = rect(-5, -5, width + 10, height + 10, ink, radius + 4) +
    rect(-1, -1, width + 2, height + 2, '#7891a2', radius + 1)
  const base = phone ? rect(-6, 32, 2, 19, slate, 1) :
    rect(-14, height + 4, width + 28, 5, '#b2b7bf', 2) + rect(width / 2 - 13, height + 4, 26, 2, slate, 1)
  return group(x, y, shadow + bezel + base + `<clipPath id="capture">${rect(0, 0, width, height, ink, radius)}</clipPath>
    <image width="${width}" height="${height}" clip-path="url(#capture)" href="${screen}"/>`)
}

function lamp(x, y) {
  return group(x, y, line('M0 -100V0', ink, 2) + path('M-15 2L-6 -8H6L15 2Z', pine) +
    disc(0, 3, 5, cream) + glow(0, 6, 29) + rect(-15, 1, 30, 2, amber))
}

function counter(day) {
  return rect(0, 132, 340, 48, day ? '#bc7652' : '#794139') +
    rect(0, 132, 340, 4, '#d99458') +
    repeat(24, i => rect(i * 41 % 321, 139 + i * 17 % 40, 19, .7, '#ffc67948'))
}

function printer() {
  const paper = path('M34 113L31 61' + 'l2 -2l2 2'.repeat(12) + 'L82 113Z', '#fff7df') +
    rect(44, 65, 22, 3, wood, 1) + line('M37 72H74M39 96H75', '#b59a81') +
    repeat(4, i => rect(38, 76 + 5 * i, [19, 12, 16, 21][i], 1.6, slate) + rect(66, 76 + 5 * i, 7, 1.6, wood)) +
    repeat(15, i => rect(42 + i * 2, 100, i % 3 ? 1 : 1.6, 7, ink))
  return rect(14, 153, 93, 7, '#351d2a88', 4) + rect(13, 100, 92, 57, ink, 9) +
    path('M24 99H93Q99 99 101 106L104 121H14L17 106Q19 99 24 99', '#455568') +
    rect(25, 108, 65, 7, ink, 3) + rect(27, 113, 61, 2, '#899298') +
    `<clipPath id="slot">${rect(15, 0, 80, 112, ink)}</clipPath><g clip-path="url(#slot)">${moving('receipt', paper)}</g>` +
    rect(16, 123, 86, 30, '#243047', 5) + rect(23, 128, 23, 4, ink, 2) +
    repeat(4, i => rect(24, 138 + 3 * i, 20, 1, ink)) +
    disc(89, 136, 6, ink) + disc(89, 136, 3, '#8df4c5') + glow(89, 136, 7)
}

function coffeeCup() {
  const steam = repeat(3, i => group(269 + i * 12, 92,
    phased('steam', -1.5 * i, path('M0 1C7 -10 -10 -10 -2 -22C-8 -10 14 -10 0 1', '#fff3d6bb'))))
  return steam + group(251, 93, rect(-2, 59, 72, 6, '#341c2b66', 4) +
    path('M0 0H67L58 62H7Z', '#e3b16b') + path('M9 8H49L43 62H16Z', '#ffda96') +
    path('M4 18H64L60 49H6Z', '#bc7647') + rect(-2, 0, 71, 9, cream, 3) +
    rect(2, -4, 63, 7, cream, 3) + rect(-2, 6, 71, 3, '#d7aa7b', 1) +
    disc(33, 33, 14, rust) + path('M24 29H40Q40 41 32 40Q24 41 24 29', cream) +
    line('M39 30Q47 30 42 35L38 36M24 42H41', cream, 1.5))
}

function bakery(day, screen) {
  const rack = rect(8, 42, 194, 90, wood) + rect(12, 46, 186, 82, '#63302a') +
    repeat(12, i => group(17 + i % 4 * 45, 48 + Math.floor(i / 4) * 26,
      path('M0 19Q0 1 18 3Q36 1 36 19Z', i % 3 ? '#db843c' : '#eca451') +
      line('M13 4L8 12M21 4L16 12M29 5L24 13', cream, 2))) +
    repeat(3, i => rect(10, 67 + i * 26, 188, 5, '#b67649')) +
    path('M17 46H55L23 127H12ZM70 46H78L46 127H38Z', '#fff9df21')
  const pendants = lamp(42, 28) + lamp(117, 23) + lamp(243, 22)
  return rect(0, 0, 340, 180, day ? '#deb377' : '#954331') +
    repeat(22, i => rect(i * 16, 0, 2, 132, '#46232548')) + rack +
    pendants + counter(day) + printer() + coffeeCup() +
    device(screen, 143, 11, 71, 1280 / 583)
}

function skyline(day) {
  return rect(0, 0, 340, 180, day ? '#a8d6de' : '#253861') +
    repeat(20, i => group(i * 18, 52 + i * 17 % 35,
      rect(0, 0, 19, 100, day ? '#8296aa' : '#19243f') +
      repeat(16, j => rect(3 + j % 2 * 7, 5 + Math.floor(j / 2) * 8, 4, 4, (j + i) % 3 ? '#547299' : amber))))
}

function library(day, screen) {
  const rain = repeat(2, i => `<g class="scene-bu-gwa" style="animation-delay:-${i}s">` +
    line(repeat(60, j => `M${j * 47 % 350} ${(j * 71 + i * 29) % 170 - 20}l-3 11`), '#eefaff70') + '</g>')
  const shelf = rect(234, 0, 106, 136, wood) + repeat(24, i => {
    const height = 22 + i * 7 % 16
    return group(239 + i % 8 * 12, 41 + Math.floor(i / 8) * 44,
      rect(0, -height, 11, height, [pine, rust, '#d5934f', slate, '#975350'][i % 5]) +
      rect(1, -height + 5, 9, 2, cream) + rect(-1, 0, 12, 4, '#b9744c'))
  })
  return skyline(day) + rain + rect(25, 0, 8, 136, wood) + shelf + lamp(49, 32) + counter(day) +
    device(screen, 68, 17, 190, 25 / 36) +
    group(270, 128, rect(0, 17, 64, 12, pine) + rect(3, 19, 61, 7, cream) +
      rect(4, 5, 54, 12, rust) + rect(8, 7, 50, 7, cream))
}

function stall(x, color, fruit) {
  const curtains = repeat(5, i => group(2 + i * 22, 18,
    path('M0 0H21V23Q10 28 0 24Z', color) + line('M0 2V22', '#fff0cc42', 2) +
    disc(10, 14, 4, '#ffc98788') + disc(10, 14, 2, color)))
  const crates = repeat(3, i => group(7 + i * 34, 77,
    repeat(6, j => group(5 + j % 3 * 10, Math.floor(j / 3) * 7,
      disc(0, 0, 5, fruit[i]) + line('M-2 -2h2', '#ffefc581', 2))) +
    rect(-1, 8, 33, 8, '#855242') + rect(0, 8, 31, 2, '#c98953')))
  return group(x, 34, rect(0, 17, 114, 104, '#452d35') + rect(7, 33, 100, 58, '#75403a') +
    repeat(13, i => rect(10 + i * 8, 35, 2, 52, '#4c3038')) +
    glow(55, 47, 46) + rect(3, 95, 108, 25, wood) +
    repeat(12, i => rect(5 + i * 9, 97, 7, 21, '#874639')) +
    crates + rect(-3, 92, 120, 5, '#be774b') + curtains +
    path('M-8 18L9 0H106L122 18Z', slate) +
    repeat(10, i => line(`M${11 + i * 10} 0l${i * 3 - 13} 17`, ink, 2)) +
    rect(-8, 16, 130, 4, ink) + rect(-6, 19, 126, 2, '#91614b'))
}

function lantern(x, delay) {
  return group(x, 53, phased('lantern', delay,
    line('M0 0V10', ink, 2) + phased('warmth', delay, glow(0, 26, 31)) + rect(-10, 9, 20, 32, '#d95839', 9) +
    rect(-7, 11, 14, 28, '#ffae54', 7) + glow(0, 24, 16) +
    repeat(6, i => rect(-10, 15 + 4 * i, 20, 1, '#922f3444')) +
    rect(-6, 8, 12, 4, ink) + rect(-6, 38, 12, 4, ink) + rect(-1, 42, 2, 6, rust)))
}

function market(day, screen) {
  return shade(day ? '#9cb4b1' : '#1e2948', day ? '#ffe7ab' : '#92545c') +
    path('M0 85L60 39L147 88L258 51L340 72V150H0Z', day ? '#638488' : '#384459') +
    rect(0, 130, 340, 50, day ? '#89756f' : '#48445b') +
    repeat(18, i => rect(i * 43 % 330, 154 + i * 7 % 25, i % 3 ? 17 : 6, 1.4, '#ffc6874c')) +
    stall(-11, '#903c38', [rust, amber, '#91a657']) + stall(237, pine, [amber, '#8caa62', rust]) +
    rect(0, 0, 340, 180, day ? '#2b203420' : '#18162d49') +
    lantern(21, 0) + lantern(86, -2.7) + lantern(254, -4) + lantern(319, -1.1) +
    repeat(4, i => group([1, 79, 218, 290][i], 19 + i * 7,
      phased('leaf', i * -2.3, path('M0 0Q6 -4 10 4Q5 7 0 0', i % 2 ? amber : '#b3b966')))) +
    device(screen, 132, 6.5, 76, 1280 / 583)
}

function moon() {
  return group(310, 32, moving('lunar', glow(0, 0, 49)) + disc(0, 0, 22, '#e8b779') + disc(-2, -2, 20, '#ffedbf') +
    [[-10, -10, 6], [-15, 1, 3], [8, 11, 6], [-4, 6, 2], [11, -9, 3], [0, -15, 1.5]]
      .map(([x, y, r]) => disc(x, y + 1, r, '#fffadc') + disc(x, y, r, '#e6be89')).join(''))
}

function nightSky(day) {
  const stars = repeat(96, i => i % 8 ? disc(i * 97 % 340, i * 83 % 131, .7, '#ffefc5a8') :
    group(i * 97 % 340, i * 83 % 131, phased('star', -i * .37,
      path('M0 -4L1 -1L3 0L1 1L0 4L-1 1L-3 0L-1 -1Z', cream))))
  const meteors = [[108, 5, 2, 0, 1], [352, 54, 5.5, -10, .87], [226, 1, 9, 11, 1.16], [76, 22, 14, -14, .75]]
    .map(([x, y, delay, angle, scale]) => group(x, y,
      `<g transform="rotate(${angle}) scale(${scale})">` + phased('meteor', delay,
      path('M0 0L47 -21L1 2Z', cream) + disc(0, 1, 1.6, cream) + glow(0, 1, 7), 0) + '</g>')).join('')
  return shade(day ? '#36466f' : '#0d1836', day ? '#de967f' : '#705789') + stars + meteors + moon()
}

function observatory(day, screen) {
  const scope = line('M41 110L15 167M41 110L65 167M41 110V161', ink, 5) +
    line('M41 110L22 151M41 110L59 151M41 110V157', '#657385', 2) +
    group(41, 106, '<g transform="rotate(-34)">' + rect(-38, -5, 48, 10, ink) +
      rect(-21, -10, 55, 20, '#adc7cc', 2) + rect(-21, -8, 48, 4, '#eff7e8') +
      rect(-18, -11, 5, 22, slate) + rect(-6, -16, 17, 6, ink) +
      rect(23, -12, 9, 24, ink) + rect(30, -11, 3, 22, amber) + '</g>') +
    disc(41, 110, 7, rust) + disc(41, 110, 3, amber)
  return nightSky(day) + path('M0 112L29 95L85 123L294 107L340 77V180H0Z', slate) +
    path('M0 116L24 110L83 130L283 116L340 105V140H0Z', ink) +
    counter(day) + scope + device(screen, 74, 31, 205, 17 / 28)
}

function ambulance() {
  const red = '#ed5949', blue = '#6babff'
  const tire = x => group(x, 39, disc(0, 0, 7, ink) + disc(0, 0, 4, '#adbace') +
    moving('wheel', line('M0 -4V4M-4 0H4', slate, 1.5)) + disc(0, 0, 1.5, ink))
  const lights = [red, blue].map((color, i) => group(31 + 10 * i, 0,
    rect(0, -4, 10, 5, color, 1) + phased('beacon', -i * 1.3, disc(5, -2, 11, color + '52') +
      glow(5, -2, 7) + repeat(6, j => rect(-j * 3, 49 + j * 3, 12 - j, 2, color + 'c2'))))).join('')
  return group(245, 97, moving('ambulance',
    rect(2, 41, 84, 5, '#10162a99', 3) + path('M0 36V22L10 18L20 5H30V0H82Q87 0 87 5V37Z', '#ffefdb') +
    path('M14 19L22 8H32V19ZM36 8H47V19H36Z', slate) + path('M23 8H27L20 19H16Z', '#89aece') +
    rect(0, 25, 87, 6, red) + rect(-1, 35, 89, 4, '#8e9daf', 1) + rect(53, 4, 28, 27, '#ffefdb') +
    path('M63 7H70V14H77V21H70V28H63V21H56V14H63Z', red) + rect(0, 26, 6, 5, cream) +
    path('M0 26L-36 48H0Z', '#ffe9a348') + glow(1, 28, 18) + lights + tire(17) + tire(70)))
}

function legazpi(day) {
  const buildings = repeat(19, i => group(i * 19, 79 + i * 17 % 18,
    rect(0, 0, 20, 44, i % 2 ? slate : '#3c4157') + rect(-1, 0, 22, 3, ink) +
    repeat(6, j => rect(3 + j % 2 * 9, 6 + Math.floor(j / 2) * 8, 5, 4, (i + j) % 3 ? '#657389' : amber))))
  const mayon = path('M175 86Q242 69 274 21H281Q315 66 367 77V96H175Z', day ? '#536581' : '#383b65') +
    path('M274 21L259 58L276 33L265 71L300 76L281 21Z', '#31416078') +
    path('M274 21Q256 18 264 15Q247 6 216 10Q254 4 277 13Q288 15 281 21Z', '#f1e2c478')
  return shade(day ? '#7799b7' : '#1a3457', day ? '#ffda98' : '#ec9974') + mayon + buildings +
    rect(0, 120, 340, 60, day ? '#54647c' : '#232e48') +
    repeat(56, i => rect(i * 57 % 338, 126 + i * 17 % 52, 5 + i % 14, 1.6, i % 4 ? '#a6cfed35' : '#ffb36b79')) +
    repeat(6, i => rect(3 + i * 62, 153, 41, 3, '#eddec097'))
}

function city(day, screen) {
  const rain = repeat(2, i => phased('rain', -.8 * i,
    line(repeat(49, j => `M${j * 47 % 350} ${(j * 71 + i * 29) % 190 - 10}l-3 12`), '#d3eaff69')))
  return legazpi(day) + ambulance() + rain +
    device(screen, 39, 24, 193, 344 / 570)
}

const scenes = { sukli: bakery, 'bu-gwa': library, merkadogo: market, 'pieces-of-home': observatory, saro: city }

/** Render a single project into a clipped 340 × 180 SVG viewport. */
export function illustration({ name, theme, still, screen }) {
  return lightAndMotion(name, still) + scenes[name](theme === 'morning', screen)
}
