# Check: Al-Ma'idah part 07 (verses 33–40; the book's verses 36–43)

Checked on 2026-12-08 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 64–76 (book pp. 1283–1295), plus the text layer of PDF pp. 145 and 154 for the book's panels «92» and «98». Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. Crops at 300–400 dpi: the two sets of verb forms on p. 1284.
- **Boundaries.** Part 06 ends on p. 1283 with "… പാരിതോഷികം നൽകണമെന്നോ അല്ല. الله اعلم"; directly below is the book's panel «36» (إِنَّمَا جَزَـٰٓؤُاْ ٱلَّذِينَ يُحَارِبُونَ … = site 5:33), with no heading. This part ends on p. 1294 with "… നിവൃത്തിയില്ലല്ലോ." and the (*) footnote, which runs on at p. 1295 below the book's panel «44» (يَـٰٓأَيُّهَا ٱلرَّسُولُ لَا يَحۡزُنكَ = site 5:41, the next part) to "… അതാണ് ഇന്ന് അമേരിക്ക’." Nothing printed between is missing.
- **Section heading.** "വിഭാഗം - 6" is printed on p. 1287 after the end of the commentary on the book's verses 36–37 and directly above the book's panel «38», with no introduction. The file has "### Section – 6" before *[Verse 35]*, as part 06's Section 5. Right.
- Groups: *[Verses 33–34]* (book 36–37: panels pp. 1283–1284, tables and commentary pp. 1284–1287) | *[Verse 35]* (book 38: panel, table and commentary pp. 1287–1288) | *[Verses 36–37]* (book 39–40: panels p. 1288, tables and commentary p. 1289) | *[Verses 38–40]* (book 41–43: panels pp. 1289–1290, tables p. 1290, commentary pp. 1290–1294). Right.
- Files: `part.json`, `verses.json` (verses 33–40), `words.json` (96 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added after the corrections below. One footnote, (*) pp. 1294–1295, in three paragraphs; complete, placed after the paragraph that holds its marker ("… do not usually happen even counting by years … (\*) is, indeed, an undeniable reality").
- `verses.json` and every `words.json` gloss match the images in the printed order, including അവർക്ക് ഉണ്ട്താനും / അവർക്ക് (v. 33, see correction 6), അവർക്കുണ്ട്താനും (vv. 36, 37), നിഷേധിക്ക(നീക്കം ചെയ്യ)പ്പെടുക, ചെയ്കയും, the repeated കൂലിയായിട്ട് under نَكَٰلٗا (as printed; see below), and the v. 33 and v. 37 panels each printed in two paragraphs. Every `ar` is in its verse (`npm run check`).
- `[p. N]` markers 1284–1295. P. 1283 is the first page (no marker, as parts 02–06). 1284 and 1290 stand at the first commentary line after the tables; 1289 at the first commentary line after the tables of vv. 36–37; 1285 "group, *[p. 1285]* or whichever party" (സംഘമെന്നോ, / ഏതുകക്ഷിയെന്നോ); 1286 "too, *[p. 1286]* the ruler" (പരിഗണിച്ചു / കൊണ്ട്); 1287 "catch them, *[p. 1287]* the Prophet ﷺ sent men"; 1288 "for the *[p. 1288]* verb توسل" (توسل എന്ന / ക്രിയക്കു; correction 5); 1291 "others, *[p. 1291]* it will be of help"; 1292 at "It is, indeed, the opinion …" (no new paragraph is printed at the top of the page); 1293 "the ones among them *[p. 1293]* who were eminent"; 1294 "political opponents, *[p. 1294]* will also be devilish"; 1295 inside the footnote "with civilised laws in force, *[p. 1295]* are considered as states". Right.
- Honorifics: ﷺ printed 14 times (p. 1286 four, p. 1287 four, p. 1289 one, p. 1291 two, p. 1292 three); (r) 11 (p. 1285 five: Ibn Kathir, Ibn 'Abbas, Dahhak, Ibn Jarir, Imam Malik; p. 1288 Ibn Kathir; p. 1289 Anas; p. 1291 'A'ishah, Ahmad, Ibn 'Umar; p. 1292 Usamah). "to the Prophet for intercession" (നബിയുടെ, p. 1292) has no ﷺ in print, and none in English. The English has the same counts in the same places.
- No stray non-Malayalam, non-Arabic or non-Latin characters (such as Cyrillic) in any file of the part (scripted scan).

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «36» (إِنَّمَا جَزَـٰٓؤُاْ) = 5:33; «37» (إِلَّا ٱلَّذِينَ تَابُواْ) = 5:34; «38» (يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ ٱللَّهَ وَٱبۡتَغُوٓاْ) = 5:35; «39» (إِنَّ ٱلَّذِينَ كَفَرُواْ لَوۡ أَنَّ لَهُم) = 5:36; «40» (يُرِيدُونَ أَن يَخۡرُجُواْ) = 5:37; «41» (وَٱلسَّارِقُ وَٱلسَّارِقَةُ) = 5:38; «42» (فَمَن تَابَ) = 5:39; «43» (أَلَمۡ تَعۡلَمۡ) = 5:40; «44» = 5:41 is the next part. Offset 3 throughout; no split in this part.

- Commentary references: p. 1285 "5:98" = 5:95 (the book's panel «98» on PDF p. 154 is the verse on killing game in ihram, يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ لَا تَقۡتُلُواْ ٱلصَّيۡدَ = 5:95 in the data file) and "5:92" = 5:89 (panel «92» on PDF p. 145 is the verse on vain oaths, لَا يُؤَاخِذُكُمُ ٱللَّهُ بِٱللَّغۡوِ = 5:89); "2:196" is another surah. P. 1293 and p. 1294 "36-ാം വചനത്തിൽ" = 5:33. All four TNs use the reference form. Right.
- verses.json TNs (book 36–43) and the group-marker TNs use the forms of parts 01–06. Right.

## Corrections made (before → after)

### Meaning and structure

1. p. 1291 "അളവിലും തൂക്കത്തിലും കൃത്രിമം നടത്തി അന്യരുടെ അവകാശം വഞ്ചിച്ചെടുക്കുക": "such things as taking others' right by cheating, committing fraud in measure and weight, taking away …" → "such things as taking others' right by cheating through committing fraud in measure and weight, taking away …". The Malayalam is one item (കൃത്രിമം നടത്തി is the means of വഞ്ചിച്ചെടുക്കുക); the comma made it two.
2. p. 1292 Usamah's words "അല്ലാഹുവിന്റെ റസൂലേ, എനിക്കു പാപമോചനം തേടണം": "O Rasul of Allah, I must seek forgiveness of sins for me." → "O Rasul of Allah, forgiveness of sins must be sought for me." The Malayalam names no seeker; "I must seek … for me" made Usamah the one who seeks (in the hadith he asks the Prophet to seek forgiveness for him). The new wording keeps the author's impersonal form.
3. p. 1289 Anas's hadith: "നിന്റെ കിടപ്പു സ്ഥാനം നിനക്ക് എങ്ങിനെ അനുഭവപ്പെട്ടുവെന്നു അവനോടു ചോദിക്കപ്പെടും" and "(നിനക്കുണ്ടായാൽ) നിനക്ക് തെണ്ടം നൽകാമോ എന്നു അവനോടു ചോദിക്കപ്പെടും": "how his resting place felt to him" → "how your resting place felt to you"; "whether he would give gold … (if you had it)" → "whether you would give gold … (if you had it)". The author keeps the question's "you" inside the reported question; the draft changed it to "he/him" in two places but kept "(if you had it)", so the English mixed the persons in a way the Malayalam does not.

### Printed text

4. p. 1292 doubled sentence: "അതുകൊണ്ട് പ്രസ്തുത രണ്ടു ഹദീഥുകളുടെയും താൽപര്യം ഒന്നു തന്നെയാണെന്നും ചിലർ പ്രസ്താവിച്ചു കാണാം." is printed a second time as a sentence of its own (confirmed on the image). The draft translated both copies with a TN; it is now translated once, with the TN worded as Al-Ma'idah part 04's doubled line on p. 1258 ("… are printed twice, the second time as a sentence of its own (a doubled sentence); they are translated once.").
5. p. 1287–1288 "توسل എന്ന / ക്രിയക്കു ‘ഇടതേടി’": "and for توسل *[p. 1288]* verb ‘idathedi’" → "and for the *[p. 1288]* verb توسل ‘idathedi’" (word order; the marker stays at the page turn).

### TN added

6. `words.json` v. 33 table: the gloss "അവർക്ക് ഉണ്ട്താനും" is printed against لَهُمۡ and the plain "അവർക്ക്" against وَلَهُمۡ, while in the tables of vv. 36 and 37 അവർക്കുണ്ട്താനും glosses وَلَهُمۡ. Both are kept as printed, and a TN on the لَهُمۡ entry says the two glosses may have been exchanged in print (TRANSLATING.md rule 7). The reviewer may remove it if the author meant it.

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Rulings checked with special care

- **Hirabah (pp. 1284–1286).** The four penalties (killing, crucifying, cutting off hand and foot of opposite sides, banishment) and "only that it is some one punitive action out of these four … It has not been indicated which particular action … is for which particular kind of people"; the ruler's discretion "according to the nature of the crime and the opinion of the ruler"; Ibn 'Abbas's report (via Abu Talhah) giving the ruler free choice, with the او argument from 5:95, 2:196, 5:89; the majority's view of fixed occasions (killed and seized wealth → killed and crucified; no wealth → no cross; took wealth, no killing → hand and foot; only frightened → banished); the difference over crucifixion alive or after death; the author's conclusion (the ruler free to choose, taking the crime's nature into account). All conditions and negatives right.
- **Repentance (p. 1286, p. 1292).** Before capture: no need to take punitive action, and Allah may forgive (പൊറുത്തുകൊടുത്തേക്കും, "may"). For theft: the forgiveness promised is not that the hand need not be cut, but that the punishment of the Hereafter is removed; the stolen thing or its value must still be returned; once proved, the ruler cannot let the accused off, and intercession is wrong. Right.
- **Theft (pp. 1291–1292).** Secret taking from suitable storage; not for cheating in measure and weight (correction 1), lost articles, fraud, trickery or force (Da; Ti; Na; Ja); ta'zir for grave cases without a hadd; the minority view (any value) and its hadith; 'A'ishah's hadith ("not … except for a quarter of a dinar … or for what is more"), Ahmad's addition, Ibn 'Umar's shield of three dirhams; the two opinions and the preference for the quarter dinar; right hand at the joint of palm and forearm, with no difference of opinion. Right.

## Points the translator asked about

- **Mappings 36 = 33 (×2), 98 = 95, 92 = 89**: confirmed (see above).
- **തെണ്ടം "ransom" DOUBT ×3** (v. 36 panel, v. 36 table, p. 1289 hadith): kept, in the standing form used in 14 places across earlier parts.
- **താൽപര്യപൂർവ്വം DOUBT (p. 1288)**: kept. "With eagerness" or "with (a vested) interest, tendentiously"; the next sentence ("Some, along with that, exploiting this meaning …") fits either.
- **TN ഇടതേട്ടം / ഇടതേടി (p. 1288)**: kept. The sentence is about the two Malayalam words themselves, which the English must transliterate; without the note ‘idathettam’ and ‘idathedi’ say nothing to the reader. This is the An-Nisa' part 27 precedent (ഒരുവൻ / ഏകൻ) and Al-Ma'idah part 05's ‘putran, makan’.
- **Doubled sentence (p. 1292)**: aligned with part 04 (correction 4).
- **وسلية (p. 1287, three times)**: printed so (for وسيلة) and mirrored with no TN; the transliteration (wasilah) and the Quran quotation beside it show the word. Same practice as part 05 (الفراغنة) and part 06 (ഗ്രോത്രങ്ങൾ).
- **Verb forms (p. 1284)**: both sets are printed plain and unvowelled (400 dpi crop). The first set (يقتلوا يصلبوا تقطع, "the ordinary verb forms") is not the verse's form and stays plain; the second set is exactly the verse's words and is copied from the data file (**يُقَتَّلُوٓاْ**، **يُصَلَّبُوٓاْ**، **تُقَطَّعَ**), the practice since Ali 'Imran part 02. Kept.
- **Quran phrases p. 1294**: ذَٰلِكَ لَهُمۡ خِزۡيٞ فِي ٱلدُّنۡيَا and جَزَآءَۢ بِمَا كَسَبَا نَكَٰلٗا مِّنَ ٱللَّهِ, copied from the data file without the pause signs, as printed. P. 1287–1288 وَٱبۡتَغُوٓاْ إِلَيۡهِ ٱلۡوَسِيلَةَ ×2. Kept plain as printed: عكل وعرينة, ابن كثير . اهـ, او, ما يتوصل اى يتقرب به الى المقصود, توسل, سرقة, حد, تعزير, مخزوم, الله اعلم.
- **نَكَٰلٗا gloss "ഒരു (പാഠമായ) ശിക്ഷയായിട്ട്, കൂലിയായിട്ട്"**: the second gloss repeats جَزَآءَۢ's കൂലിയായിട്ട്; printed so, translated "as a wage", no TN (it may be the author's own pairing; the reviewer may decide).
- **Footnote pp. 1294–1295**: marker after സംഭവിക്കാറില്ലെന്നുള്ളത്; three paragraphs as printed; all figures (39 min, 17 min, 41 s, 17 s; 75,000, 43,000, 32,000, 22; 30 s, 3 s; one million guns; 24 min, 10 s, 7 min) and dates (December 1972, October 1979, July–August 1979, December 1979, 25 March 1981, 1-4-81) match. Nayif's quotation is not closed ("Praise be to Allah!.", mirrored). Right.
- **Unclosed quotations mirrored**: the 2:205 quotation closes ’ with no period before "(2:205)"; Abu Talhah's inner quotation closes with no period; Anas's hadith (outer ‘ not closed); the Hajj 22 quotation; Nayif's speech. Right.
- **പോറ്റുപുത്രൻ "foster-son"**: kept.

## Checked and left as they are

- v. 34 and v. 39 "വളരെ പൊറുക്കുന്നവൻ" "One who forgives much", കരുണാനിധി "the Ever-Merciful" (glossary); v. 38 "പ്രതാപശാലി" "the Majestic", "അഗാധജ്ഞൻ" "Profoundly Knowing", as earlier parts.
- p. 1286 "ഉറയ്നഃ" with what looks like a stray colon after the visarga; ignored, no TN.
- p. 1295 footnote "പരിഷ്കൃത നിയമങ്ങൾ നടപ്പിലുള്ള / രാഷ്ട്രങ്ങളായി കരുതപ്പെടുന്ന": "which, with civilised laws in force, *[p. 1295]* are considered as states": faithful; left.
- `part.json` verses "33-40", pages "1283-1295", PDF pages "64-76": correct.

## Open doubts for the reviewer

1. **തെണ്ടം** "ransom" (v. 36 panel and table, p. 1289): standing doubt from earlier parts.
2. **താൽപര്യപൂർവ്വം** (p. 1288): "with eagerness" or "with (a vested) interest".
3. **TN v. 33 table**: the glosses of لَهُمۡ and وَلَهُمۡ may be exchanged in print (correction 6).
4. **Verse numbering**: as parts 01–06 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| പോരാടുക | yuharibuna | fight against |
| ക്രൂശിക്കുക / കുരിശ് | yusallabu | crucify / cross |
| നാടുകടത്തുക | yunfaw | banish |
| ശിക്ഷാനടപടി | — | punitive action |
| ശിക്ഷാനിയമം | hadd | law of punishment |
| നിശ്ചിത ശിക്ഷാ നിയമം | hadd (حد) | fixed law of punishment |
| അച്ചടക്ക നടപടി | ta'zir (تعزير) | disciplinary action |
| സമീപനമാർഗം | al-wasilah | the way of approach |
| ഇടതേട്ടം / ഇട തേടുക | tawassul | ‘idathettam’ / seeking an intermediary |
| ഭരണാധികാരി / ഭരണകർത്താവ് | — | ruler |
| അട്ടിമറി | — | subversion / subversive |
| ഭീകരപ്രവർത്തനം | — | terrorist activity |
| പോറ്റുപുത്രൻ | — | foster-son |
