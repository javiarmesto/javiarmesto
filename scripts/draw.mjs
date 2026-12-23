// Draws the static sketches (header and project map) in both languages. Run: node scripts/draw.mjs
import { writeFileSync } from 'node:fs';
import { cyan, ink, magenta, muted, navy, page, paper, text } from './notebook.mjs';

const T = {
  en: {
    meta: '[R&D + AI · VS Sistemas]   [Microsoft MVP · Business Central]   [Valencia]',
    line: 'I put AI to work inside real business processes.',
    steps: ['request', 'spec', 'agents build', 'review', 'extension'],
    note1: 'someone has to say yes', note2: '…and yes again',
    title: 'Javier Armesto González', desc: 'Hand-drawn flow from a request to a Business Central extension, with a human decision after the spec and another after the review.',
    mapTitle: 'What each project is for', mapDesc: 'ALDC, Ático, CIRCE and DELFOS drawn around Business Central, each with the question it answers.',
    erp: 'the ERP, in the middle',
    map: [
      ['ALDC', 'AL extensions, from spec to review', 'did we build what they asked for?'],
      ['Ático', 'ERP context inside Copilot Cowork', 'can I just ask the ERP?'],
      ['CIRCE', 'Copilot Studio agents, as code', 'who maintains this agent?'],
      ['DELFOS', 'Power BI with a squad of experts', 'is this number right?'],
    ],
  },
  es: {
    meta: '[I+D e IA · VS Sistemas]   [Microsoft MVP · Business Central]   [Valencia]',
    line: 'Llevo la IA a procesos de empresa reales.',
    steps: ['petición', 'spec', 'los agentes', 'revisión', 'extensión'],
    note1: 'alguien tiene que decir que sí', note2: '…y otra vez',
    title: 'Javier Armesto González', desc: 'Flujo dibujado a mano desde una petición hasta una extensión de Business Central, con una decisión humana tras la spec y otra tras la revisión.',
    mapTitle: 'Para qué sirve cada proyecto', mapDesc: 'ALDC, Ático, CIRCE y DELFOS alrededor de Business Central, cada uno con la pregunta que responde.',
    erp: 'el ERP, en el centro',
    map: [
      ['ALDC', 'Extensiones AL, de la spec a la revisión', '¿hemos hecho lo que pidieron?'],
      ['Ático', 'Contexto del ERP en Copilot Cowork', '¿y si se lo pregunto al ERP?'],
      ['CIRCE', 'Agentes de Copilot Studio, en código', '¿quién mantiene este agente?'],
      ['DELFOS', 'Power BI con un equipo de expertos', '¿este número está bien?'],
    ],
  },
};

const sheet = (x, y, lines) => `<path d="M${x} ${y}h58l18 18v72h-76z" fill="${paper}" stroke="${navy}" stroke-width="2.5"/><path d="M${x + 58} ${y}v18h18" fill="none" stroke="${navy}" stroke-width="2.5"/>` +
  Array.from({ length: lines }, (_, i) => `<path d="M${x + 13} ${y + 34 + i * 14}h${i % 2 ? 34 : 48}" stroke="${navy}" stroke-width="2"/>`).join('');
const gate = (x, y) => `<path d="M${x} ${y - 34}l34 34l-34 34l-34-34z" fill="${paper}" stroke="${magenta}" stroke-width="3"/><path d="M${x - 13} ${y + 1}l9 10l18-21" fill="none" stroke="${magenta}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const flow = (d) => `<path d="${d}" fill="none" stroke="${cyan}" stroke-width="4" class="flow"/>`;

function header(t) {
  const y = 420, label = (x, s) => text(x, y + 88, 21, 'mono', s, { anchor: 'middle', fill: navy });
  const body = [
    text(64, 76, 20, 'mono', t.meta, { fill: muted }),
    text(60, 172, 88, 'serif', t.title),
    text(64, 230, 36, 'italic', t.line, { fill: navy }),
    flow(`M146 ${y}H232`), flow(`M314 ${y}H376`), flow(`M452 ${y}H520`),
    flow(`M452 ${y - 6}C480 ${y - 6} 488 ${y - 46} 520 ${y - 46}`), flow(`M452 ${y + 6}C480 ${y + 6} 488 ${y + 46} 520 ${y + 46}`),
    flow(`M676 ${y - 46}C710 ${y - 46} 716 ${y - 6} 748 ${y - 6}`), flow(`M676 ${y}H748`), flow(`M676 ${y + 46}C710 ${y + 46} 716 ${y + 6} 748 ${y + 6}`),
    flow(`M842 ${y}H892`), flow(`M968 ${y}H1030`),
    sheet(68, y - 45, 2), sheet(236, y - 45, 4), gate(414, y),
    ...[-46, 0, 46].map((d) => `<rect x="524" y="${y + d - 15}" width="148" height="30" rx="3" fill="${paper}" stroke="${navy}" stroke-width="2.5"/><path d="M536 ${y + d}h${70 + d / 2}" stroke="${navy}" stroke-width="2"/><circle cx="656" cy="${y + d}" r="4" fill="${navy}"/>`),
    `<circle cx="792" cy="${y - 6}" r="32" fill="${paper}" stroke="${navy}" stroke-width="2.5"/><path d="M815 ${y + 17}l20 21" stroke="${navy}" stroke-width="5" stroke-linecap="round"/><path d="M776 ${y - 13}h32M776 ${y}h22" stroke="${navy}" stroke-width="2"/>`,
    gate(930, y),
    `<path d="M1036 ${y - 24}l44-22l44 22v48l-44 22l-44-22z" fill="${navy}"/><path d="M1036 ${y - 24}l44 22l44-22M1080 ${y - 2}v48" fill="none" stroke="${paper}" stroke-width="2"/>`,
    label(106, t.steps[0]), label(274, t.steps[1]), label(598, t.steps[2]), label(792, t.steps[3]), label(1080, t.steps[4]),
    text(330, 306, 34, 'hand', t.note1, { fill: magenta, rotate: -2 }),
    `<path d="M392 318C388 336 396 350 408 374M397 366l12 10l5-15" fill="none" stroke="${magenta}" stroke-width="2.5" stroke-linecap="round"/>`,
    text(884, 326, 34, 'hand', t.note2, { fill: magenta, rotate: -2 }),
    `<path d="M930 340C926 352 926 362 929 376M920 367l9 11l8-12" fill="none" stroke="${magenta}" stroke-width="2.5" stroke-linecap="round"/>`,
  ].join('\n');
  return page({ w: 1200, h: 560, title: t.title, desc: t.desc, body });
}

function map(t) {
  const W = 430, H = 124, at = [[48, 60], [722, 60], [48, 366], [722, 366]];
  const cards = t.map.map(([name, what, ask], i) => {
    const [x, y] = at[i], q = i < 2 ? y + H + 42 : y - 20;
    return `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="4" fill="${paper}" stroke="${navy}" stroke-width="2.5"/>` +
      text(x + 24, y + 56, 42, 'serif', name) + text(x + 24, y + 94, 22, 'italic', what, { fill: navy }) +
      text(x + 24, q, 33, 'hand', ask, { fill: magenta, rotate: -1.5 });
  });
  const body = [
    flow('M478 122C560 122 556 170 575 212'), flow('M722 122C640 122 644 170 625 212'),
    flow('M478 428C560 428 556 380 575 338'), flow('M722 428C640 428 644 380 625 338'),
    `<rect x="470" y="216" width="260" height="118" rx="4" fill="${navy}"/>`,
    text(600, 270, 29, 'serif', 'Business Central', { anchor: 'middle', fill: paper }),
    text(600, 304, 15, 'mono', `[${t.erp}]`, { anchor: 'middle', fill: '#CFE9EE' }),
    ...cards,
  ].join('\n');
  return page({ w: 1200, h: 550, title: t.mapTitle, desc: t.mapDesc, body });
}

for (const [lang, t] of Object.entries(T)) {
  writeFileSync(new URL(`../assets/header.${lang}.svg`, import.meta.url), header(t));
  writeFileSync(new URL(`../assets/map.${lang}.svg`, import.meta.url), map(t));
}
