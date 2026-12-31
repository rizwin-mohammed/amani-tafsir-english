// Builds the static site into dist/ from content/ and data/.
// Usage: node scripts/build.mjs   (BASE=/sub/path to serve from a sub-folder)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { marked } from 'marked';

// The content files are plain Markdown. Any raw HTML in them is shown as text, never run, and links
// may only go to web pages, e-mail or places on this site, so a bad edit cannot put a script on the site.
const SAFE_URL = /^(https?:|mailto:|#|\/|\.\.?\/|[^:/?#]+(?:[/?#]|$))/i;
if (typeof marked.use === 'function') {
  marked.use({
    walkTokens(token) {
      if (token.type === 'html') { token.text = esc(token.text); token.raw = token.text; }
      if (token.type === 'link' || token.type === 'image') {
        const href = String(token.href || '')
          .replace(/&#x([0-9a-f]+);?/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
          .replace(/&#(\d+);?/g, (m, d) => String.fromCodePoint(Number(d)))
          .replace(/[\s\u0000-\u001f]+/g, '');
        if (!SAFE_URL.test(href)) token.href = '#';
      }
    },
  });
}

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'dist');
const BASE = (process.env.BASE ?? '/amani-tafsir-english').replace(/\/$/, '');
const REPO = 'rizwin-mohammed/amani-tafsir-english';
const SITE_NAME = 'Amani Tafsir in English';
// While the site is a preview, keep it out of search engines.
const PREVIEW = process.env.PREVIEW !== '0';

const DUAS_FILE = path.join(ROOT, 'content/en/duas/duas.json');
const DUAS = fs.existsSync(DUAS_FILE) ? JSON.parse(fs.readFileSync(DUAS_FILE, 'utf8')) : null;
// Other languages for the duas (chapter 3 of Rizwin's collection), shown when the reader picks one.
const DUA_TR_FILE = path.join(ROOT, 'content/en/duas/translations.json');
const DUA_TR = fs.existsSync(DUA_TR_FILE) ? JSON.parse(fs.readFileSync(DUA_TR_FILE, 'utf8')) : { languages: [], tr: {}, notes: {} };
// Titles, the story of how each dua was taught, its benefits and the full hadith (Rizwin's companion guide).
const DUA_ST_FILE = path.join(ROOT, 'content/en/duas/stories.json');
const DUA_ST = fs.existsSync(DUA_ST_FILE) ? JSON.parse(fs.readFileSync(DUA_ST_FILE, 'utf8')).stories : {};
const quran = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/quran-uthmani.json'), 'utf8'));

const STATUS = {
  draft: { label: 'Draft, not yet reviewed', cls: 'draft' },
  checked: { label: 'Checked, waiting for final review', cls: 'checked' },
  approved: { label: 'Reviewed and approved', cls: 'approved' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const read = (p) => fs.readFileSync(p, 'utf8');
const readJson = (p) => JSON.parse(read(p));
const pad3 = (n) => String(n).padStart(3, '0');

function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const AR = '\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF';
const ML = '\\u0D00-\\u0D7F';
const arRun = new RegExp(`[${AR}][${AR}\\s()\\[\\]،؛.:]*[${AR})]|[${AR}]`, 'g');
const mlRun = new RegExp(`[${ML}][${ML}\\u200C\\u200D\\s()\\-–,.;:'"!?]*[${ML}\\u200C\\u200D)]|[${ML}]`, 'g');

// Mark Arabic and Malayalam runs in text (not inside tags) so they get the right font and direction.
function markScripts(html) {
  return html.replace(/>([^<]+)</g, (m, text) => {
    const t = text
      .replace(arRun, (r) => `<span lang="ar" dir="rtl">${r}</span>`)
      .replace(mlRun, (r) => `<span lang="ml">${r}</span>`);
    return `>${t}<`;
  });
}

function slug(s) {
  return s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section';
}

// Markdown to HTML, with anchors on headings and styling for translator's notes and page markers.
function md(src, used = new Set()) {
  let html = marked.parse(src);
  html = html.replace(/<h([23])>(.*?)<\/h\1>/g, (m, lvl, inner) => {
    let id = slug(inner);
    while (used.has(id)) id += '-x';
    used.add(id);
    return `<h${lvl} id="${id}" data-anchor="${id}">${inner}</h${lvl}>`;
  });
  html = html.replace(/<em>\[TN:(.*?)\]<\/em>/gs, '<span class="tn" title="Translator\'s note">[TN:$1]</span>');
  html = html.replace(/<em>\[DOUBT:(.*?)\]<\/em>/gs, '<span class="doubt" title="Not yet settled: waiting for the reviewer">[DOUBT:$1]</span>');
  html = html.replace(/<em>\[p\. ?(\d+)\]<\/em>/g, '<span class="page" title="Page in the Malayalam book">p. $1</span>');
  return markScripts(html);
}

// Applies the reader's saved theme and text size before the page is drawn (no flash of the wrong theme).
const THEME_JS = `(function(){var d=document.documentElement,s={};try{s=JSON.parse(localStorage.getItem('amani-tafsir:reader'))||{};if(!s.theme)s.theme=localStorage.getItem('amani-tafsir:theme');if(s.ml===undefined){var o=JSON.parse(localStorage.getItem('amani-tafsir:v1')||'{}');if(o&&o.prefs&&o.prefs.showMl===false)s.ml=false}}catch(e){}d.dataset.theme=s.theme==='dark'||s.theme==='sepia'?s.theme:'light';d.dataset.size=/^(xs|s|m|l|xl)$/.test(s.size)?s.size:'m';d.dataset.lh=/^(xs|s|m)$/.test(s.lh)?s.lh:'s';d.dataset.ar=/^(xs|s|m|l)$/.test(s.ar)?s.ar:'s';[['arText','ar'],['ml','ml'],['words','words'],['comm','comm']].forEach(function(k){if(s[k[0]]===false)d.classList.add('hide-'+k[1])})})()`;

// Visit counter: GoatCounter (no cookies, nothing personal kept). On when GOATCOUNTER is set (the publish
// step in .github/workflows/deploy.yml sets it); it counts visits to every page, so each surah and each
// dua page separately. Counts are at https://<GOATCOUNTER>.goatcounter.com
const GOATCOUNTER = process.env.GOATCOUNTER ?? '';
const GC_URL = /^[a-z0-9-]+$/.test(GOATCOUNTER) ? `https://${GOATCOUNTER}.goatcounter.com` : '';

// Content Security Policy: the browser runs only this site's own scripts (and the counter), so even a
// bad edit to the text cannot run code on readers' devices.
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${crypto.createHash('sha256').update(THEME_JS).digest('base64')}'${GC_URL ? ' https://gc.zgo.at' : ''}`,
  "style-src 'self' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  `img-src 'self' data:${GC_URL ? ' ' + GC_URL : ''}`,
  `connect-src 'self' https://api.github.com${GC_URL ? ' ' + GC_URL : ''}`,
  // Arabic recitation in the audio player: Mishary Alafasy, one file per verse, from EveryAyah.
  "media-src https://everyayah.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://github.com",
].join('; ');

function layout({ title, body, rel = '', description = '', wide = false, index = false, listen = false }) {
  const canonical = `${BASE}/${rel}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description || 'English translation of Muhammad Amani Moulavi\'s Malayalam tafsir of the Holy Quran.')}">
${PREVIEW ? '<meta name="robots" content="noindex">' : ''}
<script>${THEME_JS}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Inter:wght@400;600&family=Noto+Naskh+Arabic:wght@400;600&family=Noto+Sans+Malayalam:wght@400;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${BASE}/assets/style.css">
<link rel="manifest" href="${BASE}/manifest.webmanifest">
<meta name="theme-color" content="#1f5e63">
<link rel="icon" href="${BASE}/assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${BASE}/assets/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Amani Tafsir">
</head>
<body data-base="${BASE}" data-page="${esc(rel)}" data-repo="${REPO}">
<a class="skip-link" href="#main">Skip to main content</a>${listen ? '\n<a class="skip-link" href="#listen-bar">Skip to the audio player</a>' : ''}
<header class="top">
  ${index ? `<button type="button" class="index-btn" id="index-open" aria-controls="side-index" aria-expanded="false" title="Contents of this surah"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg><span class="index-label">Contents</span></button>` : ''}
  <a class="brand" href="${BASE}/en/">${SITE_NAME}</a>
  <nav aria-label="Site">
    <a href="${BASE}/en/">Surahs</a>
    <a href="${BASE}/en/search/">Search</a>
    <a href="${BASE}/en/bookmarks/"><span class="wide-only">My bookmarks</span><span class="narrow-only">Bookmarks</span></a>
    <a href="${BASE}/en/about/">About</a>
    <button type="button" class="settings-btn share-btn" id="share-open" aria-label="Share this page" title="Share this page"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg><span class="settings-label">Share</span></button>
    <button type="button" class="settings-btn" id="settings-open" aria-label="Reading settings" aria-haspopup="dialog" aria-controls="settings-panel" title="Reading settings"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="16" cy="7" r="2.2" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="10" cy="17" r="2.2" stroke="currentColor" stroke-width="2" fill="none"/></svg><span class="settings-label">Settings</span></button>
  </nav>
</header>
${PREVIEW ? '<div class="preview-bar">Preview. This site is still being built and reviewed; please do not share it yet.</div>' : ''}
<main id="main" tabindex="-1"${wide ? ' class="wide"' : ''}>
${body}
</main>
<footer aria-label="About this page">
  <p>Translated from <em>Vishuddha Quran Vivaranam</em> by Muhammad Amani Moulavi.
  <a href="https://github.com/${REPO}/issues/new?title=${encodeURIComponent('Mistake on ' + title)}&body=${encodeURIComponent('Page: ' + canonical + '\n\nWhat is wrong:\n\nWhat it should say:\n')}">Report a mistake</a></p>
  <p class="review-switch"><button type="button" id="review-toggle">Reviewer mode: off</button></p>
</footer>
<script src="${BASE}/assets/app.js" defer></script>
<script src="${BASE}/assets/review.js" defer></script>
${listen ? `<script src="${BASE}/assets/listen.js" defer></script>` : ''}
${GC_URL ? `<script data-goatcounter="${GC_URL}/count" async src="https://gc.zgo.at/count.js"></script>` : ''}
</body>
</html>
`;
}

// The audio player on surah pages (site/assets/listen.js runs it). Once the script has checked that
// this browser can speak, it stays fixed at the bottom of the screen so its buttons are always in reach.
function listenBar() {
  return `<section class="listen-bar" id="listen-bar" aria-labelledby="listen-h" data-state="stopped" tabindex="-1">
<h2 class="visually-hidden" id="listen-h">Audio player</h2>
<p class="listen-status" role="status" aria-live="polite">Listening needs JavaScript. A screen reader can still read the page.</p>
<div class="listen-controls" hidden>
<p class="listen-now"></p>
<div class="listen-main">
<button type="button" class="listen-btn icon" data-listen="prev" aria-label="Previous verse or paragraph"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor"/></svg></button>
<button type="button" class="listen-btn play" data-listen="play" aria-label="Play"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M7 5l12 7-12 7z" fill="currentColor"/></svg><span class="lbl">Play</span></button>
<button type="button" class="listen-btn play" data-listen="pause" aria-label="Pause" hidden><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><span class="lbl">Pause</span></button>
<button type="button" class="listen-btn icon" data-listen="next" aria-label="Next verse or paragraph"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor"/></svg></button>
<button type="button" class="listen-btn icon" data-listen="stop" aria-label="Stop (your place is kept)" disabled><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M6 6h12v12H6z" fill="currentColor"/></svg></button>
<button type="button" class="listen-btn icon more" aria-expanded="false" aria-controls="listen-more" aria-label="Listening options" title="Listening options"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
<button type="button" class="listen-btn icon listen-min" data-listen="min" aria-label="Make the player small" title="Make the player small"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>
<button type="button" class="listen-btn listen-max" data-listen="max" aria-label="Show the full player" title="Show the full player" hidden><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg><span class="lbl">Player</span></button>
</div>
<div class="listen-more" id="listen-more" hidden>
<div class="listen-from"><label for="listen-from">Start from</label><select id="listen-from"></select><button type="button" class="listen-go" data-listen="go">Play from here</button></div>
<span class="listen-field"><label for="listen-rate">Speed</label><select id="listen-rate"><option value="0.75">Slow</option><option value="0.9">A little slow</option><option value="1">Normal</option><option value="1.15">A little fast</option><option value="1.3">Fast</option><option value="1.5">Very fast</option></select></span>
<span class="listen-field"><label for="listen-voice">Voice</label><select id="listen-voice"></select></span>
<span class="listen-field"><label for="listen-ar-mode">Arabic verses</label><select id="listen-ar-mode"><option value="recite">Recitation (Mishary Alafasy)</option><option value="voice">Device’s Arabic voice</option><option value="off">Skip the Arabic</option></select></span>
<span class="listen-field listen-ar"><input type="checkbox" id="listen-only"><label for="listen-only">Recitation only (skip the English)</label></span>
<p class="listen-ar-note"></p>
<p class="listen-help">Plays each verse recited in Arabic by Mishary Rashid Alafasy, then reads the English with your device’s own voice. Malayalam is skipped. The recitation needs an internet connection; offline, the device’s Arabic voice is used if it has one. Your place is remembered on this device, so Play continues where you stopped. Previous and Next move one verse or paragraph; the speaker button next to any verse or heading starts there. Under each verse, Recitation plays only its Arabic and Translation reads only its English.</p>
<p class="listen-help">Recitation audio: <a href="https://everyayah.com/" rel="noopener">EveryAyah.com</a>.</p>
<p class="listen-close"><button type="button" class="listen-go" data-listen="close">Close options</button></p>
</div>
</div>
</section>`;
}

// "Version 2, released 2026-11-01", or a note that a released part is being corrected.
function versionNote(m) {
  if (!m.version) return '';
  return m.released ? ` · Version ${Number(m.version)}${m.released_on ? ', released ' + esc(m.released_on) : ''}` : ` · Being corrected after version ${Number(m.version)}`;
}

function statusBadge(meta) {
  const s = STATUS[meta.status] || STATUS.draft;
  const when = meta.reviewed_on ? ` on ${esc(meta.reviewed_on)}` : '';
  const by = meta.reviewed_by ? ` by ${esc(meta.reviewed_by)}` : '';
  return `<div class="status ${s.cls}"><strong>${s.label}</strong>${by}${when}.${versionNote(meta)}${meta.status_note ? ' ' + esc(meta.status_note) : ''}</div>`;
}

function verseTable(n, verses) {
  const ch = quran[n - 1];
  const rows = verses.map((v) => {
    const ar = ch.verses[v.n - 1];
    if (!ar) throw new Error(`Surah ${n} has no verse ${v.n}`);
    const id = `v${n}-${v.n}`;
    return `<tr id="${id}" data-anchor="${id}">
<td class="num">${v.n}</td>
<td class="ar quran" lang="ar" dir="rtl">${esc(ar)}</td>
<td class="ml" lang="ml">${esc(v.ml)}</td>
<td class="en">${markScripts('>' + esc(v.en) + '<').slice(1, -1)}</td>
<td class="tools"></td>
</tr>`;
  });
  return `<div class="table-wrap"><table class="verses">
<thead><tr><th>#</th><th>Arabic</th><th class="ml">Malayalam (Amani Moulavi)</th><th>English</th><th class="tools"><span class="visually-hidden">Bookmark, note, copy, share</span></th></tr></thead>
<tbody>${rows.join('\n')}</tbody></table></div>`;
}

function wordTable(words) {
  const rows = words.map((w) => `<tr><td class="num">${w.verse}</td><td class="ar" lang="ar" dir="rtl">${esc(w.ar)}</td><td class="ml" lang="ml">${esc(w.ml)}</td><td class="en">${markScripts('>' + esc(w.en) + '<').slice(1, -1)}</td></tr>`);
  return `<div class="table-wrap"><table class="words">
<thead><tr><th>Verse</th><th>Arabic</th><th class="ml">Malayalam</th><th>English</th></tr></thead>
<tbody>${rows.join('\n')}</tbody></table></div>`;
}

const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// A long surah is translated in parts, one folder per verse group (or run of groups):
// parts/NN/{part.json, verses.json, words.json, commentary.md}. A short surah may instead keep
// verses.json, words.json and commentary.md directly in its folder (as Al-Fatiha does).
function readParts(base) {
  const dir = path.join(base, 'parts');
  if (!fs.existsSync(dir)) return null;
  return fs.readdirSync(dir).filter((d) => /^\d+$/.test(d)).sort((a, b) => a - b).map((d) => {
    const p = path.join(dir, d);
    const opt = (f) => (fs.existsSync(path.join(p, f)) ? path.join(p, f) : null);
    return {
      id: d,
      meta: readJson(path.join(p, 'part.json')),
      verses: readJson(path.join(p, 'verses.json')),
      words: opt('words.json') ? readJson(opt('words.json')) : null,
      commentary: opt('commentary.md') ? read(opt('commentary.md')) : '',
    };
  });
}

// The surah's status is its least-reviewed part.
function surahStatus(meta, parts) {
  if (!parts || !parts.length) return meta.status;
  const order = ['draft', 'checked', 'approved'];
  return parts.map((p) => p.meta.status).sort((a, b) => order.indexOf(a) - order.indexOf(b))[0];
}

// Surahs that have a page, in order: filled in by main() before the pages are built.
let BUILT = [];

function buildSurah(dir, searchIndex) {
  const base = path.join(ROOT, 'content/en', dir);
  const meta = readJson(path.join(base, 'meta.json'));
  const n = meta.surah;
  const ch = quran[n - 1];
  const used = new Set();
  const intro = fs.existsSync(path.join(base, 'intro.md')) ? md(read(path.join(base, 'intro.md')), used) : '';
  const parts = readParts(base);
  meta.status = surahStatus(meta, parts);
  let main = '';
  let tocHead = '';
  let versesDone = [];
  const sections = [];

  if (parts) {
    for (const part of parts) {
      const id = `part-${part.id}`;
      const range = part.meta.verses;
      // A part that holds only an explanatory note (no verses) names itself with "title".
      const title = part.meta.title || `Verses ${range}`;
      const commentary = md(part.commentary, used);
      const s = STATUS[part.meta.status] || STATUS.draft;
      sections.push(`<li class="l2"><a href="#${id}">${esc(title)}</a></li>`);
      main += `<section class="part" id="${id}" data-part="${esc(part.id)}" data-verses="${esc(range)}" data-status="${esc(part.meta.status)}"${part.meta.released ? ' data-released="true"' : ''} data-version="${Number(part.meta.version || 0)}">
<h2 data-anchor="${id}">${esc(title)}</h2>
<p class="part-meta"><span class="badge ${s.cls}">${s.label}</span>${versionNote(part.meta)} · Book pages ${esc(part.meta.pages)}</p>
${part.verses.verses.length ? verseTable(n, part.verses.verses) : ''}
${part.words ? `<div class="words-block"><h3 class="words-h">Meanings of the individual words</h3>${wordTable(part.words.words)}</div>` : ''}
<div class="commentary">${commentary}</div>
</section>\n`;
      versesDone.push(...part.verses.verses);
      sectionIndex(commentary, title, id);
    }
  } else {
    const commentary = fs.existsSync(path.join(base, 'commentary.md')) ? md(read(path.join(base, 'commentary.md')), used) : '';
    const verses = readJson(path.join(base, 'verses.json'));
    const words = fs.existsSync(path.join(base, 'words.json')) ? readJson(path.join(base, 'words.json')) : null;
    tocHead = `<li class="l2"><a href="#verses">The text and its translation</a></li>
${words ? '<li class="l2"><a href="#words">Meanings of the individual words</a></li>' : ''}`;
    main = `<h2 id="verses" data-anchor="verses">The text and its translation</h2>
${verseTable(n, verses.verses)}
${verses.source_pages ? `<p class="note">Book pages ${esc(verses.source_pages)}.</p>` : ''}
${words ? `<div class="words-block"><h2 id="words" data-anchor="words">Meanings of the individual words</h2>${wordTable(words.words)}</div>` : ''}
<div class="commentary">${commentary}</div>`;
    versesDone = verses.verses;
    sectionIndex(commentary, meta.title, '');
  }
  sectionIndex(intro, meta.title, '');

  const tocIntro = [...intro.matchAll(/<h([23]) id="([^"]+)"[^>]*>(.*?)<\/h\1>/g)]
    .map(([, lvl, id, inner]) => `<li class="l${lvl}"><a href="#${id}">${plain(inner)}</a></li>`);
  const tocBody = parts ? sections : [...main.matchAll(/<h([23]) id="([^"]+)"[^>]*>(.*?)<\/h\1>/g)]
    .filter(([, , id]) => id !== 'verses' && id !== 'words')
    .map(([, lvl, id, inner]) => `<li class="l${lvl}"><a href="#${id}">${plain(inner)}</a></li>`);
  const progress = versesDone.length < ch.verses.length
    ? `<p class="note">Translated so far: ${versesDone.length} of ${ch.verses.length} verses. The rest will be added as it is translated.</p>` : '';

  // Released (whole surah, or every part of it): the review tools are switched off for it.
  const released = parts ? parts.every((p) => p.meta.released) : !!meta.released;
  const sideParts = parts
    ? parts.map((p) => `<li><a href="#part-${esc(p.id)}" data-side="part-${esc(p.id)}">${esc(p.meta.title || `Verses ${p.meta.verses}`)}</a></li>`)
    : [`<li><a href="#verses" data-side="verses">The text and its translation</a></li>`];
  // Moving between surahs: the neighbours that have a page, and every surah that has one.
  const at = BUILT.findIndex((b) => b.n === n);
  const prev = BUILT[at - 1], next = BUILT[at + 1];
  const surahNav = `<div class="side-surahs">
${prev || next ? `<p class="side-step">${prev ? `<a href="${BASE}/en/${prev.dir}/" rel="prev">‹ ${prev.n}. ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${BASE}/en/${next.dir}/" rel="next">${next.n}. ${esc(next.title)} ›</a>` : ''}</p>` : ''}
<details><summary>Go to another surah</summary><ul class="side-list">
${BUILT.map((b) => `<li><a href="${BASE}/en/${b.dir}/"${b.n === n ? ' aria-current="page" class="here"' : ''}>${b.n}. ${esc(b.title)}</a></li>`).join('\n')}
<li><a href="${BASE}/en/">All 114 surahs</a></li>
</ul></details>
</div>`;
  const side = `<aside class="side-index" id="side-index" aria-label="Index of ${esc(meta.title)}">
<button type="button" class="side-close" id="index-close" aria-label="Close the contents">×</button>
<p class="side-title"><span class="sn">${n}.</span> ${esc(meta.title)} <span lang="ar" dir="rtl">${esc(ch.name_ar)}</span></p>
<form class="side-go" data-surah="${n}" data-max="${ch.verses.length}"><label for="go-verse">Go to verse</label><span><input id="go-verse" type="number" inputmode="numeric" min="1" max="${ch.verses.length}" placeholder="1–${ch.verses.length}"><button type="submit">Go</button></span></form>
<p class="side-progress">${versesDone.length} of ${ch.verses.length} verses translated</p>
<nav><ul class="side-list">
${tocIntro.length ? `<li><a href="#top" data-side="intro">Introduction</a><ul class="side-sub">${tocIntro.join('')}</ul></li>` : ''}
${sideParts.join('\n')}
</ul></nav>
${surahNav}
</aside>
<div class="side-backdrop" id="side-backdrop" hidden></div>`;
  const body = `<div class="reader">
${side}
<article class="surah" data-surah="${n}" data-dir="${esc(dir)}" data-title="${esc(meta.title)}" data-status="${esc(meta.status)}"${released ? ' data-released="true"' : ''} data-version="${parts ? 0 : Number(meta.version || 0)}">
<p class="crumbs"><a href="${BASE}/en/">Surahs</a> › ${n}</p>
<h1><span class="sn">${n}.</span> ${esc(meta.title)} <span class="ar-title" lang="ar" dir="rtl">${esc(ch.name_ar)}</span></h1>
<p class="source">${esc(meta.source)} · ${ch.verses.length} verses</p>
${statusBadge(meta)}
${progress}
<p class="tools"><button type="button" class="settings-inline" data-open-settings aria-haspopup="dialog" aria-controls="settings-panel">Reading settings: theme, text size, what to show</button></p>
${listenBar()}
<details class="toc"><summary>Contents</summary><ul>
${tocIntro.join('\n')}
${tocHead}
${tocBody.join('\n')}</ul></details>
<div id="top"></div>
${intro}
${main}
</article>
</div>`;

  const rel = `en/${dir}/`;
  write(`${rel}index.html`, layout({ title: `${n}. ${meta.title} · ${SITE_NAME}`, body, rel, wide: true, index: true, listen: true }));

  // One search entry per section, and one per verse.
  function sectionIndex(html, fallback, anchor) {
    for (const p of html.split(/(?=<h[23] id=)/)) {
      if (!plain(p)) continue;
      const m = p.match(/<h[23] id="([^"]+)"[^>]*>(.*?)<\/h[23]>/);
      searchIndex.push({ s: n, t: meta.title, h: m ? plain(m[2]) : fallback, a: m ? m[1] : anchor, u: `${BASE}/en/${dir}/`, x: plain(p).slice(0, 4000) });
    }
  }
  versesDone.forEach((v) => searchIndex.push({ s: n, t: meta.title, h: `Verse ${v.n}`, a: `v${n}-${v.n}`, u: `${BASE}/${rel}`, x: v.en }));
  return { n, dir, meta, done: versesDone.length, total: ch.verses.length, parts: parts ? parts.map((p) => p.meta.status) : null };
}

function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  const searchIndex = [];
  const dirs = fs.readdirSync(path.join(ROOT, 'content/en')).filter((d) => /^\d{3}-/.test(d)).sort();
  BUILT = dirs.map((d) => ({ n: Number(d.slice(0, 3)), dir: d, title: readJson(path.join(ROOT, 'content/en', d, 'meta.json')).title }));
  const built = Object.fromEntries(dirs.map((d) => { const r = buildSurah(d, searchIndex); return [r.n, r]; }));

  // Short badge words for the library; the full wording stays on each surah page.
  const SHORT = { draft: 'Draft', checked: 'Checked', approved: 'Approved' };
  const place = { meccan: 'Makkah', medinan: 'Madinah' };
  const list = quran.map((ch) => {
    const b = built[ch.n];
    const st = b ? (STATUS[b.meta.status] ? b.meta.status : 'draft') : 'todo';
    const facts = [place[ch.type], `${ch.verses.length} verses`].filter(Boolean);
    if (b) {
      facts.push(`${b.done} translated`);
      if (b.parts) {
        facts.push(`${b.parts.length} part${b.parts.length === 1 ? '' : 's'}`);
        const checked = b.parts.filter((x) => x === 'checked' || x === 'approved').length;
        const approved = b.parts.filter((x) => x === 'approved').length;
        if (st === 'draft' && checked) facts.push(`${checked} checked`);
        if (st !== 'approved' && approved) facts.push(`${approved} approved`);
      }
    }
    const badge = b
      ? `<span class="lib-badge ${st}" title="${esc(STATUS[st].label)}">${SHORT[st]}</span>`
      : '<span class="lib-badge todo">Not translated</span>';
    const inner = `<span class="n">${ch.n}</span><span class="lib-main"><span class="lib-title"><span class="name">${esc(ch.name)}</span> <span class="ar" lang="ar" dir="rtl">${esc(ch.name_ar)}</span></span><span class="lib-facts">${facts.join(' · ')}</span></span>${badge}`;
    const attrs = `data-n="${ch.n}" data-name="${esc(ch.name)} ${esc(ch.name_ar)}" data-status="${st}"`;
    return b
      ? `<li class="ready" ${attrs}><a href="${BASE}/en/${b.dir}/">${inner}</a></li>`
      : `<li class="todo" ${attrs}><span aria-disabled="true">${inner}</span></li>`;
  });
  const done = Object.keys(built).length;
  const home = `<section class="hero">
<h1>The Holy Quran: translation and commentary</h1>
<p>An English translation of <em>Vishuddha Quran Vivaranam</em>, the Malayalam tafsir by Muhammad Amani Moulavi, published surah by surah after careful review.</p>
<p class="progress">${done} of 114 surahs translated so far.</p>
${DUAS ? `<p class="dua-link"><a class="dua-btn" href="${BASE}/en/duas/"><span class="dua-btn-main">Duas for every occasion</span><span class="dua-btn-sub">Morning and evening adhkar and duas for daily life, with references</span></a></p>` : ''}
</section>
<h2 class="lib-h" id="library">Surah library</h2>
<div class="lib-tools" role="search">
<label class="lib-filter"><span class="visually-hidden">Filter surahs by name or number</span><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" fill="none"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" id="surah-filter" placeholder="Filter surahs by name or number" autocomplete="off"></label>
<button type="button" id="translated-only" class="lib-only" aria-pressed="false">Translated only</button>
</div>
<p class="lib-count" id="lib-count" aria-live="polite"></p>
<ol class="surah-list">${list.join('\n')}</ol>`;
  write('en/index.html', layout({ title: SITE_NAME, body: home, rel: 'en/' }));
  write('index.html', `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${BASE}/en/"><link rel="canonical" href="${BASE}/en/"><a href="${BASE}/en/">${SITE_NAME}</a>`);

  write('en/about/index.html', layout({ title: `About · ${SITE_NAME}`, body: `<article class="prose">${md(read(path.join(ROOT, 'content/en/about.md')))}</article>`, rel: 'en/about/' }));

  write('en/bookmarks/index.html', layout({ title: `My bookmarks · ${SITE_NAME}`, rel: 'en/bookmarks/', body: `<article class="prose">
<h1>My bookmarks and notes</h1>
<p>Your bookmarks and notes are saved on this device only. Use the buttons below to keep a copy or move them to another device.</p>
<div id="saved-list"><p>Loading…</p></div>
<p class="backup"><button type="button" id="export-notes">Download a copy</button> <label class="button">Load a copy <input type="file" id="import-notes" accept="application/json" hidden></label></p>
</article>` }));

  write('en/search/index.html', layout({ title: `Search · ${SITE_NAME}`, rel: 'en/search/', body: `<article class="prose">
<h1>Search</h1>
<input type="search" id="q" placeholder="Search the translation, for example: guidance" autofocus>
<ol id="results" class="results"></ol>
</article>` }));

  if (DUAS) buildDuas(DUAS);

  write('404.html', layout({ title: `Not found · ${SITE_NAME}`, rel: '404.html', body: `<article class="prose"><h1>Page not found</h1><p><a href="${BASE}/en/">Go to the list of surahs</a></p></article>` }));
  write('search-index.json', JSON.stringify(searchIndex));
  write('robots.txt', PREVIEW ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n');
  write('en/offline/index.html', layout({ title: `Offline · ${SITE_NAME}`, rel: 'en/offline/', body: `<article class="prose"><h1>You are offline</h1>
<p>This page has not been saved on this device yet. Pages you have opened before can still be read without a connection.</p>
<p><a href="${BASE}/en/">Go to the list of surahs</a> · <a href="${BASE}/en/bookmarks/"><span class="wide-only">My bookmarks</span><span class="narrow-only">Bookmarks</span></a></p></article>` }));
  write('manifest.webmanifest', JSON.stringify({
    id: `${BASE}/en/`,
    name: SITE_NAME,
    short_name: 'Amani Tafsir',
    description: 'English translation of Muhammad Amani Moulavi\'s Malayalam tafsir of the Holy Quran.',
    start_url: `${BASE}/en/`,
    scope: `${BASE}/`,
    display: 'standalone',
    background_color: '#f6f5f0',
    theme_color: '#1f5e63',
    icons: [
      { src: `${BASE}/assets/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${BASE}/assets/icon-512.png`, sizes: '512x512', type: 'image/png' },
      { src: `${BASE}/assets/icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: `${BASE}/assets/icon.svg`, sizes: 'any', type: 'image/svg+xml' },
    ],
  }));
  fs.cpSync(path.join(ROOT, 'site/assets'), path.join(OUT, 'assets'), { recursive: true });
  writeServiceWorker();
  console.log(`Built ${done} surah page(s) into dist/ (base "${BASE}", preview ${PREVIEW}).`);
}

// The dua pages: one tile per case on en/duas/, one page per case, and the references as tables.
// The duas come from Rizwin's own collection (content/en/duas/duas.json), not from the tafsir.
const DUA_CASES = [
  ['morning-evening', 'Morning and evening', 'The adhkar to say each morning and evening'],
  ['after-prayer', 'After and within prayer', 'Remembrance after prayer and duas inside the prayer'],
  ['illness', 'Illness and healing', 'Ruqyah, visiting the sick, and seeing someone in trial'],
  ['distress', 'Distress and hardship', 'Anxiety, grief, calamity and times of severe distress'],
  ['seven-fears', 'Seven fears', 'Refuge from what we fear: the future, enemies, poverty, disease, sudden loss, losing faith and what comes after death'],
  ['provision', 'Debt and provision', 'Settling debt and lawful sufficiency'],
  ['family', 'Family', 'Spouse, children and parents'],
  ['guidance', 'Guidance and steadfastness', 'A firm heart, piety and a good life'],
  ['gatherings', 'Gatherings', 'Leaving a gathering and its expiation'],
  ['daily-life', 'Daily life', 'Sleeping, waking, leaving home, the mosque and travel'],
  ['occasions', 'Special occasions', 'Istikharah and Laylatul-Qadr'],
  ['comprehensive', 'Comprehensive duas', 'Duas for the good of this world and the next'],
];

// A dua's title: the heading from the companion guide where there is one, else the collection's title.
const duaTitle = (d) => (DUA_ST[d.id] && DUA_ST[d.id].heading) || d.title;
// Each dua has its own page, so it can be shared and opened on its own.
const duaPage = (d) => `${BASE}/en/duas/${d.case}/${d.id}/`;
// Arabic runs inside English prose (names, honorifics): brackets stay outside the run, so they are not mirrored.
const arWord = new RegExp(`[${AR}][${AR}\\s،؛]*[${AR}]|[${AR}]`, 'g');
const markArabic = (html) => html.replace(/>([^<]+)</g, (m, t) => `>${t.replace(arWord, (r) => `<span lang="ar" dir="rtl">${r}</span>`)}<`);
const mdInline = (src) => markArabic(`<span>${marked.parseInline(String(src))}</span>`);

function duaRefTable(list, linkBase) {
  const rows = list.map((d, i) => `<tr><td class="num">${i + 1}</td><td><a href="${linkBase(d)}#${d.id}">${esc(duaTitle(d))}</a></td><td>${esc(d.refs || '')}</td><td>${esc(d.grading || '')}</td></tr>`);
  return `<details class="dua-refs-box" open><summary>Show the references table (${list.length} dua${list.length === 1 ? '' : 's'})</summary><div class="table-wrap"><table class="dua-refs">
<thead><tr><th scope="col">#</th><th scope="col">Dua</th><th scope="col">Reference</th><th scope="col">Grading</th></tr></thead>
<tbody>${rows.join('\n')}</tbody></table></div></details>`;
}

function duaLangPicker() {
  if (!DUA_TR.languages.length) return '';
  const opts = DUA_TR.languages.map((l) => `<option value="${l.code}">${esc(l.name)}${l.native && l.native !== l.name ? ` (${esc(l.native)})` : ''}</option>`);
  return `<div class="dua-lang"><label for="dua-lang">Language</label> <select id="dua-lang"><option value="">Malayalam and English</option>${opts.join('')}</select></div>`;
}

function duaCard(d, own = false) {
  const st = DUA_ST[d.id];
  const title = duaTitle(d);
  const doubt = (h) => h.replace(/\[DOUBT:(.*?)\]/gs, '<span class="doubt" lang="en" dir="ltr" title="Not yet settled: waiting for the reviewer">[DOUBT:$1]</span>');
  // Meanings the collection shortened with "..." (or left out) and Claude completed from the full Arabic: shown as waiting for review.
  // d.completed (en, ml) and DUA_TR.completed[id] (other languages) map a language code to "extended" or "new".
  const done = (code, cls = '') => {
    const kind = (d.completed || {})[code] || ((DUA_TR.completed || {})[d.id] || {})[code];
    if (!kind) return '';
    const why = kind === 'new' ? 'The collection gives no text here; this meaning was translated from the full Arabic' : 'The collection gives only the start of this meaning; the rest was completed from the full Arabic';
    return `<p class="dua-tr-note dua-completed${cls}" lang="en" dir="ltr">${why} and is waiting for review.</p>`;
  };
  const para = (cls, lang, text) => (text ? `<p class="${cls}"${lang ? ` lang="${lang}"` : ''}${lang === 'ar' ? ' dir="rtl"' : ''}>${doubt(esc(text)).replace(/\n/g, '<br>')}</p>` : '');
  return `<article class="dua" id="${d.id}" data-anchor="${d.id}">
${own ? '' : `<h2><a class="dua-h-link" href="${duaPage(d)}">${esc(title)}</a></h2>`}
${title !== d.title ? `<p class="dua-was">${esc(d.title)}</p>` : ''}
<p class="dua-tools"><button type="button" class="dua-share" data-url="${duaPage(d)}" data-title="${esc(title)}">Share this dua</button></p>
${d.count ? `<p class="dua-count"><span class="visually-hidden">How many times and when: </span>${esc(d.count)}</p>` : ''}
${para(d.quran && d.quran.length ? 'dua-ar quran' : 'dua-ar', 'ar', d.arabic)}
${para('dua-ml ml', 'ml', d.ml)}${done('ml', ' dua-ml-note')}
${para('dua-en', '', d.en)}${done('en')}
${DUA_TR.languages.map((l) => {
    const t = (DUA_TR.tr[d.id] || {})[l.code];
    const n = ((DUA_TR.notes || {})[d.id] || {})[l.code];
    return t
      ? `<div class="dua-tr" data-lang="${l.code}" hidden><p lang="${l.code === 'pcm' ? 'en' : l.code}" dir="${l.dir || 'ltr'}">${doubt(esc(t))}</p>${done(l.code)}${n ? `<p class="dua-tr-note">${esc(n)}</p>` : ''}</div>`
      : `<p class="dua-tr dua-tr-missing" data-lang="${l.code}" hidden>The collection gives no ${esc(l.name)} text for this dua.</p>`;
  }).join('\n')}
${d.hadith_arabic ? `<p class="dua-hadith-label">The hadith:</p>${para('dua-ar dua-hadith', 'ar', d.hadith_arabic)}` : ''}
${st ? `<div class="dua-story">
<h3>How this dua was taught</h3>
<p>${mdInline(st.story)}</p>
<h3>Benefits</h3>
<ul class="dua-benefits">${st.benefits.map((b) => `<li>${mdInline(b)}</li>`).join('')}</ul>
</div>` : ''}
${d.benefit && (own || !st) ? `<p class="dua-benefit"><strong>${st ? 'Benefit, as given in the collection' : 'Benefit'}:</strong> ${esc(d.benefit)}</p>` : ''}
<p class="dua-ref"><strong>Reference:</strong> ${esc(d.refs || '')}${d.grading ? ` <span class="dua-grade">(${esc(d.grading)})</span>` : ''}</p>
${st && !own ? `<p class="dua-more"><a href="${duaPage(d)}">Read the full hadith and story</a></p>` : ''}
</article>`;
}

function duaOwnPage(d, caseName) {
  const st = DUA_ST[d.id];
  const title = duaTitle(d);
  write(`en/duas/${d.case}/${d.id}/index.html`, layout({ title: `${title} · Duas · ${SITE_NAME}`, rel: `en/duas/${d.case}/${d.id}/`, wide: true, description: `${d.title}: the dua, how it was taught, its benefits and the full hadith.`, body: `<article class="prose duas dua-own">
<p class="dua-back"><a href="${BASE}/en/duas/${d.case}/">${esc(caseName)}</a></p>
<h1>${esc(title)}</h1>
${duaLangPicker()}
${duaCard(d, true)}
${st ? `<section class="dua-full" id="hadith" data-anchor="hadith"><h2>The full hadith</h2>${markArabic(`<div>${marked.parse(st.narrative)}</div>`)}</section>` : ''}
<p class="dua-note">This collection is a companion to this site; it is not part of Amani Moulavi's tafsir.</p>
<p class="dua-back"><a href="${BASE}/en/duas/${d.case}/">${esc(caseName)}</a> · <a href="${BASE}/en/duas/">All situations</a></p>
</article>` }));
}

function buildDuas(data) {
  const byCase = Object.fromEntries(DUA_CASES.map(([k]) => [k, []]));
  for (const d of data.duas) (byCase[d.case] || (byCase[d.case] = [])).push(d);
  const caseOf = Object.fromEntries(DUA_CASES.map((c) => [c[0], c]));
  const url = (k) => `${BASE}/en/duas/${k}/`;
  const note = `<p class="dua-note">This collection is a companion to this site; it is not part of Amani Moulavi's tafsir. Each dua shows its source and the grading given in the collection.</p>`;
  const tiles = DUA_CASES.filter(([k]) => byCase[k].length).map(([k, name, sub]) => `<li><a class="dua-tile" href="${url(k)}"><span class="dua-tile-name">${esc(name)}</span><span class="dua-tile-sub">${esc(sub)}</span><span class="dua-tile-n">${byCase[k].length} dua${byCase[k].length === 1 ? '' : 's'}</span></a></li>`);
  const all = DUA_CASES.flatMap(([k]) => byCase[k]);
  write('en/duas/index.html', layout({ title: `Duas · ${SITE_NAME}`, rel: 'en/duas/', wide: true, description: 'Authentic morning, evening and daily duas in Arabic, Malayalam and English, with their hadith references.', body: `<article class="prose duas">
<h1>Duas for every occasion</h1>
${duaLangPicker()}
<p>${esc(data.subtitle || '')}</p>
${note}
<h2 id="cases">Choose a situation</h2>
<ul class="dua-tiles">${tiles.join('\n')}</ul>
<h2 id="references">References</h2>
${data.scholars_note ? `<p class="dua-note">${esc(data.scholars_note)}</p>` : ''}
${duaRefTable(all, (d) => url(d.case))}
</article>` }));
  for (const [k, name, sub] of DUA_CASES) {
    const list = byCase[k];
    if (!list.length) continue;
    write(`en/duas/${k}/index.html`, layout({ title: `${name} · Duas · ${SITE_NAME}`, rel: `en/duas/${k}/`, wide: true, description: sub, body: `<article class="prose duas">
<p class="dua-back"><a href="${BASE}/en/duas/">All situations</a></p>
<h1>${esc(name)}</h1>
${duaLangPicker()}
<p>${esc(sub)}.</p>
<nav aria-label="Duas on this page"><ol class="dua-toc">${list.map((d) => `<li><a href="#${d.id}">${esc(duaTitle(d))}</a></li>`).join('')}</ol></nav>
<div class="dua-grid">${list.map((d) => duaCard(d)).join('\n')}</div>
<h2 id="references">References</h2>
${duaRefTable(list, () => '')}
<p class="dua-back"><a href="${BASE}/en/duas/">All situations</a></p>
</article>` }));
    for (const d of list) duaOwnPage(d, name);
  }
  const unknown = Object.keys(byCase).filter((k) => !caseOf[k]);
  if (unknown.length) throw new Error(`duas.json uses unknown case(s): ${unknown.join(', ')}`);
}

// The service worker sits at the top of the site so it can serve every page. Its version is a
// fingerprint of everything built, so each publish makes browsers refresh their saved copies.
function writeServiceWorker() {
  const shell = ['en/', ...(DUAS ? ['en/duas/'] : []), 'en/search/', 'en/bookmarks/', 'en/about/', 'en/offline/', 'search-index.json', 'manifest.webmanifest',
    ...fs.readdirSync(path.join(OUT, 'assets')).map((f) => `assets/${f}`)].map((p) => `${BASE}/${p}`);
  const hash = crypto.createHash('sha256');
  const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  for (const f of files(OUT).sort()) hash.update(path.relative(OUT, f)).update(fs.readFileSync(f));
  const sw = read(path.join(ROOT, 'site/sw.js')).replace("'__BASE__'", JSON.stringify(BASE)).replace('__SHELL__', JSON.stringify(shell, null, 2));
  write('sw.js', `${sw}// version ${hash.digest('hex').slice(0, 16)}\n`);
}

main();
