// Shared drawing kit: paper, grid, inks and embedded fonts for every SVG in the profile.
import { readFileSync } from 'node:fs';

export const ink = '#111827', navy = '#25235F', cyan = '#25C8D8', magenta = '#C02B84', paper = '#F8F7F3', muted = '#5B6070';

const FONTS = { 'nb-serif': 'newsreader', 'nb-italic': 'newsreader-italic', 'nb-mono': 'jetbrains-mono', 'nb-hand': 'caveat' };
const font = (name) => readFileSync(new URL(`../assets/fonts/${FONTS[name]}.woff2`, import.meta.url)).toString('base64');

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const text = (x, y, size, family, str, { fill = ink, anchor = 'start', rotate = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-family="nb-${family}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${rotate ? ` transform="rotate(${rotate} ${x} ${y})"` : ''}>${esc(str)}</text>`;

// GitHub shows SVGs through <img>, so fonts must travel inside the file.
export function page({ w, h, title, desc, body }) {
  const faces = Object.keys(FONTS)
    .filter((f) => body.includes(`font-family="${f}"`))
    .map((f) => `@font-face{font-family:${f};src:url(data:font/woff2;base64,${font(f)}) format('woff2')}`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<defs><style>${faces}
.flow{stroke-dasharray:3 11;stroke-linecap:round;animation:run 1.6s linear infinite}
@keyframes run{to{stroke-dashoffset:-28}}
@media (prefers-reduced-motion:reduce){.flow{animation:none}}</style>
<pattern id="fine" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#ECE9E0"/></pattern>
<pattern id="grid" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="url(#fine)"/><path d="M120 0H0V120" fill="none" stroke="#DFDBCF"/></pattern></defs>
<rect width="${w}" height="${h}" rx="6" fill="${paper}"/><rect width="${w}" height="${h}" rx="6" fill="url(#grid)"/>
${body}
</svg>
`;
}
