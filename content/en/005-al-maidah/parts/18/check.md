# Check: Al-Ma'idah part 18 (verses 109–115; the book's verses 112–118)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 174–182 (book pp. 1393–1401). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 17 ends on p. 1393 with "… അല്ലാഹു സമുദായത്തിന് സൽബുദ്ധിയും, തന്റേടവും തോന്നിപ്പിക്കട്ടെ!"; directly below it are "വിഭാഗം - 15" (no introduction) and the book's panel «112» (يَوۡمَ يَجۡمَعُ ٱللَّهُ ٱلرُّسُلَ = site 5:109), where this part starts. This part ends on p. 1401 with "… അഭിപ്രായത്തെയും ശരിവെച്ചു കാണുന്നു. الله اعلم"; directly below it are "വിഭാഗം - 16" and the book's panel «119» (وَإِذۡ قَالَ ٱللَّهُ يَٰعِيسَى ٱبۡنَ مَرۡيَمَ ءَأَنتَ قُلۡتَ = site 5:116), which belong to the next part. Nothing printed in between is missing.
- Groups: *[Verse 109]* (book 112: panel p. 1393, table pp. 1393–1394, commentary p. 1394) | *[Verses 110–111]* (book 113–114: panels pp. 1394–1395, table p. 1396, commentary pp. 1396–1397) | *[Verses 112–115]* (book 115–118: panels pp. 1397–1398, table pp. 1398–1399, commentary pp. 1399–1401). The heading "### Section – 15" stands before the first group, as in parts 01–17. Right.
- Files: `part.json`, `verses.json` (verses 109–115), `words.json` (122 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the printed slips kept in `ml`: the stray opening bracket "(സന്ദർഭവും;" in panel «113» (v. 110); the unclosed ‘ of Allah's speech in v. 110 (it ends ";-") and in v. 115; the full stop in the v. 110 gloss "എന്റെ അനുവാദം കൊണ്ട്. അനുമതി പ്രകാരം"; "നീസാക്ഷ്യം" run together (v. 111 gloss). All mirrored in `en`.
- **ZWNJ.** The translator removed every U+200C from `ml`. Earlier parts keep a ZWNJ only where the image shows a separated virama that matters (e.g. ചെയ്‌വിൻ, Al-Baqarah); elsewhere the converter's ZWNJs are dropped (most earlier verses/words files have 0–4). Nothing in this part's `ml` is of that kind (no ചെയ്‌വ-type cluster); മുസ്ലിം, ഇസ്റാഈൽ, ശിക്ഷിക്ക- etc. show nothing beyond the font's normal form. Left as is.
- `[p. N]` markers 1394, 1396, 1397, 1399, 1400, 1401. P. 1393 is the start page (only the heading, panel «112» and the first table line); pp. 1395 and 1398 hold only panels and tables (no marker, as parts 15–17). 1394, 1396 and 1399 stand at the first commentary line after the tables; 1397 "super*[p. 1397]*human" (അമാ / നുഷിക; the clause "which this verse pointed out as having occurred at his hand", printed on p. 1396, follows it in the English because the English puts the relative clause after the noun); 1400 "Then, *[p. 1400]* what could be the reason" (അപ്പോൾ, / ‘താങ്കളുടെ); 1401 "mission-propagation of 'Isa Nabi (a) *[p. 1401]* are the Hawariyys" (വന്നവ / രാണ് ഹവാരിയ്യുകൾ). Right.
- Honorifics: (a) printed 10 times (p. 1394 ×1, 1396 ×1, 1397 ×1, 1399 ×2, 1400 ×4, 1401 ×1); (r) 6 times (p. 1397 Ibn Kathir ×2; p. 1401 Ibn 'Abbas and 'Ammar (one (റ)), Hasan and Mujahid (one), Ibn Jarir, Ibn Kathir). The English has the same counts in the same places; no ﷺ is printed and none is added.
- Quran quotations in the commentary, byte-exact from `data/quran-uthmani.json` (checked by script): **فَلَنَسۡـَٔلَنَّ ٱلَّذِينَ أُرۡسِلَ إِلَيۡهِمۡ وَلَنَسۡـَٔلَنَّ ٱلۡمُرۡسَلِينَ** (p. 1394, the whole of 7:6, reference "Al-A'raf: 6" as printed); **لَا عِلۡمَ لَنَآ**... (p. 1394, from 5:109); **هَلۡ يَسۡتَطِيعُ رَبُّكَ**... and **ٱتَّقُواْ ٱللَّهَ**... (p. 1400, from 5:112), with the printed trailing dots. Hand-typed non-Quran Arabic kept plain as printed: الماضى (p. 1397), المائدة ×2 (p. 1399); **الله اعلم** at the end bold, as in most earlier parts. Every `ar` in `words.json` is in its verse, in order (checked by script), byte-exact and paired with the right gloss.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «112» (يَوۡمَ يَجۡمَعُ ٱللَّهُ ٱلرُّسُلَ) = 5:109; «113» (إِذۡ قَالَ ٱللَّهُ يَٰعِيسَى ٱبۡنَ مَرۡيَمَ ٱذۡكُرۡ نِعۡمَتِي) = 5:110; «114» (وَإِذۡ أَوۡحَيۡتُ إِلَى ٱلۡحَوَارِيِّـۧنَ) = 5:111; «115» (إِذۡ قَالَ ٱلۡحَوَارِيُّونَ) = 5:112; «116» (قَالُواْ نُرِيدُ) = 5:113; «117» (قَالَ عِيسَى ٱبۡنُ مَرۡيَمَ ٱللَّهُمَّ) = 5:114; «118» (قَالَ ٱللَّهُ إِنِّي مُنَزِّلُهَا) = 5:115. Offset 3 throughout; no split in this part.

- Commentary references by the book's number: "114-ാം വചനത്തിൽ" (p. 1397, the Hawariyys' wahy) = 5:111; "114-ാം വചനത്തിൽ" (p. 1399, the Hawariyys' faith) = 5:111; "113-ാം വചനത്തിൽ" (p. 1400, the signs) = 5:110. All three TNs in the agreed form. Right.

## Corrections made (before → after)

### Wording

1. p. 1394: "It is indeed fully and completely knowing everything that Allah asks, too." → "It is indeed while knowing everything fully and completely that Allah asks, too." The print is എല്ലാം തികച്ചും പരിപൂർണമായി അറിഞ്ഞുംകൊണ്ട് തന്നെയാണ് അല്ലാഹു ചോദിക്കുന്നതും: Allah asks while knowing; the English could be read as "knowing everything that Allah asks".
2. p. 1401: "‘Very well, the food-platter will be sent down for you," → "‘Very well, I will send down the food-platter for you,". The print ഇറക്കിത്തരാം is the active first-person promise ("I will send down (for you)"), as in the panel of v. 115 (ഞാൻ നിങ്ങൾക്ക് അത് ഇറക്കിത്തരാം); the passive changed the voice.
3. Word table v. 110, وَتُبۡرِئُ: "and when you were healing" → "and you were healing". The print നീ സുഖപ്പെടുത്തുകയും ചെയ്തിരുന്ന has no "when" (the following gloss names the objects).

### Additions removed

4. v. 110 panel: "you shape (something) like the shape of a bird" → "you give form like the shape of a bird". The print (നീ രൂപപ്പെടുത്തുകയും) has no bracketed word here; round brackets are the author's. (In Ali 'Imran 49 the author's own "(രൂപം)" is printed, which is why "(a form)" stands there.)
5. p. 1399: "It is the supra (eating mat), table, platter and the like" → "It is the eating-mat, table, platter and the like". The bracket was not printed (സുപ്ര, മേശ, തളിക മുതലായവക്കാണ്). സുപ്ര (from Arabic sufrah) is the mat or cloth spread for eating; rendered "eating-mat", the translator's own gloss.

### Consistency

6. v. 111 and v. 112 panels: "the ‘Hawariyys’" → "the ‘Hawariyy’s" (×2). The print is ‘ഹവാരിയ്യു’കൾ, with the closing quote before the plural ending; earlier parts render this pattern as ‘Muslim’s, ‘Nasrani’s, ‘Mursal’s, and the commentary of this part (p. 1397) already has ‘Hawariyy’s. Ali 'Imran 52's ‘Hawariyys’ renders ‘ഹവാരിയ്യുകൾ’ (quote round the whole word).

No reversed negations, changed numbers or conditions, tense or may/must errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **The questioning of the Rasuls (p. 1394).** Even the prophets tremble; they do not know their communities' condition after their time, only "to some extent" the response in their lifetime; precise and comprehensive knowledge belongs to Allah only. As printed.
- **When the conversation with 'Isa (a) takes place (p. 1397).** "not in his physical life"; "either" after he was raised up, "or else" (as Ibn Kathir (r) pointed out) on the Day of Qiyamah; the past-tense forms "no obstacle"; the Quran's habit for matters "certain to happen". As printed.
- **Wahy to the Hawariyys (p. 1397).** "it need not be thought that they were prophets"; 28:7, 16:68; linguistic meaning, "not wahy in the technical meaning"; Shura 51. As printed.
- **Meaning of هَلۡ يَسۡتَطِيعُ (p. 1400).** "not the outward meaning, whether Allah has the power", the three possible senses in the printed order; 'Isa's (a) reply "may also be this" (ഇങ്ങിനെയുമായിരിക്കും); "not befitting for true believers". The four aims (1)–(4), with "Not that their aim is to test" in (3). As printed.
- **Was the platter sent down (p. 1401).** Allah has not made it clear; no other decisive proofs; the majority hold it was sent down; "Nor is it that some indications of this are not obtained" keeps the printed double negative (ലഭിക്കാതെയുമില്ല); "not all the riwayahs, either, are ones that may be rejected"; Hasan and Mujahid (r): the demand withdrawn, so not sent down; Ibn Jarir (r) confirms the majority; Ibn Kathir (r) "can be seen to have confirmed as right the opinion that the platter was not sent down, too" (അഭിപ്രായത്തെയും … ശരിവെച്ചു കാണുന്നു, with the printed -ഉം). As printed.
- **The threat (v. 115 and p. 1401).** "a punishment with which I do not punish anyone among the people of the world"; "a severe punishment which I have not given to anyone before"; "they will have to suffer" (അവർ, plural, as printed). As printed.

## Points the translator asked about

1. **Mirrored printing slips**: all confirmed on the images (see above), plus the unclosed bracket before "(അഅ്റാഫ്:6)" on p. 1394, the unclosed ‘ before "താങ്കളുടെ റബ്ബിന്" and before "നിങ്ങൾ സത്യവിശ്വാസികളാണെങ്കിൽ" (p. 1400) and before "ശരി," (p. 1401). Kept.
2. **Panel «114» നാം ("We") for أَوۡحَيۡتُ**: the print has നാം; the word table has ഞാൻ, and the same panel has എന്നിലും, എന്റെ റസൂലിലും. No earlier part has a TN for a നാം/ഞാൻ difference in the author's own rendering; the sense (Allah gave wahy) is not changed, and the author uses നാം for Allah freely, so it is not an evident slip. Kept "We" without TN; listed as an open point for the reviewer.
3. **ഹവാരീകൾ "the Hawaris"** (p. 1399) beside ഹവാരിയ്യുകൾ "Hawariyys": the print has two spellings; Al-Ma'idah part 04 rendered the short spelling ഹവാരികൾ as ‘Hawari’s. Kept; see correction 6 for the panel quotes.
4. **Page markers**: right (see above).
5. **Subjectless passives / double negative**: p. 1397 "It is about this that it was said that the Israelites were held back for you" (… തടുത്തുതന്നുവെന്ന് പറഞ്ഞത്) and p. 1401 "Was the food-platter sent down?" (ഇറക്കുകയുണ്ടായോ) leave the subject unnamed as the print does. Left. p. 1401 "will be sent down" corrected (correction 2). Double negative at printed strength: right.
6. **"your (your)" / "you (you)"** for നിന്റെ (താങ്കളുടെ) / നീ (താങ്കൾ): as Al-Baqarah part 10 ("you (you)" for താങ്കൾ (നീ)). Kept.
7. **Arabic**: right (see above).
8. **Honorifics**: right (see above).
9. **ZWNJ**: see above; left as is.
10. **Reference TNs**: right.
11. **Terms**: "food-platter" (ഭക്ഷണത്തളിക, new; "platter" for തളിക), "festival" (ഉൽസവം; "festival day" in earlier Ma'idah parts for the 'Arafah hadith), "feast-day" (പെരുന്നാൾ, gloss only), "apostles" (അപ്പോസ്തലന്മാർ, new), "disciples" (ശിഷ്യന്മാർ, as earlier parts), "eyewitnesses" (ദൃക്സാക്ഷികൾ; An-Nisa' part 08 has "eye-witness" in a gloss), "Holy Spirit" (as Al-Baqarah 87, 253), "the one with white leprosy" and "the one born blind" (as Ali 'Imran 49), "guard against Allah" (as 25 earlier verse uses). "supra" replaced (correction 5).

## Checked and left as they are

- v. 110 "-and the (occasion when you heal …": the stray printed "(" is mirrored where it stands. Left.
- p. 1394 "(We have no knowledge, You indeed are, are You not, the One who knows well the unseen matters)": the printed എന്ന് after the bracket is carried by the colon after "reply". Left.
- p. 1400 "Can your Rabb send down …" for കഴിയുമോ, against the panel's "is it possible for your Rabb" for സാധിക്കുമോ: two Malayalam words, two renderings. Left.
- `part.json` verses "109-115", pages "1393-1401", PDF pages "174-182": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. **Panel «114» (v. 111) നാം "We"** for the Arabic first-person singular أَوۡحَيۡتُ (the word table has ഞാൻ "I"). Kept as printed, without TN; the reviewer may want a TN.
2. **Verse numbering**: as parts 01–17 (site numbering with TNs); offset 3, no split in this part.

There are no DOUBT markers in the files.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ഭക്ഷണത്തളിക / തളിക | ma'idah | food-platter / platter |
| സുപ്ര | (sufrah) | eating-mat |
| ഉൽസവം / പെരുന്നാൾ | 'id | festival / feast-day |
| അപ്പോസ്തലന്മാർ | — | apostles |
| ദൃക്സാക്ഷികൾ | — | eyewitnesses |
| ഹവാരിയ്യുകൾ / ഹവാരീകൾ | hawariyyun | Hawariyys (‘Hawariyy’s where the print quotes ‘ഹവാരിയ്യു’കൾ) / Hawaris |
