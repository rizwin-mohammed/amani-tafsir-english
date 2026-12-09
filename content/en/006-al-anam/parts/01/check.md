# Check: Al-An'am part 01 (introduction and verses 1–13)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5. This check also covers the surah files `meta.json` and `intro.md`.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 1–11 (book pp. 1409–1419). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. 300 dpi crop: the footnote line "മാനീ (ماني-Manes)" on p. 1411. PDF p. 171 (the last) was rendered at 50 dpi for the last page number.
- **`meta.json`.** title_ml "സൂറതുൽ അൻആം": the title on p. 1409 is "6. സൂറതുൽ അൻആം" (cartouche سورة الأنعام). Right. Pages 1409–1579: p. 1409 is the surah's first page; PDF p. 171 shows 1579 under the closing dua and colophon. Right. **Volume 3**: the front-matter files `00. Vol3_1209-1219.pdf` and `00. Vol4_1885 - 1895.pdf` put pp. 1409–1579 in Volume 3; nothing in this PDF names the volume (as Al-Ma'idah). Status "draft"; left, as earlier surahs at this stage.
- **`intro.md`** follows the Al-Ma'idah format (heading "## 6. Suratul An'am", the Arabic title, the line "Revealed in Makkah – Verses 165 – Sections (Ruku') 20" (no footnote star is printed), [p. 1409] marker, the one-paragraph introduction, the Bismillah). The whole introduction, the Bismillah and the start of the verse 1 panel and table are on p. 1409, so there is no other marker in `intro.md`. Right.
- **Verse numbering.** The book's panels 1–13 match `data/quran-uthmani.json` 6:1–13 one to one (the site has 165 verses, as the book's title line; 6:13 begins ۞وَلَهُۥ, as the book's panel «13»). No numbering TNs are needed.
- **Boundaries.** The part starts at the beginning of the surah. It ends on p. 1419 with "… അവൻ രേഖപ്പെടുത്തിവെച്ചിരിക്കുന്നു.’ (ബു:മു.)."; directly below is the panel «14», which belongs to the next part. Nothing printed in between is missing.
- Groups: *[Verses 1–3]* (panels pp. 1409–1410, table p. 1410, commentary pp. 1410–1412) | *[Verses 4–5]* (panels pp. 1412–1413, table and commentary p. 1413) | *[Verse 6]* (panel pp. 1413–1414, table and commentary p. 1414) | *[Verses 7–10]* (panels pp. 1414–1415, table pp. 1415–1416, commentary pp. 1416–1417) | "### Section – 2" (no introduction, p. 1417) | *[Verse 11]* (panel and table p. 1417, commentary p. 1418) | *[Verses 12–13]* (panels and table p. 1418, commentary p. 1419). Right.
- Files: `part.json`, `verses.json` (13 verses), `words.json` (131 entries), `commentary.md`. Every English sentence of the introduction and the commentary was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote (p. 1411, (*) ثنوية / Mani) is present after the paragraph that holds its marker (ദിത്വവാദത്തി(*)ന്റെ).
- `verses.json` and every `words.json` gloss match the images in the printed order, including the printed forms kept in `ml`: v. 1 "സ്തുതി(യും)" (the text layer's "(-യും)" is the converter's), v. 2 "അടുക്കലുണ്ട്താനും" (joined), the v. 2 gloss "തിരുമാനിച്ചു", the v. 1 gloss "… (ഉണ്ടാക്കുക)യും ചെയ്തു ഏർപ്പെടുത്തുകയും ചെയ്തു." (no comma), v. 11 with no full stop after the closing ’, v. 12 with a closing ’ and no opening ‘, "തങ്ങളുടെസ്വന്തങ്ങളെ" (gloss, joined). All mirrored in `en`.
- `[p. N]` markers 1410–1414 and 1416–1419. P. 1415 holds only panels and the table (no marker, as earlier panel-only pages). 1410, 1413, 1414, 1416, 1418 and 1419 stand at the first commentary line after a table; 1411 at the paragraph "حمد (സ്തുതി) …"; 1412 "creep*[p. 1412]*ers" (സസ്യല / താദികൾ); 1417 before the bracketed Arabic, the page's first words (the English puts "The import of having said" before the quoted Malayalam, which ends p. 1416). Right.
- Honorifics: ﷺ printed 2 times (p. 1413 നബി ﷺ യുടെ; p. 1419 നബി (ﷺ)); (a) once (p. 1411 ആദം (അ)); no (r). The English has the same, in the same places; the bare നബി on p. 1416 and ആദമിനെ on p. 1411 have none, as printed.
- Arabic (checked by script against `data/quran-uthmani.json`): **ٱلۡحَمۡدُ لِلَّهِ** (p. 1410, printed الحمدلله), **ٱلظُّلُمَٰتِ**, **ٱلنُّورَ** (p. 1411), **ٱلۡحَقِّ** (p. 1413, from بِٱلۡحَقِّ 6:5), **وَلَوۡ فَتَحۡنَا عَلَيۡهِم بَابٗا مِّنَ ٱلسَّمَآءِ** (15:14, with the printed "..... الحجر – ١٤، ١٥" as earlier parts keep Arabic-script references), **وَلَوۡ أَنزَلۡنَا مَلَكٗا لَّقُضِيَ ٱلۡأَمۡرُ** (6:8), the Bismillah: all byte-exact. Kept plain because they are not a Quran phrase or are general formulas: سورة الأنعام (title), سورة الانعام, قالوا, قل (intro; the formulas that begin many replies, not one verse), حمد, ثنوية, ماني (300 dpi: ماني with dots), الله اعلم. Every `ar` in `words.json` is in its verse, in order, byte-exact and paired with the right gloss.

## Corrections made (before → after)

### Wording and structure

1. p. 1410, first commentary sentence: "**ٱلۡحَمۡدُ لِلَّهِ** (All praise is Allah's): this is the second of the five surahs that begin with the praise-glorification sentence." → "This is the second of the five surahs that begin with the praise-glorification sentence **ٱلۡحَمۡدُ لِلَّهِ** (All praise is Allah's)." The print names the sentence (الحمدلله (…) എന്നുള്ള സ്തുതികീർത്തന വാക്യം കൊണ്ട്); the colon heading was not printed.
2. p. 1411: "worshipping and praying to things … and making them equal and making them match with Him" → "making things … equal with Him and making them match with Him, by worshipping and praying to them". The print has ആരാധിച്ചും പ്രാർത്ഥിച്ചും കൊണ്ട് (the means) before സമപ്പെടുത്തുകയും കിടയൊപ്പിക്കുകയും ചെയ്യുന്നത്.
3. p. 1416: സ്വഭാവ പ്രകൃതി "the nature and disposition of an angel" → "the disposition and nature of an angel", and മനുഷ്യപ്രകൃതിയിലും മനുഷ്യസ്വഭാവത്തിലും "in human disposition and in human nature" → "in human nature and in human disposition" (printed order; പ്രകൃതി "nature", സ്വഭാവം "disposition").
4. `words.json` v. 7 فَلَمَسُوهُ "എന്നിട്ട് അവർ അതിനെ തൊട്ടു": "and they touched it" → "then they touched it" (എന്നിട്ട് is "then" elsewhere in this part, e.g. فَأَهۡلَكۡنَٰهُم).
5. `verses.json` v. 9 "(അഥവാ ആക്കേണ്ടി വരുമായിരുന്നു)": "(that is, would have to make)" → "(or would have to make)". Earlier verse and gloss files render "(അഥവാ" "or" 53 times ("that is" 5); the p. 1412 commentary already has "or" for അഥവാ.

### Renderings aligned with earlier parts

6. p. 1412 രത്നച്ചുരുക്കം: "jewel-summary" → "précis", as Al-Baqarah part 37, Ali 'Imran part 12 and Al-Ma'idah part 11 (whose check corrected the same word).
7. p. 1413 പുലർച്ച ×2: "coming true" → "fulfilment" ("the fulfilment of that real", "its worldly fulfilment and fruit"), as Al-Baqarah and Ali 'Imran.
8. p. 1416 ദൈവദൂതന്മാർ: "messengers of God" → "divine messengers", as the earlier term tables (ദൈവദൂതൻ "divine messenger").
9. p. 1417 നടപടിച്ചട്ടം: "a set rule of procedure of Allah" → "an established practice of Allah", as An-Nisa' part 26 (നടപടിച്ചട്ടങ്ങൾ "established practices").

### Formatting

10. p. 1411: a stray line break inside the sentence "Then,⏎from the human seed …" removed.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Points the translator asked about

1. **DOUBT p. 1412** "വർത്തമാനകാലം മുതൽ മരണം മുതൽക്കുള്ള കാലമോ": confirmed on the image as printed; the second alternative cannot be settled from the page. DOUBT kept.
2. **Footnote p. 1411**: placed after its paragraph; right. The main text prints ദിത്വവാദം ("dualism"), the footnote ദ്വൈതവാദം-Dualism ("the doctrine of duality - Dualism", so that the printed English word is not doubled). Two Malayalam words, one sense; kept. The reviewer may prefer the two renderings the other way round (ദിത്വ- looks like ദ്വിത്വ- "duality").
3. **Page markers**: confirmed (see above).
4. **Mirrored print features**: panel «12» closing ’ without opening ‘; the Al-Hijr 14 quotation opened and not closed before the Arabic; അടുക്കലുണ്ട്താനും; തിരുമാനിച്ചു; the full stop before എന്നൊക്കെ on p. 1419 (rendered as a sentence break, "With things like these Allah warns …"). All confirmed; kept. The p. 1417 English puts ‘ ’ around "if We had sent down an angel, the matter would have been decided", which the print gives without quotation marks; kept for readability (punctuation only).
5. **Wording.** v. 1 "(All) praise (entirely)" for "(സർവ്വ) സ്തുതി(യും)": a bracketed -ഉം is usually "(too)" (Al-Baqarah 23, Ali 'Imran 07), which would mislead here; sense renderings exist (An-Nisa' 11 "(any) helper"). Kept; open point. v. 3 "your secret, and your open" (നിങ്ങളുടെ രഹസ്യവും, നിങ്ങളുടെ പരസ്യവും): literal, as the gloss; kept, open point. v. 12 "in His own name" (തന്റെ സ്വന്തം പേരിൽ), with the gloss "in the name of His own self": literal and consistent; kept. v. 4 gloss رَبِّهِمۡ "അവരുടെ രക്ഷിതാവിന്റെ" "of their Lord" (glossary രക്ഷിതാവ് = Lord) beside the panels' റബ്ബ് "Rabb": two printed words, two renderings; right.
6. **Arabic**: confirmed (see above).
7. **Honorifics**: confirmed (see above).
8. **Terms**: see the table; four aligned (corrections 6–9).

## Checked and left as they are

- Intro "(the chapter of the cattle - of the goats, cows and camels -)" for "(കാലികളുടെ-ആടുമാടൊട്ടകങ്ങളുടെ-അധ്യായം)": the print's dashes kept around the explanation. Left.
- p. 1412 "When the worldly life will end, or when the Day of Qiyamah will be": അഥവാ "or", as earlier parts. Left.
- p. 1416 "he will have to be sent only by making him …" for തന്നെ അയക്കേണ്ടി വരും: the emphasis read as "only"; the sense (an angel could come only in human form) is the author's. Left.
- v. 8 "then, they will not be heeded" for ഗൗനിക്കപ്പെടുകയില്ല (future, as printed). Left.
- `part.json` verses "1-13", pages "1409-1419", PDF pages "1-11": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. **DOUBT p. 1412**: the second alternative for the second term ("the time from the present time from death onward" as printed).
2. **v. 1 "(entirely)"** for the bracketed (യും) (see point 5).
3. **v. 3 "your open"** for പരസ്യം (see point 5).
4. **ദിത്വവാദം / ദ്വൈതവാദം** renderings (see point 2).
5. **Volume 3** in `meta.json` rests on the front-matter file names and page ranges, not on a statement in this PDF.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| സ്തുതികീർത്തനം | hamd | praise-glorification |
| സമപ്പെടുത്തുക / കിടയൊപ്പിക്കുക | ya'dilun | make equal(s) (as earlier term tables) / make match(es) |
| ഇരുട്ട് / വെളിച്ചം | — | the dark / the light (അന്ധകാരം / പ്രകാശം "darkness / light") |
| ദിത്വവാദം / ദ്വൈതവാദം | thanawiyyah (ثنوية) | dualism / the doctrine of duality |
| ദേവപ്രതിഷ്ഠ / ഭൂതപ്രതിഷ്ഠ | — | consecrated images of gods / of demons |
| ഏകാരാധ്യൻ | — | the sole object of worship (ആരാധ്യൻ "object of worship", as earlier) |
| ബഹുദൈവ വിശ്വാസികൾ | mushrikin | the polytheists (as earlier term tables) |
| പ്രതിഫല നടപടി | — | the action of recompense |
| രത്നച്ചുരുക്കം | — | précis (as earlier) |
| പുലർച്ച | — | fulfilment (as earlier) |
| യഥാർത്ഥം | al-haqq | the real (as earlier) |
| വൃത്താന്തം | anba' | account |
| ആഭിചാരം / മാരണം | sihr | sorcery / witchcraft (as earlier) |
| ഗൗനിക്കുക / ഒഴിവ് കൊടുക്കുക | yunzarun | heed (as earlier) / give respite |
| ദൈവദൂതൻ | — | divine messenger (as earlier) |
| നടപടിച്ചട്ടം | — | established practice (as An-Nisa' part 26) |
| ഇച്ഛാസ്വാതന്ത്ര്യം | — | freedom of will (as earlier) |
| പര്യവസാനം / കലാശം | 'aqibah | final outcome (as earlier) / upshot |
