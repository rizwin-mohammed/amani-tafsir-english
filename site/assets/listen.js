// Listen: reads the English of a surah page aloud with the browser's own voices (Web Speech API).
// Free and offline-capable, but the voices depend on the reader's device and browser.
// Each verse's Arabic is played as a recitation (Mishary Alafasy, one MP3 per verse from EveryAyah.com),
// or read with the device's Arabic voice, or skipped, as the reader chooses. Offline, a recitation that
// cannot load falls back to the Arabic voice when the device has one. "Recitation only" skips the English.
// Malayalam is always left out, and so are buttons, notes, review controls and book-page markers. Long passages are read one sentence at a time, so Pause,
// Resume and Stop stay reliable and the place is never lost.
(function () {
  const article = document.querySelector('article.surah');
  const bar = document.getElementById('listen-bar');
  if (!article || !bar) return;

  const synth = window.speechSynthesis;
  const status = bar.querySelector('.listen-status');
  const now = bar.querySelector('.listen-now');
  if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
    bar.querySelector('.listen-controls').hidden = true;
    status.textContent = 'Listening is not available in this browser. A screen reader can still read the page.';
    return;
  }

  const KEY = 'amani-tafsir:listen';
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* defaults */ }
  const savePrefs = () => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* not saved */ } };

  const btn = (name) => bar.querySelector(`[data-listen="${name}"]`);
  const playBtn = btn('play'), pauseBtn = btn('pause'), stopBtn = btn('stop');
  const prevBtn = btn('prev'), nextBtn = btn('next'), goBtn = btn('go');
  const moreBtn = bar.querySelector('.listen-btn.more'), more = bar.querySelector('#listen-more');
  const fromSel = bar.querySelector('#listen-from');
  const rateSel = bar.querySelector('#listen-rate');
  const voiceSel = bar.querySelector('#listen-voice');
  const arSel = bar.querySelector('#listen-ar-mode');
  const onlyBox = bar.querySelector('#listen-only');
  const surah = Number(article.dataset.surah) || 0;
  // Recitation files: https://everyayah.com/data/<reciter>/SSSVVV.mp3 (surah and verse, three digits each).
  const RECITE = 'https://everyayah.com/data/Alafasy_64kbps/';
  const pad3 = (x) => String(x).padStart(3, '0');
  const reciteUrl = (s, v) => RECITE + pad3(s) + pad3(v) + '.mp3';

  // ---------- Voices ----------
  let voices = [], arVoices = [];
  function loadVoices() {
    const all = synth.getVoices();
    arVoices = all.filter((v) => /^ar(-|_|$)/i.test(v.lang));
    voices = all.filter((v) => /^en(-|_|$)/i.test(v.lang));
    voiceSel.textContent = '';
    const auto = new Option('Automatic (best English voice)', '');
    voiceSel.append(auto);
    voices.forEach((v) => voiceSel.append(new Option(`${v.name} (${v.lang})`, v.voiceURI)));
    voiceSel.value = voices.some((v) => v.voiceURI === prefs.voice) ? prefs.voice : '';
    voiceSel.closest('.listen-field').hidden = voices.length === 0;
    if (arSel) {
      arSel.querySelector('option[value="voice"]').disabled = arVoices.length === 0;
      arSel.value = arMode();
      if (onlyBox) { onlyBox.checked = arSel.value === 'recite' && !!prefs.only; onlyBox.disabled = arSel.value !== 'recite'; }
      const note = bar.querySelector('.listen-ar-note');
      if (note) note.textContent = arVoices.length || arSel.value === 'off' ? '' : 'This device has no Arabic voice, so the Arabic quoted in the commentary is skipped.';
    }
  }
  // recite | voice | off. The earlier "Read Arabic too" box, when it was turned off, means off.
  function arMode() {
    let m = prefs.arMode || (prefs.ar === false ? 'off' : 'recite');
    if (m === 'voice' && !arVoices.length) m = 'recite';
    return ['recite', 'voice', 'off'].includes(m) ? m : 'recite';
  }
  const reciteOnly = () => arMode() === 'recite' && !!prefs.only;
  // Arabic read with the device's voice: verses in "voice" mode, and Arabic quoted in the commentary.
  const readArabic = () => arMode() !== 'off' && arVoices.length > 0;
  function pickArVoice() {
    return arVoices.find((v) => v.localService && v.default) || arVoices.find((v) => v.default)
      || arVoices.find((v) => v.localService) || arVoices[0] || null;
  }
  function pickVoice() {
    const chosen = voices.find((v) => v.voiceURI === prefs.voice);
    if (chosen) return chosen;
    // Prefer a local voice (works offline), then the device's default English voice.
    return voices.find((v) => v.localService && v.default) || voices.find((v) => v.default)
      || voices.find((v) => v.localService) || voices[0] || null;
  }
  loadVoices();
  if ('onvoiceschanged' in synth) synth.addEventListener('voiceschanged', loadVoices);
  voiceSel.addEventListener('change', () => { prefs.voice = voiceSel.value; savePrefs(); restartChunk(); });

  rateSel.value = ['0.75', '0.9', '1', '1.15', '1.3', '1.5'].includes(String(prefs.rate)) ? String(prefs.rate) : '1';
  const replay = () => { if (state === 'playing') startAt(bi); else { refresh(); bi = Math.min(bi, Math.max(0, blocks.length - 1)); } };
  if (arSel) arSel.addEventListener('change', () => { prefs.arMode = arSel.value; delete prefs.ar; savePrefs(); loadVoices(); replay(); });
  if (onlyBox) onlyBox.addEventListener('change', () => { prefs.only = onlyBox.checked; savePrefs(); replay(); });
  rateSel.addEventListener('change', () => { prefs.rate = Number(rateSel.value); savePrefs(); restartChunk(); });

  // ---------- What is read, in order ----------
  const SKIP = '.mark-tools,.note-box,.rv-ui,.page,[lang="ar"],[lang="ml"],.visually-hidden,script,style';
  const AR_ML = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿ഀ-ൿ]+/g;
  function cleanEn(t) {
    return t
      .replace(AR_ML, ' ')
      .replace(/ﷺ/g, ' peace be upon him ')
      .replace(/\(\s*[,.;:]?\s*\)|\[\s*[,.;:]?\s*\]/g, ' ')   // brackets left empty once the Arabic is gone
      .replace(/\bDOUBT:/g, 'Translator’s doubt:')
      .replace(/\bTN:/g, 'Translator’s note:')
      .replace(/\s+/g, ' ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .trim();
  }
  // Quran script marks that text-to-speech voices do not know: pause signs and the end-of-verse
  // sign are dropped, the Uthmani sukun and alif wasla become their ordinary forms.
  function cleanAr(t) {
    return t
      .replace(/\u06E1/g, '\u0652').replace(/\u0671/g, '\u0627')
      .replace(/[\u06D6-\u06DE\u06E9\u06EA-\u06ED\u06E2]/g, '')
      .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  // What a node says, as runs of English and Arabic in reading order.
  function segments(node) {
    const c = node.cloneNode(true);
    c.querySelectorAll(readArabic() ? SKIP.replace('[lang="ar"],', '') : SKIP).forEach((x) => x.remove());
    const runs = [];
    const push = (lang, t) => {
      if (runs.length && runs[runs.length - 1].lang === lang) runs[runs.length - 1].raw += t;
      else runs.push({ lang, raw: t });
    };
    const walker = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const p = n.parentElement;
      push(p && p.closest('[lang="ar"]') ? 'ar' : 'en', n.textContent);
    }
    return runs.map((r) => ({ lang: r.lang, text: r.lang === 'ar' ? cleanAr(r.raw) : cleanEn(r.raw) }))
      .filter((r) => (r.lang === 'ar' ? /[\u0621-\u064A]/.test(r.text) : /[A-Za-z0-9]/.test(r.text)));
  }
  const speakable = (node) => segments(node).filter((r) => r.lang === 'en').map((r) => r.text).join(' ');
  const visible = (el) => !!(el.offsetParent || el.getClientRects().length);

  // Blocks in reading order: headings, each verse's English, then paragraphs, lists and notes.
  function collectBlocks() {
    const out = [];
    const add = (el, label, segs, kind) => { if (segs.length) out.push({ el, label, segs, kind }); };
    const walk = (root) => {
      for (const el of root.children) {
        if (el.matches('.mark-tools,.note-box,.rv-ui,.listen-bar,.crumbs,.source,.status,.tools,details.toc,.part-meta,.words-block,#top')) continue;
        if (!visible(el)) continue;
        if (/^H[1-4]$/.test(el.tagName)) { if (!reciteOnly()) add(el, speakable(el), segments(el), 'heading'); continue; }
        if (el.matches('.table-wrap')) {
          el.querySelectorAll('table.verses tbody tr').forEach((tr) => {
            const en = tr.querySelector('.en');
            if (!en || !visible(tr)) return;
            const n = tr.id.split('-')[1];
            const ar = tr.querySelector('td.ar');
            const segs = reciteOnly() ? [] : [{ lang: 'en', text: 'Verse ' + n + '.' }];
            // The recitation plays even when the Arabic column is hidden; the device voice reads only what shows.
            if (arMode() === 'recite' && ar && surah) {
              segs.push({ lang: 'recite', verse: Number(n), text: cleanAr(ar.textContent) });
            } else if (arMode() === 'voice' && readArabic() && ar && visible(ar)) segs.push(...segments(ar).filter((r) => r.lang === 'ar'));
            if (!reciteOnly()) segs.push(...segments(en));
            add(tr, 'Verse ' + n, segs, 'verse');
          });
          continue;
        }
        if (el.matches('section.part, .commentary, .reader, div:not([class])')) { walk(el); continue; }
        if (el.matches('p, blockquote, ul, ol, li, dl, table')) { if (!reciteOnly()) add(el, null, segments(el), 'para'); continue; }
        walk(el);
      }
    };
    walk(article);
    // Give paragraphs the label of the heading or verse they belong to, for the status line.
    // Paragraphs are counted under the heading or verse before them: "Verse 7, paragraph 2".
    let last = article.dataset.title || 'the start', count = 0;
    out.forEach((b) => {
      const words = b.segs.filter((g) => g.lang === 'en').map((g) => g.text).join(' ');
      b.snip = words.slice(0, 60);
      if (b.kind !== 'para') { last = b.label; count = 0; b.pick = b.label; return; }
      count++;
      b.label = last + ', paragraph ' + count;
      b.pick = b.label + ': ' + words.replace(/^(Verse \d+\.\s*)/, '').slice(0, 50) + (words.length > 50 ? '…' : '');
    });
    return out;
  }

  // Sentences of about 200 characters at most; long sentences are cut at a comma or a space.
  function chunks(text) {
    const raw = text.match(/[^.!?؟]+[.!?؟]+["’”)\]]*\s*|[^.!?؟]+$/g) || [text];
    // A number or a short abbreviation ("2.", "Mu.") does not end a sentence: keep it with what follows.
    const parts = [];
    for (const r of raw) {
      if (parts.length && (/^\s*(\(?\d+[.)]?|\S{1,3}\.)\s*$/.test(parts[parts.length - 1]) || /^\s*[a-z]/.test(r))) parts[parts.length - 1] += r;
      else parts.push(r);
    }
    const out = [];
    for (let s of parts) {
      s = s.trim();
      while (s.length > 220) {
        let cut = Math.max(s.lastIndexOf(', ', 200), s.lastIndexOf('، ', 200));
        if (cut < 80) cut = s.lastIndexOf(' ', 200);
        if (cut < 40) cut = 200;
        out.push(s.slice(0, cut + 1).trim());
        s = s.slice(cut + 1).trim();
      }
      if (s) out.push(s);
    }
    return out;
  }

  // A recitation is one part, one file. Verse 1 of every surah but 1 and 9 starts with the basmala
  // (EveryAyah's file for 1:1), as in a recited mushaf.
  const BASMALA = 'بسم الله الرحمن الرحيم';
  const partsOf = (b) => b.segs.flatMap((g) => {
    if (g.lang === 'recite') {
      const p = [];
      if (g.verse === 1 && surah !== 1 && surah !== 9) p.push({ lang: 'recite', src: reciteUrl(1, 1), text: BASMALA });
      p.push({ lang: 'recite', src: reciteUrl(surah, g.verse), text: g.text });
      return p;
    }
    return (g.lang === 'en' ? chunks(g.text) : chunksAr(g.text)).map((t) => ({ lang: g.lang, text: t }));
  });
  // Arabic has few full stops: cut long runs at a space, about 200 characters at most.
  function chunksAr(text) {
    const out = [];
    let s = text;
    while (s.length > 220) {
      let cut = s.lastIndexOf(' ', 200);
      if (cut < 40) cut = 200;
      out.push(s.slice(0, cut).trim());
      s = s.slice(cut).trim();
    }
    if (s) out.push(s);
    return out;
  }

  // ---------- Playback ----------
  let blocks = [];
  let bi = 0, ci = 0, parts = [];
  let state = 'stopped';   // stopped | playing | paused
  let token = 0;           // ends callbacks from an utterance that was cancelled
  let errors = 0;
  // One audio element plays every recitation (phones allow sound more readily on an element that has
  // already played); a second, silent one only loads the next verse ahead, so verses follow without a gap.
  const player = new Audio();
  const warm = new Audio();
  player.preload = warm.preload = 'auto';
  // One verse on its own, from the buttons under each verse: { el, kind: 'ar' | 'en' }. The player
  // stops when it ends, and the reader's place in the surah is left as it was.
  let solo = null;
  let audio = null;        // set while a recitation is playing or paused, so Resume continues mid-verse
  let audioPart = null;    // the part it belongs to
  function hush() {
    token++; synth.cancel();
    if (audio) audio.pause();
    audio = null; audioPart = null;
  }

  // The place is remembered per page on this device: the block's opening words, with its number
  // as a fallback, so it survives small changes to the page.
  const POS_KEY = 'amani-tafsir:listen-pos';
  const page = location.pathname;
  function loadPos() { try { return (JSON.parse(localStorage.getItem(POS_KEY)) || {})[page] || null; } catch (e) { return null; } }
  function savePos(i) {
    try {
      const all = JSON.parse(localStorage.getItem(POS_KEY)) || {};
      if (i == null) delete all[page]; else all[page] = { i, snip: blocks[i].snip, label: blocks[i].label, t: Date.now() };
      localStorage.setItem(POS_KEY, JSON.stringify(all));
    } catch (e) { /* not saved */ }
  }
  function savedIndex() {
    const p = loadPos();
    if (!p || !blocks.length) return 0;
    let i = blocks.findIndex((b) => b.snip === p.snip);
    if (i < 0) i = Math.min(p.i || 0, blocks.length - 1);
    return i;
  }

  function refresh() {
    blocks = collectBlocks();
    fromSel.textContent = '';
    fromSel.append(new Option('The beginning', '0'));
    let group = null;
    blocks.forEach((b, i) => {
      if (i === 0) return;
      if (b.kind === 'heading') { group = document.createElement('optgroup'); group.label = b.label; fromSel.append(group); }
      (group || fromSel).append(new Option(b.pick, String(i)));
    });
  }

  function labelPlay() {
    const lbl = playBtn.querySelector('.lbl');
    let text = 'Play', aria = 'Play this surah from the start';
    if (state === 'paused') { text = 'Resume'; aria = 'Resume from ' + (blocks[bi] ? blocks[bi].label : 'where you paused'); }
    else if (bi > 0 && blocks[bi]) { text = 'Continue'; aria = 'Continue from ' + blocks[bi].label; }
    lbl.textContent = text;
    playBtn.setAttribute('aria-label', aria);
  }
  function setState(s, message) {
    state = s;
    playBtn.hidden = s === 'playing';
    pauseBtn.hidden = s !== 'playing';
    stopBtn.disabled = s === 'stopped';
    bar.dataset.state = s;
    labelPlay();
    // Only state changes are announced, so the screen reader does not talk over the voice.
    if (message) status.textContent = message;
  }
  function mark(b, scroll) {
    article.querySelectorAll('.listening').forEach((x) => x.classList.remove('listening'));
    if (!b) { now.textContent = ''; return; }
    b.el.classList.add('listening');
    now.textContent = (state === 'playing' ? 'Now reading: ' : 'At: ') + b.label;
    if (scroll === false) return;
    const r = b.el.getBoundingClientRect();
    const bottom = window.innerHeight - bar.offsetHeight - 40;
    if (r.top < 80 || r.top > bottom) {
      const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      b.el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  function go(i) {
    bi = Math.max(0, Math.min(i, blocks.length - 1)); ci = 0;
    parts = partsOf(blocks[bi]);
    mark(blocks[bi]);
    if (!solo) savePos(bi);
    fromSel.value = String(bi);
  }
  function speakNext() {
    if (state !== 'playing') return;
    if (solo && ci >= parts.length) { finish('Finished ' + (solo.kind === 'ar' ? 'the recitation of ' : 'the translation of ') + blocks[bi].label + '.'); return; }
    while (bi < blocks.length && ci >= parts.length) {
      bi++; ci = 0;
      if (bi < blocks.length) { parts = partsOf(blocks[bi]); mark(blocks[bi]); savePos(bi); fromSel.value = String(bi); }
    }
    if (bi >= blocks.length) { finish('Finished reading this surah.', true); return; }
    const part = parts[ci];
    if (part.lang === 'recite') { recite(part); return; }
    const u = new SpeechSynthesisUtterance(part.text);
    u.lang = part.lang;
    const v = part.lang === 'ar' ? pickArVoice() : pickVoice();
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = Number(prefs.rate) || 1;
    const my = ++token;
    u.onend = () => { if (my !== token) return; errors = 0; ci++; speakNext(); };
    u.onerror = (e) => {
      if (my !== token || e.error === 'interrupted' || e.error === 'canceled') return;
      ci++;
      if (++errors > 3) { finish('Listening stopped: the browser’s voice failed (' + e.error + ').'); return; }
      speakNext();
    };
    synth.speak(u);
  }
  // The next recitation after the current part, for loading ahead.
  function upcomingRecite() {
    let b = bi, c = ci + 1, p = parts;
    for (let guard = 0; guard < 400 && b < blocks.length; guard++) {
      if (c < p.length) { if (p[c].lang === 'recite') return p[c].src; c++; continue; }
      if (solo) return null;   // one verse only: nothing follows
      b++; c = 0; if (b < blocks.length) p = partsOf(blocks[b]);
    }
    return null;
  }
  function recite(part) {
    const my = ++token;
    const again = audio && audioPart === part;   // Resume after Pause: carry on where it stopped
    audio = player; audioPart = part;
    if (!again) player.src = part.src;
    player.onended = () => { if (my !== token) return; errors = 0; audio = null; audioPart = null; ci++; speakNext(); };
    player.onerror = () => {
      if (my !== token) return;
      audio = null; audioPart = null;
      if (readArabic() && part.text) {
        // Offline, or the file would not load: the device's Arabic voice reads the verse instead.
        status.textContent = 'The recitation could not load, so the device’s Arabic voice reads this verse.';
        parts.splice(ci, 1, ...chunksAr(part.text).map((t) => ({ lang: 'ar', text: t })));
        speakNext();
        return;
      }
      if (++errors > 3) { finish('Listening stopped: the recitation could not load. Check the internet connection.'); return; }
      status.textContent = 'The recitation could not load, so it is skipped.';
      ci++; speakNext();
    };
    const pr = player.play();
    // A phone may refuse sound that did not start from a tap: stop at this verse and ask for one.
    if (pr && pr.catch) pr.catch((e) => {
      if (my !== token || !e || e.name !== 'NotAllowedError') return;
      pause();
      status.textContent = 'Press Resume to hear the recitation.';
    });
    const up = upcomingRecite();
    if (up && warm.dataset.src !== up) { warm.dataset.src = up; warm.src = up; }
  }
  function startAt(index, label) {
    hush();
    if (solo) { solo = null; playing(null); }
    refresh();
    if (!blocks.length) { setState('stopped', 'There is no text to read here.'); return; }
    errors = 0;
    state = 'playing';
    go(index);
    setState('playing', 'Playing from ' + (label || blocks[bi].label) + '.');
    speakNext();
  }
  // Pause is a cancel that keeps the place: the browsers' own pause is unreliable on phones.
  function pause() { if (state !== 'playing') return; token++; synth.cancel(); if (audio) audio.pause(); setState('paused', 'Paused at ' + (blocks[bi] ? blocks[bi].label : '') + '.'); mark(blocks[bi], false); }
  function resume() { if (state !== 'paused') return; setState('playing', 'Resumed.'); mark(blocks[bi], false); speakNext(); }
  // Stop keeps the place for next time; only reaching the end clears it.
  function finish(message, atEnd) {
    hush();
    if (solo) { solo = null; playing(null); bi = savedIndex(); ci = 0; parts = []; mark(null); if (bi > 0 && blocks[bi]) now.textContent = 'Your place: ' + blocks[bi].label; setState('stopped', message); return; }
    if (atEnd) { savePos(null); bi = 0; mark(null); } else mark(blocks[bi], false);
    ci = 0; parts = [];
    setState('stopped', message);
  }
  // A new speed or voice applies from the sentence being read; a recitation plays on untouched.
  function restartChunk() { if (state === 'playing' && !audio) { token++; synth.cancel(); speakNext(); } }
  // Previous / Next: one verse or paragraph. While playing they jump and keep reading;
  // otherwise they only move the place and say where it is.
  function step(d) {
    if (solo) { solo = null; playing(null); }
    if (!blocks.length) refresh();
    if (!blocks.length) return;
    const to = Math.max(0, Math.min(bi + d, blocks.length - 1));
    if (state === 'playing') { hush(); go(to); speakNext(); status.textContent = blocks[bi].label; return; }
    go(to);
    if (state === 'paused') { ci = 0; hush(); }
    status.textContent = 'At ' + blocks[bi].label + '. Press Play to listen.';
    labelPlay();
  }

  playBtn.addEventListener('click', () => (state === 'paused' ? resume() : startAt(bi)));
  pauseBtn.addEventListener('click', () => { pause(); playBtn.focus(); });
  stopBtn.addEventListener('click', () => { finish('Stopped. Your place is kept.'); playBtn.focus(); });
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  goBtn.addEventListener('click', () => startAt(Number(fromSel.value) || 0));
  function setMore(open) {
    if (open) { if (state !== 'playing') { const keep = bi; refresh(); bi = Math.min(keep, Math.max(0, blocks.length - 1)); } fromSel.value = String(bi); }
    more.hidden = !open;
    moreBtn.setAttribute('aria-expanded', String(open));
    bar.classList.toggle('open', open);
    padBody();
  }
  moreBtn.addEventListener('click', () => setMore(more.hidden));
  btn('close').addEventListener('click', () => { setMore(false); moreBtn.focus(); });
  bar.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !more.hidden) { setMore(false); moreBtn.focus(); } });

  // Small player: only Play/Pause and a button to bring the full player back. Remembered on this device.
  const minBtn = btn('min'), maxBtn = btn('max');
  function setMini(on) {
    if (on) setMore(false);
    bar.classList.toggle('mini', on);
    [prevBtn, nextBtn, stopBtn, moreBtn, minBtn].forEach((b) => { b.hidden = on; });
    maxBtn.hidden = !on;
    prefs.mini = on;
    savePrefs();
    padBody();
  }
  minBtn.addEventListener('click', () => { setMini(true); maxBtn.focus(); });
  maxBtn.addEventListener('click', () => { setMini(false); minBtn.focus(); });
  window.addEventListener('pagehide', () => { hush(); });

  // The player sits at the bottom of the screen; keep the page's last lines clear of it.
  function padBody() { document.body.style.paddingBottom = (bar.offsetHeight + 12) + 'px'; document.documentElement.style.setProperty('--player-h', bar.offsetHeight + 'px'); }

  // "Listen from here" beside every heading and verse. app.js adds the other buttons first.
  function addHereButtons() {
    const svg = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
    article.querySelectorAll('[data-anchor]').forEach((el) => {
      const tools = el.querySelector('.mark-tools');
      if (!tools || tools.querySelector('.ls')) return;
      const label = el.dataset.label || (el.tagName === 'TR' ? 'Verse ' + el.id.split('-')[1] : el.textContent.trim().slice(0, 80));
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ls icon-btn';
      b.title = 'Listen from here';
      b.innerHTML = svg + '<span class="visually-hidden">Listen from here: ' + label.replace(/[<&>]/g, '') + '</span>';
      b.addEventListener('click', () => {
        const list = collectBlocks();
        let i = list.findIndex((x) => x.el === el);
        if (i < 0) i = list.findIndex((x) => el.compareDocumentPosition(x.el) & Node.DOCUMENT_POSITION_FOLLOWING);
        if (i < 0) { status.textContent = 'Nothing to read here with the current reading settings.'; return; }
        startAt(i, label);
      });
      tools.append(b);
    });
  }
  // ---------- One verse: "Recitation" and "Translation" under each verse ----------
  const PLAY_SVG = '<svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14"><path d="M7 5l12 7-12 7z" fill="currentColor"/></svg>';
  const STOP_SVG = '<svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14"><path d="M6 6h12v12H6z" fill="currentColor"/></svg>';
  // Shows which verse button is playing, so a second tap stops it.
  function playing(btnEl) {
    article.querySelectorAll('.vp-btn[aria-pressed="true"]').forEach((x) => { x.setAttribute('aria-pressed', 'false'); x.querySelector('.ico').innerHTML = PLAY_SVG; });
    if (btnEl) { btnEl.setAttribute('aria-pressed', 'true'); btnEl.querySelector('.ico').innerHTML = STOP_SVG; }
  }
  function startSolo(tr, kind, btnEl) {
    if (solo && solo.el === tr && solo.kind === kind && state !== 'stopped') { finish('Stopped.'); return; }
    hush();
    solo = null;
    refresh();
    const n = Number(tr.id.split('-')[1]);
    const en = tr.querySelector('.en'), ar = tr.querySelector('td.ar');
    let segs;
    if (kind === 'ar') {
      segs = [{ lang: 'recite', verse: n, text: ar ? cleanAr(ar.textContent) : '' }];
    } else {
      segs = en ? segments(en).filter((r) => r.lang === 'en' || readArabic()) : [];
      if (!segs.length) { status.textContent = 'This verse has no translation to read yet.'; return; }
    }
    let i = blocks.findIndex((b) => b.el === tr);
    if (i < 0) { blocks.push({ el: tr, label: 'Verse ' + n, segs, kind: 'verse', snip: '' }); i = blocks.length - 1; }
    solo = { el: tr, kind };
    errors = 0;
    state = 'playing';
    bi = i; ci = 0;
    parts = partsOf({ segs });
    mark(blocks[bi]);
    playing(btnEl);
    setState('playing', (kind === 'ar' ? 'Reciting ' : 'Reading the translation of ') + 'verse ' + n + '.');
    now.textContent = (kind === 'ar' ? 'Recitation: ' : 'Translation: ') + 'Verse ' + n;
    speakNext();
  }
  function addVerseButtons() {
    article.querySelectorAll('table.verses tbody tr[id]').forEach((tr) => {
      const en = tr.querySelector('td.en');
      if (!en || en.querySelector('.verse-play')) return;
      const n = tr.id.split('-')[1];
      const row = document.createElement('span');
      row.className = 'mark-tools verse-play';
      const make = (kind, text, aria) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'vp-btn';
        b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', aria + ' of verse ' + n);
        b.innerHTML = '<span class="ico">' + PLAY_SVG + '</span>' + text;
        b.addEventListener('click', () => startSolo(tr, kind, b));
        return b;
      };
      if (surah) row.append(make('ar', 'Recitation', 'Play the Arabic recitation'));
      row.append(make('en', 'Translation', 'Listen to the English translation'));
      en.append(row);
    });
  }
  function init() {
    addHereButtons();
    addVerseButtons();
    refresh();
    bi = savedIndex();
    bar.classList.add('player');
    bar.querySelector('.listen-controls').hidden = false;
    status.textContent = '';
    setState('stopped', '');
    if (bi > 0) { mark(blocks[bi], false); now.textContent = 'Your place: ' + blocks[bi].label; fromSel.value = String(bi); }
    if (prefs.mini) setMini(true);
    padBody();
    if ('ResizeObserver' in window) new ResizeObserver(padBody).observe(bar); else window.addEventListener('resize', padBody);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
