import { readdirSync, readFileSync } from 'node:fs'

const folder = new URL('../assets/icons/', import.meta.url)
const aliases = { 'C#': 'csharp', CSS: 'css3', HTML: 'html5', Vite: 'vitejs' }
const files = new Set(readdirSync(folder))
const paths = {
  Portfolio: 'M12 2a10 10 0 1 0 .01 0M2 12h20M12 2C6 7 6 17 12 22C18 17 18 7 12 2',
  Email: 'M2 5h20v14H2zM2 6l10 8L22 6',
  'System diagnostics': 'M2 12h5l3-9 4 18 3-9h5',
  'Hardware troubleshooting': 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  'Software troubleshooting': 'M2 4h20v16H2zM2 9h20M6 6.5h.5M9 6.5h.5M8 12l-2 2 2 2M16 12l2 2-2 2',
  'OS deployment': 'M12 2v11m-4-4 4 4 4-4M7 8H5L2 16v5h20v-5l-3-8h-2M2 16h20M17 18.5h1',
  'Network connectivity': 'M2 8Q12-1 22 8M6 12Q12 6 18 12M9 16Q12 13 15 16M12 20h.1',
  'Preventive maintenance': 'M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6'
}

// Embed assets so every card works from the GitHub image proxy and offline.
export function logo(name, x, y, size) {
  const file = (aliases[name] ?? name.toLowerCase().replace(/[ .]/g, '')) + '.svg'
  if (files.has(file)) {
    const content = readFileSync(new URL(file, folder), 'utf8').replaceAll('\r\n', '\n')
    const data = Buffer.from(content).toString('base64')
    return `<image x="${x}" y="${y}" width="${size}" height="${size}" href="data:image/svg+xml;base64,${data}"/>`
  }
  const d = paths[name] ?? 'M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18'
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24">
    <path d="${d}" stroke="#184453" stroke-width="1.9" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>`
}
