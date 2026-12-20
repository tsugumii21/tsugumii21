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

const motion = {
  sukli: ['8s ease-in-out', '0%,100%{transform:translateY(0)}35%,55%{transform:translateY(-12px)}'],
  'bu-gwa': ['2s linear', '0%{transform:translate(6px,-25px);opacity:0}15%,80%{opacity:.7}100%{transform:translate(-6px,26px);opacity:0}'],
  merkadogo: ['7s linear', '0%{opacity:0}10%,85%{opacity:1}32%{transform:translate(34px,-13px)}58%{transform:translate(63px,-5px)}100%{transform:translate(88px,-27px);opacity:0}'],
  'pieces-of-home': ['7s linear', '0%,42%{transform:translate(0,0);opacity:0}50%{opacity:1}72%,100%{transform:translate(-94px,44px);opacity:0}'],
  saro: ['3s ease-out', '0%{transform:scale(.6);opacity:0}20%{opacity:.9}100%{transform:scale(2);opacity:0}']
}

function lightAndMotion(name, still) {
  const [time, frames] = motion[name]
  const style = `<style>@media(prefers-reduced-motion:no-preference){
    .scene-${name}{animation:scene-${name} ${time} infinite}
    @keyframes scene-${name}{${frames}}
  }</style>`
  return `<defs><radialGradient id="scene-light"><stop stop-color="#fff6bb" stop-opacity=".85"/>
    <stop offset="1" stop-color="#ff8812" stop-opacity="0"/></radialGradient></defs>${still ? '' : style}`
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

function bakery(day, screen) {
  const rack = rect(8, 42, 194, 90, wood) + rect(12, 46, 186, 82, '#63302a') +
    repeat(12, i => group(17 + i % 4 * 45, 48 + Math.floor(i / 4) * 26,
      path('M0 19Q0 1 18 3Q36 1 36 19Z', i % 3 ? '#db843c' : '#eca451') +
      line('M13 4L8 12M21 4L16 12M29 5L24 13', cream, 2))) +
    repeat(3, i => rect(10, 67 + i * 26, 188, 5, '#b67649')) +
    path('M17 46H55L23 127H12ZM70 46H78L46 127H38Z', '#fff9df21')
  const receipt = moving('sukli', rect(32, 80, 40, 50, cream) +
    repeat(6, i => rect(38, 85 + i * 6, i % 2 ? 20 : 27, 2, '#806563')))
  const printer = rect(17, 109, 71, 46, ink, 5) + rect(20, 112, 65, 12, slate, 2) +
    rect(29, 113, 46, 3, ink) + receipt + rect(22, 116, 61, 8, slate) + disc(75, 142, 2, amber)
  return rect(0, 0, 340, 180, day ? '#deb377' : '#954331') +
    repeat(22, i => rect(i * 16, 0, 2, 132, '#46232548')) + rack +
    repeat(3, i => lamp(42 + i * 122, 28)) + counter(day) + printer +
    group(251, 93, path('M0 0H67L58 62H7Z', '#e3b16b') + rect(-2, 0, 71, 9, '#c2864b') +
      disc(33, 32, 15, rust) + path('M24 27H42Q42 40 33 39Q24 40 24 27', cream)) +
    device(screen, 143, 11, 71, 1280 / 583)
}

function skyline(day) {
  return rect(0, 0, 340, 180, day ? '#a8d6de' : '#253861') +
    repeat(20, i => group(i * 18, 52 + i * 17 % 35,
      rect(0, 0, 19, 100, day ? '#8296aa' : '#19243f') +
      repeat(16, j => rect(3 + j % 2 * 7, 5 + Math.floor(j / 2) * 8, 4, 4, (j + i) % 3 ? '#547299' : amber))))
}

function library(day, screen, mobile) {
  const rain = repeat(2, i => `<g class="scene-bu-gwa" style="animation-delay:-${i}s">` +
    line(repeat(60, j => `M${j * 47 % 350} ${(j * 71 + i * 29) % 170 - 20}l-3 11`), '#eefaff70') + '</g>')
  const shelf = rect(234, 0, 106, 136, wood) + repeat(24, i => {
    const height = 22 + i * 7 % 16
    return group(239 + i % 8 * 12, 41 + Math.floor(i / 8) * 44,
      rect(0, -height, 11, height, [pine, rust, '#d5934f', slate, '#975350'][i % 5]) +
      rect(1, -height + 5, 9, 2, cream) + rect(-1, 0, 12, 4, '#b9744c'))
  })
  return skyline(day) + rain + rect(25, 0, 8, 136, wood) + shelf + lamp(49, 32) + counter(day) +
    (mobile ? device(screen, 137, 11, 72, 1704 / 786) : device(screen, 68, 17, 190, 25 / 36)) +
    group(270, 128, rect(0, 17, 64, 12, pine) + rect(3, 19, 61, 7, cream) +
      rect(4, 5, 54, 12, rust) + rect(8, 7, 50, 7, cream))
}

function stall(x, y, scale, color) {
  return group(x, y, `<g transform="scale(${scale})">` + rect(0, 0, 76, 92, wood) +
    rect(5, 5, 66, 64, '#ffc177') + rect(10, 14, 56, 38, '#945041') +
    repeat(10, i => rect(i * 8 - 2, -10, 8, 25, i % 2 ? cream : color, 2)) +
    repeat(16, i => disc(9 + i % 8 * 8, 52 + Math.floor(i / 8) * 8, 5, [rust, amber, pine][i % 3])) +
    rect(-3, 64, 82, 6, color) + rect(4, 72, 68, 16, '#ad5f39') + '</g>')
}

function market(day, screen) {
  const canopy = path('M0 0H340L173 58H154Z', day ? '#aacac7' : slate) +
    repeat(7, i => line(`M${i * 56} 0L164 58`, ink, 2))
  const lanterns = repeat(8, i => group(14 + i * 44, 8 + i * 11 % 16,
    line('M0 -28V1', ink) + rect(-7, 0, 14, 21, rust, 6) + glow(0, 10, 16) + rect(-4, 20, 8, 3, ink)))
  const route = line('M65 165L99 152L128 160L153 138', cream, 3) +
    moving('merkadogo', disc(65, 165, 6, rust) + disc(65, 165, 3, cream))
  return skyline(day) + canopy + path('M116 93H238L340 180H0Z', day ? '#998982' : '#585572') +
    stall(100, 60, .56, rust) + stall(61, 56, .82, pine) + stall(-19, 49, 1.12, rust) +
    stall(171, 61, .6, pine) + stall(250, 49, 1.1, pine) + lanterns + route +
    device(screen, 183, 11, 71, 1280 / 583)
}

function observatory(day, screen) {
  const sky = rect(0, 0, 340, 180, day ? '#42577c' : '#101831') +
    repeat(105, i => disc(i * 97 % 340, i * 83 % 131, i % 5 ? .7 : 1.35, cream)) +
    moving('pieces-of-home', path('M125 6L93 25L95 22Z', cream)) +
    disc(301, 40, 25, '#d88254') + path('M290 18Q322 40 290 62Q328 71 326 40Q323 11 290 18', '#9b4e4e') +
    line('M261 58Q311 49 336 20', cream, 2)
  const scope = line('M41 110L15 167M41 110L65 167M41 110V161', ink, 5) +
    group(41, 106, '<g transform="rotate(-34)">' + rect(-38, -5, 48, 10, ink) +
      rect(-21, -10, 55, 20, '#adc7cc') + rect(23, -12, 9, 24, ink) + '</g>') + disc(41, 110, 7, rust)
  return sky + path('M0 112L29 95L85 123L294 107L340 77V180H0Z', slate) + counter(day) +
    scope + device(screen, 87, 27, 205, 17 / 28)
}

function city(day, screen, mobile) {
  const pin = (x, y) => group(x, y, moving('saro', disc(0, 0, 10, '#ff7c555c')) +
    path('M-7 4L0 15L7 4Z', rust) + disc(0, 0, 8, rust) + disc(0, 0, 4, cream))
  const hall = group(240, 77, path('M0 0L45 -29L90 0Z', '#e58e55') + rect(1, 0, 88, 5, cream) +
    rect(7, 5, 76, 49, wood) + repeat(5, i => rect(11 + 15 * i, 5, 9, 47, cream)) +
    rect(4, 52, 82, 4, amber) + rect(0, 56, 90, 5, cream))
  return skyline(day) + rect(0, 131, 340, 49, slate) + hall +
    repeat(8, i => rect(235 + i * 14, 150, 6, 22, '#bdc8be')) +
    pin(20, 39) + pin(282, 27) + pin(322, 51) +
    (mobile ? device(screen, 119, 11, 72, 844 / 390) : device(screen, 39, 24, 193, 344 / 570))
}

const scenes = { sukli: bakery, 'bu-gwa': library, merkadogo: market, 'pieces-of-home': observatory, saro: city }

/** Render a single project into a clipped 340 × 180 SVG viewport. */
export function illustration({ name, theme, still, screen, mobile }) {
  return lightAndMotion(name, still) + scenes[name](theme === 'morning', screen, mobile)
}
