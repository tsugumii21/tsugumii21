// The two framed medals share the same shelf and lighting.
const rep = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')

export const medals = `<defs>
<linearGradient id="wood" x2="0" y2="1"><stop stop-color="#362836"/><stop offset="1" stop-color="#704036"/></linearGradient>
<radialGradient id="haze"><stop stop-color="#faa547" stop-opacity=".47"/><stop offset="1" stop-color="#bc5d38" stop-opacity="0"/></radialGradient>
<linearGradient id="metal" x2=".94" y2=".6"><stop stop-color="#b77339"/><stop offset=".45" stop-color="#ffeaab"/><stop offset="1" stop-color="#d89548"/></linearGradient>
</defs><rect width="760" height="202" fill="url(#wood)"/>
${rep(32,i=>`<path d="M${i*24} 0v202" stroke="#291921" stroke-width="3" opacity=".32"/>`)}
<path d="M0 175H760V202H0" fill="#311e29"/><path d="M0 176H760" stroke="#d98955" stroke-width="6"/>
${rep(2,i=>`<g transform="translate(${i?570:190} 0)">
<ellipse cy="74" rx="200" ry="151" fill="url(#haze)"/>
<path d="M-45 0L-117 170H117L45 0" fill="#ffc468" opacity=".09"/>
<rect x="-60" y="-7" width="120" height="18" rx="6" fill="#182034"/><rect x="-48" y="7" width="96" height="5" fill="#ffecb0"/>
<path d="M-100 42H100V175H-100Z" fill="#301e24" stroke="#df9352" stroke-width="3"/><path d="M-92 50H92V167H-92Z" fill="${i?'#49212a':'#10273a'}" stroke="#feb761" stroke-width="1"/>
<g transform="translate(0 103)"><path d="M-25 21L-35 57L-18 51L-8 62L1 29L9 62L21 51L34 57L24 21Z" fill="${i?'#c85c41':'#4c8e9c'}"/>
<circle r="44" fill="url(#metal)"/><circle r="38" fill="${i?'#92382a':'#163650'}" stroke="#6f4327" stroke-width="2"/>
${rep(32,j=>`<path d="M0 -34v3" stroke="#ffdf94" transform="rotate(${j*11.25})"/>`)}
${i?`<path d="M-23 15L-9 -1L0 -17L9 -1L23 15ZM-4 -9L-1 -5L2 -8L6 -6L0 -17Z" fill="#ffd68b" fill-rule="evenodd"/><path d="M-24 20Q0 14 23 20M-18 -10l-6 -4M18 -10l6 -4M0 -23v-5" fill="none" stroke="#ffcd76" stroke-width="2"/>`:`<circle r="15" fill="#f7d697"/><ellipse rx="29" ry="8" transform="rotate(-31)" fill="none" stroke="#ffeabb" stroke-width="2"/><circle cx="-20" cy="-12" r="3" fill="#fff"/><path d="M11 -23l3 5 5 1-5 2-3 5-2-5-5-2 5-1Z" fill="#ffcb71"/>`}
</g>
${rep(2,n=>`<g transform="translate(${n?70:-70} 115) scale(${n?1:-1} 1)"><path d="M-12 22Q11 2 -5 -26" fill="none" stroke="#eebc6f"/>${rep(6,k=>`<path d="M0 0q-9 -2 -9 -10Q0 -7 0 0M1 -1q9 -6 8 -11Q0 -8 1 -1" transform="translate(${-Math.pow(k-2,2)*.94} ${12-k*7})" fill="#d9a658"/>`)}</g>`)}
<rect x="-112" y="170" width="224" height="7" fill="#c18446"/><rect x="-121" y="177" width="242" height="8" fill="#201726"/></g>`)}
${rep(2,i=>`<g transform="translate(${i?725:35} 164)"><path d="M-17 -15H17L13 12H-13Z" fill="#b96748"/>${rep(9,j=>`<path transform="rotate(${j*18-72} 0 -13)" d="M0 -12Q-17 -32 0 -55Q11 -35 0 -12" fill="${['#305552','#668065','#40726a'][j%3]}"/>`)}</g>`)}
<g transform="translate(380 175)">${rep(4,i=>`<rect x="${-42+5*(i%2)}" y="${-11*(i+1)}" width="77" height="10" rx="1" fill="${['#9d5849','#daa568','#4f7873','#693740'][i]}"/><path d="M-22 ${-11*i-9}v7" stroke="#fcd896" stroke-width="2"/>`)}</g>`
