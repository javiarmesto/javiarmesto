// Refreshes the logbook drawing and the marked blocks of both READMEs with PUBLIC data only.
// A source that fails keeps its previous content. No dependencies. Run: node scripts/update.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { cyan, ink, magenta, muted, navy, page, text } from './notebook.mjs';

const USER = 'javiarmesto', MAIN = `${USER}/ALDC-AL-Development-Collection`;
const FEEDS = JSON.parse(readFileSync(new URL('./feeds.json', import.meta.url), 'utf8'));
const TOKEN = process.env.GITHUB_TOKEN;
const root = (p) => new URL(`../${p}`, import.meta.url);

async function api(path) {
  const r = await fetch(`https://api.github.com/${path}`, {
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'profile-readme', ...(TOKEN && { authorization: `Bearer ${TOKEN}` }) },
    signal: AbortSignal.timeout(30000),
  });
  if (!r.ok) throw new Error(`${r.status} ${path}`);
  return r.json();
}
// `is:public` is what keeps private and customer repositories out, whatever the token can see.
async function search(q) {
  const items = [];
  for (let page = 1; page <= 10; page++) {
    const r = await api(`search/issues?per_page=100&page=${page}&sort=created&order=desc&q=${encodeURIComponent(`${q} is:public`)}`);
    if (r.incomplete_results) throw new Error(`incomplete search: ${q}`);
    items.push(...r.items);
    if (items.length >= r.total_count || !r.items.length) return { total: r.total_count, items };
  }
  throw new Error('over 1000 results: split the search');
}
const repoOf = (i) => i.repository_url.split('/repos/')[1];
const md = (s) => s.replace(/[\r\n]+/g, ' ').replace(/([\\`*_[\]<>|])/g, '\\$1').trim();

function setBlock(file, name, body) {
  const src = readFileSync(root(file), 'utf8'), re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
  if (!re.test(src)) throw new Error(`${file}: block ${name} not found`);
  writeFileSync(root(file), src.replace(re, (_, a, b) => `${a}\n${body}\n${b}`));
}
const write = (langs, name, render) => { for (const l of langs) setBlock(l === 'en' ? 'README.md' : 'README.es.md', name, render(l)); };
const both = (name, render) => write(['en', 'es'], name, render);
const day = (iso, l) => new Date(iso).toLocaleDateString(l === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const L = {
  en: { loc: 'en-GB', title: 'Public logbook', chart: 'pull requests merged per month, public repos', stars: 'stars on my own repos', merged: 'public PRs merged', ms: 'merged into microsoft/*', note: 'a logbook, not a scoreboard', as: 'as of' },
  es: { loc: 'es-ES', title: 'Cuaderno de bitácora público', chart: 'pull requests fusionadas al mes, repos públicos', stars: 'estrellas en mis repos', merged: 'PRs públicas fusionadas', ms: 'aceptadas en microsoft/*', note: 'es una bitácora, no un marcador', as: 'a' },
};

function logbook(l, d) {
  const t = L[l], base = 330, top = 130, x0 = 500, step = 53, max = Math.max(...d.months.map((m) => m.n), 1);
  const facts = [[d.ms, t.ms], [d.stars, t.stars], [d.merged, t.merged]];
  const now = new Date();
  const body = [
    ...facts.map(([n, s], i) => text(150, 122 + i * 92, 64, 'serif', n, { anchor: 'end', fill: i ? ink : navy }) + text(172, 118 + i * 92, 20, 'mono', s, { fill: muted })),
    text(x0, 76, 19, 'mono', `[${t.chart}]`, { fill: muted }),
    `<path d="M${x0} ${base}H${x0 + 12 * step}" stroke="${ink}" stroke-width="1.5"/>`,
    ...d.months.map((m, i) => {
      const h = Math.round((m.n / max) * (base - top)), x = x0 + i * step + 13, r = Math.min(4, h);
      const bar = h ? `<path d="M${x} ${base}V${base - h + r}q0 ${-r} ${r} ${-r}h${27 - 2 * r}q${r} 0 ${r} ${r}V${base}z" fill="${navy}"/>` : '';
      const show = m.n && (m.n === max || i === 11);
      const name = new Date(`${m.key}-01T00:00:00Z`).toLocaleDateString(t.loc, { month: 'short', timeZone: 'UTC' }).slice(0, 3);
      return bar + (show ? text(x + 13, base - h - 10, 20, 'mono', m.n, { anchor: 'middle' }) : '') + text(x + 13, base + 28, 17, 'mono', name, { anchor: 'middle', fill: muted });
    }),
    `<path d="M${x0} ${base + 44}H${x0 + 12 * step}" fill="none" stroke="${cyan}" stroke-width="3" class="flow"/>`,
    text(64, 384, 32, 'hand', t.note, { fill: magenta, rotate: -2 }),
    text(x0 + 12 * step, 402, 16, 'mono', `[${t.as} ${day(now, l)}]`, { anchor: 'end', fill: muted }),
  ].join('\n');
  const desc = `${facts.map(([n, s]) => `${n} ${s}`).join('; ')}. ${t.chart}: ${d.months.map((m) => `${m.key} ${m.n}`).join(', ')}.`;
  return page({ w: 1200, h: 430, title: t.title, desc, body });
}

const jobs = {
  async logbook() {
    const merged = await search(`author:${USER} type:pr is:merged`);
    const own = await api(`search/repositories?per_page=100&q=${encodeURIComponent(`user:${USER} is:public fork:false`)}`);
    const now = new Date();
    const months = Array.from({ length: 12 }, (_, i) => {
      const key = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + i, 1)).toISOString().slice(0, 7);
      return { key, n: merged.items.filter((x) => x.closed_at.startsWith(key)).length };
    });
    const d = {
      months, merged: merged.total,
      ms: merged.items.filter((x) => repoOf(x).startsWith('microsoft/')).length,
      stars: own.items.reduce((a, r) => a + r.stargazers_count, 0),
    };
    // Skip the rewrite when only the date would change, so quiet days leave no commit.
    const key = JSON.stringify(d), stamp = root('assets/logbook.json');
    if (!existsSync(stamp) || readFileSync(stamp, 'utf8').trim() !== key) {
      for (const l of ['en', 'es']) writeFileSync(root(`assets/logbook.${l}.svg`), logbook(l, d));
      writeFileSync(stamp, `${key}\n`);
    }
    const ext = merged.items.filter((x) => { const o = repoOf(x).split('/')[0]; return o !== USER && o !== 'AL-Go-Workshop'; })
      .sort((a, b) => b.closed_at.localeCompare(a.closed_at)).slice(0, 5);
    both('upstream', (l) => ext.map((x) => `- [${md(x.title)}](${x.html_url}) · \`${repoOf(x)}\` · ${day(x.closed_at, l)}`).join('\n'));
  },
  async release() {
    const r = await api(`repos/${MAIN}/releases/latest`);
    both('release', (l) => `${l === 'en' ? 'Latest stable' : 'Última estable'}: [${md(r.tag_name.replace(/^aldc-v/, 'ALDC '))}](${r.html_url}) · ${day(r.published_at, l)}`);
  },
};
for (const f of FEEDS) {
  jobs[`${f.block}${f.lang ? `.${f.lang}` : ''}`] = async () => {
    const r = await fetch(f.url, { headers: { 'user-agent': 'Mozilla/5.0 (profile-readme)' }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error(`${r.status} ${f.url}`);
    const posts = parseFeed(await r.text()).slice(0, 4);
    if (!posts.length) throw new Error(`no entries in ${f.url}`);
    write(f.lang ? [f.lang] : ['en', 'es'], f.block, (l) => posts.map((p) => `- [${md(p.title)}](${p.link}) · ${day(p.date, l)}`).join('\n'));
  };
}
function parseFeed(xml) {
  const plain = (s = '') => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '')
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').trim();
  return [...xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/g)].map(([e]) => ({
    title: plain(e.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1]),
    link: plain(e.match(/<link>([\s\S]*?)<\/link>/)?.[1]) || plain(e.match(/<link[^>]*href="([^"]+)"/)?.[1]),
    date: plain(e.match(/<(pubDate|published)>([\s\S]*?)<\/\1>/)?.[2]),
  })).filter((p) => p.title && /^https:\/\/[^\s()<>]+$/.test(p.link) && !Number.isNaN(Date.parse(p.date)));
}

let failed = 0;
for (const [name, job] of Object.entries(jobs)) {
  try { await job(); console.log(`ok      ${name}`); } catch (e) { failed++; console.log(`::warning::${name} kept as it was: ${e.message}`); }
}
if (failed === Object.keys(jobs).length) process.exit(1);
