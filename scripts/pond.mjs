// All geometry uses the same 380 × 330 viewBox, including the local tail pivots.
const each = (n,f) => Array.from({length:n},(_,i) => f(i)).join('')
const at = (x,y,a,s,art) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${art}</g>`
const stops = colors => colors.map((c,i) => `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')
const defs = `<defs>
<radialGradient id="depth" cx=".59" cy=".54" r=".64">${stops(['#1a626b','#16445b','#112640','#101c2c'])}</radialGradient>
<radialGradient id="aura"><stop stop-color="#ffeb93" stop-opacity=".95"/><stop offset=".33" stop-color="#ffae47" stop-opacity=".43"/><stop offset="1" stop-color="#ec603a" stop-opacity="0"/></radialGradient>
<linearGradient id="carp" x2=".16" y2="1">${stops(['#fffdf2','#fcecd1','#c7beba','#8994a2'])}</linearGradient>
<linearGradient id="fire" x2="0" y2="1">${stops(['#ffad48','#ff6028','#d12b1a'])}</linearGradient>
<linearGradient id="jade" x2=".22" y2="1">${stops(['#91b876','#358570','#154454'])}</linearGradient>
<linearGradient id="koiPetal" x2="0" y2="1">${stops(['#fffad2','#ffa696','#b43666'])}</linearGradient>
<linearGradient id="stone" x2=".03" y2="1">${stops(['#838592','#4a4e67','#282945'])}</linearGradient>
<path id="bodyFish" d="M53 11Q50 18 37 17C10 14 1 3 -41 15Q-48 14 -45 9C-27 0 -11 -15 19 -13Q41 -10 51 4Q54 7 53 11Z"/>
<clipPath id="skin"><use href="#bodyFish"/></clipPath>
<path id="frond" d="M0 0Q15 -14 47 -2Q23 10 0 0"/>
<g id="lotusLeaf"><path d="M0 0L23 -4A24 19 0 1 0 19 11Z" fill="url(#jade)" stroke="#143445" stroke-width="1.3"/><path d="M0 0L22 -5M0 0L12 -15M0 0L-6 -17M0 0L-19 -9M0 0L-22 4M0 0L-12 16M0 0L6 17" stroke="#b4ce81" stroke-width=".8" opacity=".42"/></g>
<path id="flower" d="M0 0Q-12 -7 0 -22Q12 -6 0 0" fill="url(#koiPetal)" stroke="#fbc5a5" stroke-width=".6"/>
<g id="maple"><path d="M0 0L-14 1L-8 -4L-18 -9L-6 -8L-10 -20L-2 -12L0 -27L4 -12L12 -19L8 -7L18 -9L9 -3L15 3Z"/><path d="M0 6L1 -19M-9 -12L0 -2L9 -11" stroke="#ffce70" stroke-width=".9" fill="none" opacity=".68"/></g></defs>`
function fish(isGold){
 const spot = isGold?`<path fill="url(#fire)" d="M-49 7L-32 -5Q-27 0 -28 5T-22 15L-40 22ZM-13 -13Q-15 -6 -8 -2T-2 12L14 14Q9 6 18 4T14 -17ZM28 -15L26 -6Q22 3 32 4T41 13L58 14L53 -10Z"/>`:
 `<path fill="#253041" d="M-39 4Q-30 6 -30 13L-17 12Q-25 7 -19 -2L-25 -5ZM-5 -13L-8 -4L1 0L11 -1L10 -17ZM7 13L16 4L24 6L20 17ZM42 8L58 6L58 21L46 14Z"/><path fill="url(#fire)" d="M-18 -9L-18 4L-9 9L-4 1L-8 -11ZM27 -11Q15 -4 26 2T44 0L47 -8Z"/>`
 const fin = `<g class="fin"><path d="M0 0Q-7 -17 -25 -17Q-20 -2 0 0" fill="#ffe6bb" opacity=".88"/><path d="M-20 -14L-4 -3L-15 -8" stroke="#d87940" fill="none"/></g>`
 return `<g><use href="#bodyFish" transform="translate(4 8)" fill="#051933" opacity=".44"/>
 <g transform="translate(-39 11)"><g class="sweep"><path d="M6 -4Q-11 -2 -18 12Q-35 20 -37 40Q-25 30 -20 28Q-19 44 -10 48Q-12 37 -9 25Q-11 12 4 3Z" fill="url(#carp)"/><path d="M4 -3Q-8 0 -16 14L-9 18Q-6 10 4 2" fill="url(#fire)"/><path d="M-15 16L-31 33M-15 17L-24 30M-15 17L-13 40M-14 16L-16 31" stroke="#c58064" opacity=".8"/></g></g>
 ${at(22,-8,5,.97,fin)}<g transform="translate(22 12) scale(1 -1) rotate(-20)">${fin}</g>
 ${at(-15,7,210,.56,fin)}
 <use href="#bodyFish" fill="url(#carp)"/><g clip-path="url(#skin)">${spot}
 <path d="M-40 9Q4 -9 33 2" stroke="#fff6cc" stroke-width="2" stroke-linecap="round" fill="none" opacity=".55"/>
 ${each(4,j => each(8,i => `<path d="M${-18+5*i+(j%2)*2} ${j*4-8}q-4 2 0 4" stroke="#914923" stroke-width=".8" opacity=".21" fill="none"/>`))}
 <path d="M-28 7Q-6 -1 10 0Q2 -9 -12 -4Z" fill="#fff2cf" opacity=".7"/></g>
 <path d="M33 -6Q23 -3 28 5M28 8Q28 14 35 16M51 7Q57 3 56 1M50 13Q52 18 56 19" fill="none" stroke="#ae7752" stroke-width="1.2"/>
 <g fill="#162134" stroke="#ffebae" stroke-width="1"><circle cx="44" cy=".6" r="2.2"/><circle cx="40" cy="14" r="2.1"/></g></g>`
}
const pair = `<g transform="translate(188 177)"><g class="swim">${at(0,-80,0,1.02,fish(true))}${at(-5,72,179,.93,fish(false))}</g></g>`
const stoneLamp = `<g transform="translate(314 54) scale(.85)">
<path d="M-58 85L-44 59L-26 52L-9 56L4 40L24 42L36 19L77 4V90Z" fill="#0e2135"/>
<path d="M-58 79L-39 57L-13 52L-27 70L-9 80M4 42L26 39L29 50L15 48M34 21L64 6L49 29" fill="#475269"/>
<path d="M-37 62L-15 47H17L34 63L29 67H-37Z" fill="url(#stone)"/>
<path d="M-14 54L-10 22H11L14 54Z" fill="url(#stone)"/>
<path d="M-8 51L-6 26H-2L-4 51" fill="#a49789"/>
<path d="M-27 14H27L23 23H-23Z" fill="url(#stone)" stroke="#232235"/>
<path d="M-20 -14H20V14H-20Z" fill="#342737"/>
<path d="M-16 -12H5V11H-16ZM9 -12H16V11H9Z" fill="#ffd775"/>
<path d="M-6 -13V12M-16 -2H17" stroke="#965034" stroke-width="2"/>
<path d="M-43 -14Q-18 -21 -10 -34H10Q16 -22 43 -14L32 -10H-34Z" fill="url(#stone)" stroke="#242038"/>
<path d="M-42 -15Q-12 -25 -9 -33H7Q0 -21 -28 -14" fill="#838599"/>
<path d="M-9 -34L0 -42L9 -34" fill="#77778c"/>
<path d="M0 -57C-5 -47 -12 -46 -5 -39H6Q12 -45 0 -57" fill="url(#stone)"/>
<circle class="flame" r="66" fill="url(#aura)"/>
<path d="M-45 79L-27 67L-7 71L12 58L40 61L57 44L85 39V87H-59Z" fill="#0e2938"/>
<path d="M-45 78L-28 68L-11 72L-32 73M-3 69L11 58L36 61L16 65" fill="#647376"/>
<g class="mirror">${each(16,i => `<rect x="${Math.cos(i*1.85)*10-i*.5-8}" y="${87+i*5}" width="${19+Math.sin(i*2)*12+i*.7}" height="${i%3?2:3}" rx="1.3" fill="#ffcd77" opacity="${.88-i*.039}"/>`)}</g></g>`
function lily(x,y,angle,s){
 return at(x,y,angle,s,`<ellipse cy="5" rx="25" ry="19" fill="#08172e" opacity=".5"/><use href="#lotusLeaf"/>`)
}
function blossom(x,y,s){
 return at(x,y,0,s,`<g class="bob">${each(9,i => at(0,0,40*i,1,'<use href="#flower"/>'))}${each(6,i => at(0,0,60*i+16,.65,'<use href="#flower"/>'))}<circle r="4" fill="#ffd045"/></g>`)
}
const plants = `${lily(74,279,-33,1.25)}${lily(111,303,220,1.0)}${lily(52,325,110,1.32)}${lily(45,250,-80,.72)}${lily(128,271,225,.57)}${blossom(89,276,1.04)}
${lily(352,249,145,1.1)}${lily(373,292,-74,1.7)}${lily(320,307,72,.79)}${blossom(354,279,.82)}${lily(75,81,17,.61)}${lily(55,57,-24,.95)}`
const foliage = `<path d="M58 -12Q150 15 246 1M123 6Q160 26 195 27M399 -10L356 15L333 40" stroke="#17202e" stroke-width="6" fill="none"/>
${each(38,i => at(i<27?58+i*6.5:328+(i-27)*6,Math.sin(i*.31)*14+(i%3)*8,100+i*57,.56+i%6*.093,`<use href="#maple" fill="${['#aa3a2e','#eb5328','#883039','#ed7532','#f9a747'][i%5]}"/>`))}
${each(9,i => at(394,88+i*4,120+i*13,1+i%3*.29,`<use href="#frond" fill="${['#396849','#244e4b','#93a953'][i%3]}"/>`))}`
const pond = `${defs}
<rect x="-90" y="-90" width="560" height="510" fill="#101c2c"/><rect width="380" height="330" fill="url(#depth)"/>
${each(60,i => `<path d="M${(i*193.5)%375} ${(i*49)%330}q7 -2 ${8+i%9*3} 0" stroke="#83d8cb" stroke-width="1.1" fill="none" opacity="${.05+i%6*.03}"/>`)}
${each(5,i => `<ellipse cx="182" cy="177" rx="${54+i*19}" ry="${51+i*18}" stroke="#92e8df" opacity=".18" stroke-width="1.1" fill="none" stroke-dasharray="40 11 20 80 10 40" transform="rotate(${75*i} 182 177)"/>`)}
${pair}${stoneLamp}${plants}
${[[92,140],[231,211],[149,56],[310,232],[162,299]].map(([x,y],i) => at(x,y,0,1,`<g fill="none" stroke="#a8eee1" stroke-width="1.1"><ellipse class="rpl" opacity=".2" rx="24" ry="17" style="animation-delay:-${.7*i}s"/><ellipse class="rpl" opacity=".2" rx="20" ry="14" style="animation-delay:-${.7*i+.45}s"/></g>`)).join('')}
${[[106,192,-20,.59],[223,47,63,.55],[253,273,119,.64],[156,307,78,.46],[78,120,132,.36]].map(([x,y,r,s],i) => at(x,y,r,s,`<g class="adrift" style="animation-delay:-${i}s"><use href="#maple" fill="${i%2?'#f19629':'#ec5f26'}"/></g>`)).join('')}
${each(16,i => at(62+(i*113)%310,28+(i*67)%280,0,.5+(i%4)*.25,`<g class="spark" style="animation-delay:-${i*.56}s"><circle r="9" fill="url(#aura)" opacity=".56"/><circle r="1.3" fill="#fff5a4"/></g>`))}
${foliage}`

const waves = `<style>@media(prefers-reduced-motion:no-preference){
.garden .swim{animation:circlePond 16s linear infinite}
.garden .sweep{animation:tailStroke 1.6s ease-in-out infinite}
.garden .fin{animation:finBeat 2s ease-in-out infinite}
.garden .bob{animation:floatPetal 4s ease-in-out infinite}
.garden .rpl{animation:waterRing 4s ease-out infinite}
.garden .spark{animation:floatLight 4s ease-in-out infinite}
.garden .adrift{animation:leafFlow 8s ease-in-out infinite}
.garden .flame{animation:lampGlow 4s ease-in-out infinite}
.garden .mirror{animation:goldWake 4s ease-in-out infinite}
@keyframes circlePond{from{transform:rotate(-38deg)}to{transform:rotate(322deg)}}
@keyframes tailStroke{0%,100%{transform:rotate(-13deg)}50%{transform:rotate(16deg)}}
@keyframes finBeat{50%{transform:rotate(16deg) scale(.91)}}
@keyframes floatPetal{50%{transform:translate(2px,-2px) rotate(6deg)}}
@keyframes waterRing{0%{opacity:0;transform:scale(.04)}16%{opacity:.48}100%{opacity:0;transform:scale(1.36)}}
@keyframes floatLight{0%,100%{opacity:.17}48%{opacity:1;transform:translate(-4px,-8px)}}
@keyframes leafFlow{50%{transform:translate(12px,-7px) rotate(26deg)}}
@keyframes lampGlow{50%{opacity:.76}}
@keyframes goldWake{50%{transform:translateX(5px);opacity:.6}}
}</style>`

/** Frame the pond beside the figures or above them on a narrow screen. */
export function garden({ mobile, theme, still }) {
  const [x, w, h] = mobile ? [0, 360, 296] : [380, 380, 347]
  const iris = mobile ? '<ellipse cx="187" cy="0" rx="432" ry="296"/>' :
    '<ellipse cx="380" cy="184" rx="323" ry="382"/>'
  const art = `<svg width="${w}" height="${h}" class="garden" overflow="hidden"
    viewBox="0 0 380 330" preserveAspectRatio="xMidYMid slice">${still ? '' : waves}${pond}</svg>`
  const fade = `<linearGradient id="dusk" x2="${mobile ? 0 : 1}" y2="${mobile ? 1 : 0}">
    <stop offset="${mobile ? .82 : .10}" stop-color="#101c2c" stop-opacity="${mobile ? 0 : 1}"/>
    <stop offset="${mobile ? 1 : .30}" stop-color="#101c2c" stop-opacity="${mobile ? 1 : 0}"/>
  </linearGradient>`
  const scene = theme === 'morning'
    ? `<clipPath id="iris">${iris}</clipPath><g clip-path="url(#iris)">${art}</g>`
    : `${art}${fade}<rect width="${w}" height="${h}" fill="url(#dusk)"/>`
  return `<g transform="translate(${x} 0)">${scene}</g>`
}
