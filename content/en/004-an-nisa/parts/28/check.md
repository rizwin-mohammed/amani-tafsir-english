# Check: An-Nisa' part 28 (verses 172–176, end of the surah)

Checked on 2026-12-02 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/04. Al-Nisa'.pdf`, PDF pages 267–273 (book pp. 1190–1196, the end of the PDF). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. Crops: p. 1191, عَبْد and عَبيد (600 dpi for عَبيد); p. 1194, the vowels of كَلاَلَةِ; p. 1196, the closing prayer and the colophon (300 dpi).
- **Boundaries.** Part 27 ends on p. 1190 with the prayer "… ഹൃദയങ്ങളെ നീ തെറ്റിക്കാതിരിക്കേണമേ, റബ്ബേ !". This part starts directly below it with "വിഭാഗം - 24" (no section introduction is printed; the v. 172 panel follows at once), as in parts 19–21, 23 and 26. It ends on p. 1196 with the bracketed prayer and the four-line colophon; the rest of the page is blank and the PDF ends there. Three verse groups: 172 (pp. 1190–1191); 173–175 (panels pp. 1191–1192, table and the one-sentence commentary p. 1192); 176 (panel pp. 1192–1193, table pp. 1193–1194, commentary pp. 1194–1196).
- Files: `part.json`, `verses.json` (verses 172–176), `words.json` (78 entries), `commentary.md`.
- `[p. N]` markers, checked against the printed turns: 1191 "too is *[p. 1191]* just like that" (സ്ഥിതിയും / അങ്ങനെത്തന്നെ); 1192 at "The meaning of these verses …" (the only commentary on that page); none for p. 1193, which holds only the v. 176 panel and table; 1194 at the start of the v. 176 commentary; 1195 "Abu Bakr (r) *[p. 1195]* ’" (അബൂബക്ർ (റ) / നോട്); 1196 "they must divide *[p. 1196]* and take" (ഭാഗി / ച്ചെടുക്കണം). p. 1190 is marked in part 27. Right.
- Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added.
- **Inheritance rulings** checked one by one against the print: v. 176 (half to the one sister; the brother inherits the whole when the dead sister has no child; two thirds to two sisters; the male as much as the share of two females); kalalah defined as having neither fathers nor offspring, with the other opinion "if there are no children - even if there are fathers -"; (1) with the father alive the sister gets "not only … not half … not anything at all", "no dispute"; (2) the brother gets nothing if there is a father, and only the residue after fixed sharers "such as a husband, or a brother with the same mother"; the hadith on fixed shares and the residue to the nearest male; several brothers divide equally; (3) two thirds also for more than two sisters; (4) the male twice the female; point 1) full or paternal siblings only, uterine siblings one sixth for one and one third for more (v. 12); point 2) the sister's half as a fixed share or as asabah, the daughter-plus-sister example (half to the daughter as fixed share, the remaining half to the sister as asabah, established by hadiths). All negatives, numbers and conditions as printed.
- References as printed: (A ; Bu ; Mu.), (A; Mu; Da; Ti.)’, (Bu; Mu.), "the 12th verse" (three times).
- `verses.json` and every `words.json` gloss match the images, with printed forms kept: v. 173 "ചെയ്തിരിക്കുന്നുവോ. അവർക്ക്" (stop as printed), "വർദ്ധിപ്പിച്ചു കൊടുക്കുകയും" (line break on the panel); v. 174 "ഒരു പ്രകാശം" in the panel; v. 176 quotation marks ‘അല്ലാഹു … ’കലാലത്തി’ന്റെ … പ്രസ്താവിക്കുന്നു.’. Pairings checked by meaning, all in Quran order; every `ar` is in its verse.
- **Arabic.** The Quran quotations in the commentary are now byte-exact substrings of `data/quran-uthmani.json` (4:176 ×4, 6:149; see correction 1). كَلَٰلَةِ (p. 1194) is taken from 4:176 as part 27 took مَسِيحُ from 4:171; the print has كَلاَلَةِ with the same final kasra. Hand-typed Arabic as printed: عَبْد (twice), عَبيد (correction 2), عِبَاد, عصبة, the prayer اللهم لك الحمد ولك المنة والفضل in square brackets as printed (Ali 'Imran has round ones), and the colophon word for word against the crop ("١٣٩٦هـ" joined, "١٣٩٨ هـ" spaced, "تبييضه", "رجب الحرام", "م ـ م نى"). The dates are stored year/month/day and display with the year at the left, as printed (as Ali 'Imran part 21).
- **Mirrored as printed, without TN:** the Ibn Kathir quotation closing with "’" after a space (p. 1195); the hadith on fixed shares opened with ‘ and not closed (p. 1195; see correction 4); no stop after "അങ്ങനെത്തന്നെ" before ’അസ്വബഃ’ (p. 1196); അടിയാൻമാരായികൊണ്ട് (p. 1191); ’asabah’ with the same tick at both ends (p. 1196), ‘asabah’ (p. 1195).
- Paragraphing: "The main points … summarised thus:" is set as its own line before (1); the print runs (1) on in the next line of the same block. Layout only; accepted.
- Honorifics: ﷺ ×4 (p. 1194 റസൂൽﷺ, റസൂൽ തിരുമേനിﷺ; p. 1195 നബിﷺ; none elsewhere); (r) ×13; (a) ×1 (p. 1190). The English has the same counts in the same places.
- Glossary and earlier renderings: Rabb, Ilah, (r), (a), ﷺ; "the noble Rasul" for റസൂൽ തിരുമേനി and "the noble one" for തിരുമേനി alone, as An-Nisa' parts 05–13 (correction 3); "servant" for അടിയാൻ, "favour" for അനുഗ്രഹം, riwayah, Tabi'is, fuqaha', Siddiq, kalalah, asabah, as earlier parts.

## Corrections made (before → after)

### Quran Arabic not byte-exact (p. 1196)

1. **يُبَيِّنُ ٱللَّهُ لَكُمۡ أَن تَضِلُّواْ**, **وَٱللَّهُ بِكُلِّ شَيۡءٍ عَلِيمُۢ** (4:176) and **قُلۡ فَلِلَّهِ ٱلۡحُجَّةُ ٱلۡبَٰلِغَةُ** (6:149) had the shadda and the short vowel in the other order (normalised), so they were not byte-exact substrings of the data file. Replaced by the exact substrings; the display is the same.

### Hand-typed Arabic as printed (p. 1191)

2. "عَبِيد" → "عَبيد". The 600 dpi crop shows only the fatha on ع; there is no kasra under ب.

### Rendering of തിരുമേനി (p. 1194)

3. "The Prophet performed wudu'." → "The noble one performed wudu'."; "and that the Prophet answered" → "and that the noble one answered". Both are തിരുമേനി alone; An-Nisa' parts 05–13 render it "the noble one" ("the Prophet" is kept for നബി).

### TN removed (p. 1195)

4. The TN on the hadith ending "… ആണിനുള്ളതാണെന്ന്." with no closing quotation mark was removed. The എന്ന് ("that") is the usual Malayalam close of reported words and is rightly not translated; a missing closing mark is mirrored without TN in parts 26 and 27.

### TN corrected (p. 1196 colophon)

5. The calendar figures were wrong by a day: the tabular (civil) Islamic calendar gives Sunday 24 October 1976 for 30 Shawwal 1396 (not 25 October) and 28 June 1978 for 22 Rajab 1398 (not 29 June). The TN now says so, adds that 23 October 1986 was a Thursday in 1407 AH, and says that 29 June 1978 (a Thursday) lies within the usual moon-sighting difference. The conclusion (1986 a slip for 1976) stands.

### TN added (v. 174 word table)

6. نُورٗا "ഒരു പകാശം": "a light" → "a light *[TN: the table prints പകാശം, evidently for പ്രകാശം …]*", as An-Nisa' tables give TNs for printed slips (e.g. മുന്നിലൊന്ന്).

No dropped sentences, reversed negatives, changed numbers or shares, or added honorifics were found.

## Points the translator asked about

1. **Inheritance rulings.** All confirmed (see above).
2. **TN p. 1195 (hadith ending with എന്ന്).** Not needed; removed (correction 4).
3. **TN p. 1196 (Al-An'am 149).** The print gives (قل فلله الحجة البالغة) with no reference and no Malayalam. Kept: it points out what the print leaves out, and the Arabic is a verse whose meaning is not in doubt. The reviewer may prefer to drop the English meaning.
4. **TN colophon date ١٩٨٦.** Confirmed on the crop; the slip for 1976 is certain (30 Shawwal 1396 is October 1976; 23 October 1986 was in Safar 1407). Figures corrected (correction 5).
5. **DOUBTs on the prayer and the colophon.** Worded as Ali 'Imran part 21; meanings checked word by word. Kept.
6. **v. 174 "ഒരു പകാശം".** Kept, with a TN (correction 6). **v. 175 فِي رَحۡمَةٖ "അനുഗ്രഹത്തിൽ".** Confirmed on the image (the panel has കാരുണ്യത്തിലും); a gloss choice, not a slip; kept as printed. **v. 173 stop and the join**, **അടിയാൻമാരായികൊണ്ട്**: confirmed.
7. **كَلَٰلَةِ p. 1194.** Crop shows كَلاَلَةِ with final kasra; the Quran form from 4:176 is right.
8. **عَبْد, عَبيد, عِبَاد, عصبة.** Confirmed, except عَبيد (correction 2).
9. **Page markers.** Confirmed; p. 1193 needs none.
10. **തിരുമേനി.** Aligned to "the noble one" (correction 3); റസൂൽ തിരുമേനി ﷺ "the noble Rasul ﷺ" is right.

## Open doubts for the reviewer

- DOUBT p. 1196: the closing prayer [اللهم لك الحمد ولك المنة والفضل] has no Malayalam; the English offered is not the author's.
- DOUBT p. 1196: the colophon has no Malayalam; the English offered is not the author's; "م ـ م نى" probably the author's initials.
- TN p. 1196: ١٩٨٦ is evidently a slip for 1976.
- TN p. 1196: Al-An'am 149 quoted without reference or Malayalam.
- TN v. 174 table: പകാശം for പ്രകാശം.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| വൈമനസ്യം (കാണിക്കുക) | استنكاف | (show) reluctance (new) |
| ഉഷ്ണകാലം / ശൈത്യകാലം | — | the hot season / the winter season (new) |
| സാക്ഷാൽകൃതമാക്കുക | — | make a reality (new) |
| കുബുദ്ധികൾ | — | the evil-minded (new) |
| ഉമ്മയൊത്ത / മാതാവ് മാത്രം ഒത്ത സഹോദരൻ | — | brother with the same mother (only) (new) |
| നിർണയിക്കപ്പെട്ട ഓഹരി / നിശ്ചിത ഓഹരി | فرض | determined share / fixed share (new) |
