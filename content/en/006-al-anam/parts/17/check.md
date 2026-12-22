# Check: Al-An'am part 17 (verses 164–165; end of the surah)

Checked on 2026-12-22 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 167–171 (book pp. 1575–1579, the PDF's last page). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. Crops: p. 1577 ചെയ്‌വാൻ in panel «165» and in the table (300 dpi); p. 1579 the dua and both colophon lines (400 dpi), and a 600 dpi comparison of the dua's and the colophon's type weight.
- **Verse numbering.** Panels «164» and «165» match `data/quran-uthmani.json` 6:164–165. No numbering TNs.
- **Boundaries.** Part 16 ends on p. 1575 with "… അവർ വ്യത്യസ്ത മാർഗമുള്ളവരായിരിക്കും എന്നർത്ഥം."; panel «164» follows directly. This part ends on p. 1579 with the dua "… ഉൾപെടുത്തി അനുഗ്രഹിക്കട്ടെ. ആമീൻ.", the Arabic line اللهم لك الحمد ولك الفضل والمنة and the two-line Arabic colophon; the rest of the page is blank. End of the surah; nothing missing.
- Groups: *[Verse 164]* (panel pp. 1575–1576, table and commentary p. 1576, commentary to p. 1577) | *[Verse 165]* (panel, table and commentary p. 1577, commentary to p. 1579). Right.
- Files: `part.json`, `verses.json` (2 verses), `words.json` (36 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **Malayalam.** Every `ml` matches the images: panel «164» (തേടി) തിരയുകയോ?!, the opening ‘ never closed; panel «165» അവനത്രെ (the text layer's അവനത്ര is the converter's error), ശിക്ഷാ നടപടി spaced, no end stop after തന്നെയാണുതാനും; tables: വ്യത്യാസപെട്ടു single പ, (ഭിന്നാഭിപ്രായത്തിലായി)കൊണ്ട് with no stop, ശിക്ഷാനടപടി joined, "മാറി മാറി വരുന്നവർ" spaced, കരുണാനിധി(യും).
- **ZWNJ.** ചെയ്‌വാൻ (panel «165» and table): the chandrakkala on യ stands separate on the 300 dpi crops. Kept.
- **Word tables.** Every pairing read in logical (right-to-left) order against the images, including the line-final items whose gloss starts the next line (كُلُّ نَفۡسٍ, وَازِرَةٞ, ثُمَّ, مَّرۡجِعُكُمۡ, بِمَا كُنتُمۡ, تَخۡتَلِفُونَ; ٱلۡأَرۡضِ, دَرَجَٰتٖ, فِي مَآ ءَاتَىٰكُمۡ, سَرِيعُ, ٱلۡعِقَابِ). All right. Every `ar` is a byte-exact substring of its verse, in order (script).
- **Quran Arabic** (script): **كُلُّ ٱمۡرِيِٕۭ بِمَا كَسَبَ رَهِينٞ** (52:21), **وَإِن تَدۡعُ … ذَا قُرۡبَىٰٓ** (35:18, printed partly joined, wording the same), **ثُمَّ جَعَلۡنَٰكُمۡ خَلَـٰٓئِفَ فِي ٱلۡأَرۡضِ مِنۢ بَعۡدِهِمۡ** (10:14), **وَجَعَلۡنَٰهُمۡ خَلَـٰٓئِفَ … بِـَٔايَٰتِنَا** (10:73, pause mark dropped), **وَٱذۡكُرُوٓاْ إِذۡ جَعَلَكُمۡ خُلَفَآءَ مِنۢ بَعۡدِ قَوۡمِ نُوحٖ** (7:69): all byte-exact data-form substrings. The mark after نوح on p. 1578 is the split final ح, not a pause mark. Lexical **خليفة**, **خلائف** (×2), **خلفاء** unvowelled as printed.
- **Page markers.** None for 1575 (part 16 carries it); 1576 at the commentary's first line below the table; 1577 at "The recompense and the sin …" (the page's first line); 1578 "make use *[p. 1578]* of it" (ഉപയോഗപ്പെടു/ത്തുന്നു); 1579 "would *[p. 1579]* despair" (നിരാശപ്പെടുമായിരുന്നില്ല opens the page). Right.
- **p. 1578 "The gist is":** the Malayalam ends the sentence with "എന്ന് സാരം"; English places "The gist is that" first, as part 16 did. The sentence itself lies on pp. 1577–1578, so the marker stays inside it. Kept (colon changed, correction 3).
- **Honorifics** on the images: ﷺ 3 (p. 1576 ×2, p. 1578 ×1), (a) 2 (p. 1578 Nuh, Hud), (r) 0. The English has the same.
- **References**: (Mu), 52:21, 35:18, Al-Baqarah 30, Yunus:14, Yunus 73, A'raf 69, Hijr 49, 50, (A; Ti): as printed and matching the content.
- **Closing (p. 1579).** The dua line and the colophon are both in bold type (600 dpi comparison: same stroke weight), so both stay bold, as in Ali 'Imran and An-Nisa' (Al-Ma'idah's colophon was printed in regular weight). Colophon read word by word: "(كان الفراغ من تسويد تفسير هذه السورة العظيمة ضحى يوم الجمعة١٧ محرم الحرام سنة١٣٩٧هجرية الموافق٧٧/٧/٧" / "وكان الفراغ من تبييضه ليلة الاحد التاسع والعشرين من شوال سنة١٣٩٧ هـ,الموافق ٧٨/٩/٣١ م)"; digits in the order they stand on the page (year at the left), as the earlier surahs; no initials. The files have the same. Calendar facts in the DOUBT and TN re-computed: 7 Jan 1977 Friday, 7 Jul 1977 Thursday, 1 Oct 1978 Sunday; tabular 17 Muharram 1397 = 8 Jan 1977, 29 Shawwal 1397 = 13 Oct 1977, 29 Shawwal 1398 = 2 Oct 1978.
- **meta.json** unchanged: it already gives pages 1409–1579 and status "draft"; Al-Ma'idah's last part did not change its `meta.json` either.
- `part.json`: verses "164-165", pages "1575-1579", PDF pages "167-171": correct. `status` set to "checked", `checked_on` 2026-12-22.

## Corrections made (before → after)

1. Panel «165»: "It is He indeed who made you …" → "He indeed is the One who made you …", as every earlier അവനത്രെ panel in Al-An'am (6:2, 6:18, 6:60, 6:61, 6:97–99, 6:141).
2. v. 165 table: وَهُوَ (അവനത്രെ) "it is He indeed" → "He indeed"; ٱلَّذِي جَعَلَكُمۡ (നിങ്ങളെ ആക്കിയവൻ) "who made you" → "is the One who made you", as the v. 97–99 tables.
3. p. 1577: "The gist is: it is a test of …" → "The gist is that it is a test of …" (no colon is printed; as part 16's "the gist is that").
4. p. 1578: "… some interpretations which make out that … some will have elevation above some, can be seen given by some, here and in some other places like this too." → "… the meaning ‘representatives’, some can be seen giving, here and in some other places like this too, some interpretations which make out that … some will have elevation above some." The Malayalam is active (ചിലർ നൽകിക്കാണാം, "some can be seen giving").
5. p. 1579 dua: DOUBT removed. In "…പാത്രമാക്കുകയും, … രക്ഷ ലഭിക്കുകയും ചെയ്യുന്ന സൽഭാഗ്യരായ ജനങ്ങളിൽ" both -ഉം clauses hang on the relative participle ചെയ്യുന്ന, so both describe the people; the English already says this, and the DOUBT itself noted the meaning was the same either way.
6. p. 1579 colophon DOUBT: shortened. Removed "in two printed lines" (the file has one line) and the extra calendar detail; kept the transcription notes, the fact that 31 September does not exist, and the possible 1398 reading with its grounds. TN on ٧٧/٧/٧ shortened the same way (the tabular-calendar aside dropped).

## Points the brief asked about

1. **DOUBTs/TN.** Dua: removed (correction 5). Arabic formula: Ali 'Imran, An-Nisa' and Al-Ma'idah all keep a DOUBT with the likely meaning on this same dua at the surah's end, so the DOUBT stays (the settled "no DOUBT" rule is for الله اعلم / والله الموفق-type formulas inside the commentary); its note on the order والفضل والمنة is confirmed on the 400 dpi crop. Colophon DOUBT and TN: kept, shortened (correction 6).
2. Panel «164» "(seeking)": as panel «114» (6:114, "that I search (seeking) for as judge"). Kept. Panel «165» അവനത്രെ: confirmed; rendering aligned (correction 1). Mirrored: the unclosed ‘ in «164», no end stop in «165».
3. ZWNJ ചെയ്‌വാൻ: confirmed.
4. Table spellings and pairings: confirmed (above).
5. "the Ever-Merciful (too)" for കരുണാനിധി(യും): as "Dawud (too)" for ദാവൂദിനെ(യും) and "the Majestic (too)" in earlier tables. Kept. "any sinner, any that carries sin" (ഒരു കുറ്റക്കാരിയും, കുറ്റം പേറുന്നതും): ഒരു …-ഉം under the negative verb is "any"; കുറ്റക്കാരി is feminine only to agree with وَازِرَةٌ / soul, which English cannot show without an unprinted word. Kept.
6. Quran quotations and خليفة/خلائف/خلفاء: confirmed.
7. Mirrored quirks: p. 1576 no stop after "35:18)"; p. 1578 the 10:14 and 10:73 brackets closed only by the reference, the ‘khala'if quote unclosed, "Nuh-A'raf 69" joined by a dash. Slips by sense, no TN: ഒരോരുത്തരുടെയും (ഓരോ), വ്യാഖ്യനം (വ്യാഖ്യാനം). Confirmed.
8. Sentence order and markers: confirmed (above).
9. Supplied subjects: "He says about those who were saved" (p. 1578, പറയുന്നു, Allah from the previous sentence); "whom He makes recipients" (the dua, അല്ലാഹു printed). Passives kept where no subject is printed: "can be understood if … is properly taken to heart", "quoted below", "can be seen", "will be carried" (35:18 gloss, printed passive). Renderings kept: "legal principle" നിയമ തത്വം, "the noble Prophet ﷺ" നബി തിരുമേനി (as earlier Al-An'am parts), "will be obtained by him" ലഭിക്കും, "kept stored up" സൂക്ഷിച്ചു വെച്ചിരിക്കുക.
10. Honorifics ﷺ 3, (a) 2, (r) 0: confirmed.
11. meta.json: left unchanged (above).

## Open points for the reviewer

1. **DOUBT p. 1579**: the dua اللهم لك الحمد ولك الفضل والمنة has no Malayalam; the English offered is not the author's. The order الفضل … المنة differs from the earlier surahs' ولك المنة والفضل.
2. **DOUBT p. 1579**: the colophon has no Malayalam; the English offered is not the author's. The second date "31/9/78" does not exist; the Hijri year may be a slip for 1398.
3. **TN p. 1579**: the first date ٧٧/٧/٧; the month is probably a slip for ١ (January 1977).
4. **Dua (correction 5)**: if the reviewer reads the dua as "May Allah make us all recipients of His mercy, and bless us by including us among the fortunate people who obtain deliverance from His punishment", the meaning is the same.
5. p. 1577 "the person who comes in someone's place behind him" (ഒരാളുടെ പിന്നിൽ അയാളുടെ സ്ഥാനത്ത് വരുന്ന ആൾ) keeps the print's word order; "the person who comes after someone, in his place" would read more easily.

2 DOUBT markers. 1 TN.

## New terms

None.
