// Merge strokes with the same paint. Eight overlapping phases keep the rain
// continuous without asking the browser to animate hundreds of individual drops.
const RAIN_PHASES = 8;
const RAIN_SECONDS = { slow: 2.3, fast: 1.45 };

function rainLayer(layer, speed, strokes) {
  const drops = [...strokes.matchAll(/<path d="([^"]+)"([^>]+)\/>/g)];
  const paint = drops[0]?.[2];
  if (!paint || drops.some(drop => drop[2] !== paint)) return layer;
  const bands = Array(RAIN_PHASES).fill('');
  drops.forEach(([, path], index) => { bands[index % RAIN_PHASES] += path; });
  const duration = RAIN_SECONDS[speed];
  const paths = bands.map((path, index) => {
    const delay = (-duration * index / RAIN_PHASES).toFixed(3);
    return `<path style="--delay:${delay}s" d="${path}"${paint}/>`;
  });
  return `<g class="rain" style="--fall:${duration}s">${paths.join('')}</g>`;
}

// SVG groups are nested in separate translated parents, so :nth-child would
// restart the sequence on every lantern, vine and puddle.
function stagger(body) {
  const offsets = new Map();
  return body.replace(/class="(swing|ivy|steam|ripple|pulse)"/g, (attr, key) => {
    const index = offsets.get(key) ?? 0;
    offsets.set(key, index + 1);
    const step = key === 'swing' ? 0.32 : 1.17;
    return `${attr} style="animation-delay:${(-step * index).toFixed(2)}s"`;
  });
}

const AMBIENCE = `
.rain path { animation: fall var(--fall) linear var(--delay) infinite }
@keyframes fall {
  0% { opacity:0; transform:translate(11px,-55px) }
  18%,82% { opacity:.94 }
  100% { opacity:0; transform:translate(-14px,70px) }
}
.ivy,.swing { transform-origin:0 0; animation: sway 3.8s ease-in-out infinite alternate }
.swing { animation-duration:2.6s }
@keyframes sway {
  from { transform:rotate(-1.65deg) }
  to { transform:rotate(1.65deg) }
}
.ripple { transform-box:fill-box; transform-origin:center; animation:ring 3.2s ease-out infinite }
@keyframes ring {
  0% { transform:scale(.25); opacity:0 }
  20% { opacity:.78 }
  100% { transform:scale(1.35); opacity:0 }
}
.steam { animation:rise 5.6s ease-in-out infinite }
@keyframes rise {
  0%,100% { transform:translate(-3px,1px); opacity:.39 }
  45% { transform:translate(4px,-7px); opacity:.88 }
  72% { transform:translate(1px,-4px); opacity:.6 }
}`;

const PROJECTS = {
  sukli: `
.print { animation:feed 9s ease-in-out infinite }
@keyframes feed {
  0%,100% { transform:translateY(0) }
  28%,54% { transform:translateY(-18px) }
}`,
  'bu-gwa': `
.page { transform-box:fill-box; transform-origin:left center; animation:leaf 9.8s ease-in-out infinite }
@keyframes leaf {
  0%,28%,82%,100% { transform:skewY(0) scaleX(1) }
  52% { transform:skewY(-3deg) scaleX(.92) }
}`,
  merkadogo: `
.go { animation:route 9s linear infinite }
@keyframes route {
  0% { transform:translate(0,0); opacity:0 }
  7%,86% { opacity:1 }
  50% { transform:translate(291px,-46px) }
  70% { transform:translate(406px,-36px) }
  94%,100% { transform:translate(525px,-106px); opacity:0 }
}`,
  'pieces-of-home': `
.star { animation:comet 12s linear -5s infinite }
@keyframes comet {
  0%,50% { transform:translate(982px,10px); opacity:0 }
  57% { opacity:.85 }
  71%,100% { transform:translate(682px,130px); opacity:0 }
}`,
  saro: `
.pulse { transform-box:fill-box; transform-origin:center; animation:beacon 4.2s ease-out infinite }
@keyframes beacon {
  0% { transform:scale(.55); opacity:0 }
  22% { opacity:.92 }
  100% { transform:scale(1.63); opacity:0 }
}`,
};

/** Add motion to the inner markup of one still café scene. */
export function animate(name, body) {
  const scene = body.replace(/<g class="rain-(slow|fast)">([\s\S]*?)<\/g>/g, rainLayer);
  const css = AMBIENCE + (PROJECTS[name] ?? '');
  return `<style>@media (prefers-reduced-motion:no-preference) {${css}
}</style>${stagger(scene)}`;
}
