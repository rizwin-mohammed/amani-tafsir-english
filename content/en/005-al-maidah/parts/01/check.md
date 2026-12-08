# Check: Al-Ma'idah part 01 (introduction and verses 1–2; the book's verses 1–3)

Checked on 2026-12-06 by an independent checker session, following TRANSLATING.md section 5. This check also covers the surah files `meta.json` and `intro.md`.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 1–10 (PDF p. 1 is the blank p. 1220; book pp. 1221–1229 are PDF pp. 2–10). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. 300 dpi crops: the 22:32 line on p. 1226 (position of "- الحج :") and "[മത] ചിഹ്നങ്ങളെ" in the verse 2 panel (p. 1224); one crop of the p. 1224 word table was mis-aimed. PDF p. 189 (the last) was rendered at 60 dpi for the last page number. For the verse-number notes, the text layer of PDF pp. 29–31, 153–155 and 178–179 was read for the book's panels 8–10, 97–98 and 115–116.
- **`meta.json`.** title_ml "സൂറതുൽ മാഇദഃ": the title on p. 1221 is "5. സൂറതുൽ മാഇദഃ". Right. Pages 1221–1408: p. 1221 is the surah's first page; PDF p. 189 shows 1408 under the closing Arabic colophon (the book's verse 123). Right. **Volume 3**: the front-matter file `00. Vol3_1209-1219.pdf` starts Volume 3 at p. 1209 (as noted in the An-Nisa' part 01 check), so pp. 1221–1408 fall in Volume 3; nothing in this PDF names the volume. Status "draft"; left.
- **`intro.md`** follows the An-Nisa' format (heading "## 5. Suratul Ma'idah", Arabic title, the line "Revealed in Madinah – Verses 123* – Sections (Ruku') 16", [p. 1221] marker, the introduction, the Bismillah). The whole introduction, the Bismillah, the verse 1 panel and table and the footnote "(*) വചനങ്ങൾ 120 എന്നും എണ്ണപ്പെട്ടിട്ടുണ്ട്. …" are all on p. 1221, so there is no [p. 1222] in `intro.md`; the footnote is placed after the title line, where its (*) stands. Right.
- **Boundaries.** The part starts at the very beginning of the surah on p. 1221 (no "വിഭാഗം" heading). It ends on p. 1229 with "… അല്ലാഹു ഓർമിപ്പിക്കുന്നു. (وَٱتَّقُواْ ٱللَّهَ إِنَّ ٱللَّهَ شَدِيدُ ٱلۡعِقَابِ )"; directly below is the book's verse 4 (site verse 3) panel. Nothing printed between is missing.
- Groups: *[Verse 1]* (book v. 1: panel and table p. 1221, commentary p. 1222) | *[Verse 1, from أُحِلَّتۡ]* (book v. 2: panel and table p. 1222, commentary pp. 1222–1223) | *[Verse 2]* (book v. 3: panel and start of table p. 1224, table and commentary pp. 1225–1229). Right.
- `verses.json` (2 verses), `words.json` (49 entries: 1: 16; 2: 33), `commentary.md`. Every English sentence of the introduction and the commentary was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote (p. 1223, "(*) كما فى الرازي وغيره") is present after its paragraph.
- `verses.json` and every `words.json` gloss match the images in the printed order, including "നിശ്ചയമായുംഅല്ലാഹു" and "മാസത്തെയുംഅരുത്" (printed joined), "ഹേ." (v. 2 panel), "ചെയ്യുവീൻ" twice, "അമർഷം-അവർ", and the text layer's "പ്രരിപ്പിക്കുകയും", which the image shows as പ്രേരിപ്പിക്കുകയും (the files have the image's form).
- `[p. N]` markers 1221–1229. P. 1224 holds only the book's verse 3 panel and the start of its word table, so it has no marker (as earlier panel-only pages). Page turns: "four-footed beasts, *[p. 1223]*" (എന്നീ / ഉദ്ദേശത്തിലാണത്), "*[p. 1225]* In the words …" (first commentary line after the table), "‘coming down’ *[p. 1226]* and so on", "or tree bark, *[p. 1227]* as a sign" (ഒരടയാള / മായി), "was indicated *[p. 1228]* in the previous verse" (സൂചിപ്പി / ച്ചുവല്ലോ), "*[p. 1229]* Recalling some sayings". All right.
- Honorifics: ﷺ printed 5 times (p. 1226 one; p. 1227 two: നബി തിരുമേനി ﷺ, നബി ﷺയും; p. 1229 two); the English has 5, none at the bare തിരുമേനി on p. 1229 ("The noble one", as An-Nisa' parts 08–28) or at "നബി വചനങ്ങൾ". (a) printed once (ഇബ്റാഹീം നബി (അ), p. 1227); the English has 1. No (r) is printed.
- References as printed: 115-ാം (intro), 4-ാം and 98-ാം (p. 1223), സൂ:ഹജ്ജ് 32 (p. 1226), സു: അൽബക്വറഃ 194 (p. 1226), 2:125, 3:97, അൽബക്വറഃ 198-ാം, ഹിജ്റഃ 9-ാം (p. 1227), 9-ാം (p. 1228); (ബു., മു), (അ:ബു), (അ: തി), (ത്വബ്റാനി).

## The book's verse numbering

The book counts 123 verses (the p. 1221 footnote mentions the count of 120, which the site's Quran text follows). The book prints the site's verse 1 as two panels, (1) ending at بِٱلۡعُقُودِ and (2) beginning at أُحِلَّتۡ. The files use the site's numbering (required by `npm run check`): `verses.json` v. 1 holds both panels' Malayalam with "(2)" where the book's verse 2 begins, and a TN explains it; v. 2 has a TN "the book numbers this verse 3"; the commentary markers are *[Verse 1]*, *[Verse 1, from أُحِلَّتۡ]*, *[Verse 2]*, each with a short TN; `intro.md` has a TN on the 120/123 count at the footnote. This follows Al-Fatihah's precedent (site numbering plus TN) and is clear.

Every book verse number in the text has a TN, each checked against the book's own panels (text layer) and `data/quran-uthmani.json`:

- Intro "115-ാം" (the food tray): book panel 115 (PDF p. 178) "ഹവാരിയ്യുകൾ പറഞ്ഞ സന്ദർഭം … മർയമിന്റെ മകൻ ഈസാ, ആകാശത്തു നിന്ന് …" = site 5:112 (إِذۡ قَالَ ٱلۡحَوَارِيُّونَ … مَآئِدَةٗ); book 116 "അവർ പറഞ്ഞു" = 5:113. Right.
- P. 1223 "4-ാം" (what is recited): book panel 4 on p. 1229 = 5:3 (حُرِّمَتۡ عَلَيۡكُمُ ٱلۡمَيۡتَةُ). Right.
- P. 1223 "98-ാം" (hunting in ihram): book panel 98 (PDF p. 154) "… ഇഹ്റാമിൽ പ്രവേശിച്ചവരായിരിക്കെ വേട്ട(യാടിപ്പിടിക്കപ്പെടുന്ന) ജന്തുക്കളെ കൊല്ലരുത്" = 5:95 (لَا تَقۡتُلُواْ ٱلصَّيۡدَ وَأَنتُمۡ حُرُمٞ); book 97 (PDF p. 153, "… കൈകളും, കുന്തങ്ങളും …") = 5:94. Right.
- P. 1228 "9-ാം" (more detail on resentment towards a people): book panel 9 (PDF p. 30) "ഹേ, വിശ്വസിച്ചവരേ, …" = 5:8 (… وَلَا يَجۡرِمَنَّكُمۡ شَنَـَٔانُ قَوۡمٍ …); book 8 = 5:7, book 10 = 5:9. Right.

The four reference TNs were worded differently; they are now one form, "the book's verse N is verse M in this site's numbering" (correction 5).

## Corrections made (before → after)

### Meaning

1. `commentary.md`, p. 1227, "… ദുൽഹുലൈഫഃ എന്ന വാദിൽ അക്വീക്വിൽവെച്ച് അവിടുന്ന് ഇഹ്റാമിൽ പ്രവേശിക്കുകയും": അവിടുന്ന് is the respectful pronoun for the Prophet ("he"), as in all earlier parts, not "from there". "and entered ihram from there, at Wadil 'Aqiq" → "and he entered ihram at Wadil 'Aqiq".

### Renderings aligned with earlier parts

2. ചിഹ്നം / ചിഹ്നങ്ങൾ (sha'a'ir): "symbol(s)" → "emblem(s)", as Al-Baqarah parts 22, 24 and Ali 'Imran ("emblems of Allah"): v. 2 panel, v. 2 word table ("Allah's emblems, marks") and 9 places in the commentary (pp. 1226–1227, counting شعائر (emblems)).
3. അടയാളം: "sign(s)" → "mark(s)", as Al-Baqarah part 24 and later parts (where "sign" is ദൃഷ്ടാന്തം): v. 2 panel "(mark) objects", v. 2 word table, and p. 1226–1227 "special mark" ×3, "as a mark", "some marks", "such marks", "tied marks".

### Arabic byte-exact

4. `verses.json` v. 1 TN and the commentary marker *[Verse 1, from أُحِلَّتۡ]*: the word was typed with fatha before shadda; `data/quran-uthmani.json` has shadda before fatha. Replaced with the data file's bytes (the `words.json` entry already had them).

### TN wording

5. The four reference TNs were worded differently, and the p. 1223 one for "98th" said "the verse that begins with the hunting of those in ihram is verse 95", which is imprecise (5:94 is also about hunting). They now read: intro "the book's verse 115 is verse 112 in this site's numbering (see the note above)"; p. 1223 "the book's verse 4 is verse 3 …" (unchanged) and "the book's verse 98 is verse 95 …"; p. 1228 "the book's verse 9 is verse 8 …".

No dropped തന്നെ/-ഉം or list items, may/will errors, reversed negations, changed reported speech, added ﷺ, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Points the translator asked about

- **DOUBT, p. 1223, യുക്തി താൽപര്യങ്ങൾ** ("യുക്തി താൽപര്യങ്ങളെയോ മറ്റോ അടിസ്ഥാനമാക്കികൊണ്ട്"): clearly printed as two words, without -ഉം. "reason and interests" or "rational interests / considerations of reason" both fit (the same paragraph uses യുക്തി for "wisdom" in യുക്തി രഹസ്യങ്ങൾ). The page cannot settle it; DOUBT kept.
- **ചിഹ്നങ്ങൾ vs the image.** On the image (and a 300 dpi crop of the panel) the word looks like ചിഹനങ്ങളെ, but the text layer decodes it as ചിഹ്ന in every one of its 11 occurrences on pp. 1224–1227: the font draws the ഹ്ന conjunct this way. Writing ചിഹ്ന without TN is right. Note for the reviewer: Al-Baqarah part 24 recorded the same glyph (v. 158, pp. 413–414) as a misprint and kept "ചിഹന" in its files, although its text layer also reads ചിഹ്ന; the two surahs now differ in spelling of the same printed form. Not changed here (outside this part).
- **Slips mirrored, no TN** (all confirmed on the images): v. 2 panel "ഹേ." ("O."), "മാസത്തെയുംഅരുത്", "ചെയ്യുവീൻ" ×2; p. 1225 "(ഹാഉ്. റാഉ്, മീം)" ("(ha'. ra', mim)") and the reversed closing mark in ‘അലംഘനീയമാക്കി‘; p. 1226 the 22:32 bracket opened before ആരെങ്കിലും and not closed before "(സു:ഹജ്ജ് 32)"; p. 1227 "പലിക്കേണ്ടതുണ്ട്" (for പാലിക്കേണ്ടതുണ്ട്; no effect in English); p. 1229 hadith numbering "1. (2) 3." and no opening quote before "അവനെ നീ". None changes the meaning.
- **p. 1226, 22:32.** The crop shows the Arabic run "وَمَن … ٱلۡقُلُوبِ - الحج :" (the colon displaced by the line direction); the English order is right. Copy byte-exact.
- **p. 1225, حلل، حل، حلال**: order matches the transliteration "(ഹല്ലല, ഹില്ല്, ഹലാൽ)". Kept as printed.
- **Plain-script Arabic vs data-file copies.** Printed plain words that are exactly a Quran word or phrase are copied from the data file (practice since Ali 'Imran part 02): حرم → حُرُمٌ (p. 1223), شعائر الله → شَعَـٰٓئِرَ ٱللَّهِ, الشهر الحرام → ٱلشَّهۡرَ ٱلۡحَرَامَ (p. 1226); vowelled phrases likewise. Kept plain because they are not exactly a Quran phrase or are not Quran: المائدة, العقود, الله اعلم ×2, انعام, احرام, كما فى الرازي وغيره, ح ر م, حرام, حرمة, حرّم, حلل، حل، حلال, ح ل ل, شعائر, الهدى والقلائد (the Quran has وَلَا between them), ان شاء الله. The intro's يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ uses 5:1's form. `npm run check`: 14 of 18 longer quotations exact, none close-but-not-exact; the 4 "not found" are the footnote and the three root/word lists.
- **Honorifics** ﷺ 5, (a) 1: confirmed (above).

## Checked and left as they are

- Intro: "Besides pact ties of many kinds too having been described in this surah" for "പലതരം കരാർ ബന്ധങ്ങളെക്കുറിച്ചും … വിവരിക്കപ്പെട്ടിട്ടുള്ളതിനു പുറമെ" (literally "about pact ties of many kinds"): the sense is the same; left.
- The footnote كما فى الرازي وغيره has no Malayalam rendering in the book, so none is given.
- p. 1229, the inline 5:2 quotation is copied with the data file's pause mark (ٱللَّهَۖ), which the print does not show; this is the byte-exact practice.
- `part.json` verses "1-2", pages "1221-1229", PDF pages "2-10": correct.

## Open doubts for the reviewer

1. **DOUBT in the text**: യുക്തി താൽപര്യങ്ങൾ "reason and interests" / "rational interests" (p. 1223).
2. **Verse numbering**: the book's 123-verse count is shown through TNs on the site's 120-verse numbering (see above); the reviewer may prefer another presentation for later parts.
3. **ചിഹ്ന / ചിഹന** spelling differs from Al-Baqarah part 24 (see above).
4. **Volume 3** in `meta.json` rests on the front-matter file name and page range, not on a statement in this PDF.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| കരാർ ബന്ധങ്ങൾ | 'uqud | pact ties |
| ഇടപാടുബന്ധങ്ങൾ | 'uqud | dealing ties |
| അനുവദനീയം | halal | permissible (as earlier parts) |
| അലംഘനീയം | haram | unbreachable (as earlier parts) |
| ചിഹ്നങ്ങൾ / അടയാളം | sha'a'ir | emblems / mark (as Al-Baqarah) |
| ഭയഭക്തി | taqwa | God-fearing reverence (as earlier parts) |
| ശിക്ഷാ നടപടി | 'iqab | punitive action (as earlier parts) |
| കാലിജന്തുക്കൾ / മിണ്ടാജീവികൾ | bahimah | cattle animals / dumb creatures |
| (താനും) | — | (moreover) |
| യുക്തി താൽപര്യങ്ങൾ | — | reason and interests (DOUBT) |
