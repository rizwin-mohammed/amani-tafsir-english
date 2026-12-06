# Check: Al-Ma'idah part 05 (verses 17–24; the book's verses 19–27)

Checked on 2026-12-06 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 42–53 (book pp. 1261–1272), and the top of PDF p. 54 for the end boundary. Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. Crops at 600–1200 dpi: Ibn Kathir's Arabic (p. 1272) and نَذِيرَ (p. 1265).
- **Boundaries.** Part 04 ends on p. 1261 with "… ഇസ്ലാമിക മാർഗത്തെ പിൻപറ്റുന്നതു കൊണ്ടുമാകുന്നു."; this part starts directly below with the book's panel «19» (site 5:17). It ends on p. 1272 with the (****) footnote (Ibn Kathir); PDF p. 54 opens with the book's panel «28» (അദ്ദേഹം (മൂസാ) പറഞ്ഞു: എന്റെ റബ്ബേ … = site 5:25). Nothing printed between is missing.
- **Section heading.** "വിഭാഗം - 4" is printed on p. 1265 after the end of the commentary on the book's verse 21 and directly above the book's panel «22», with no introduction. The file has "### Section – 4" before *[Verses 20–21]*, as Al-Ma'idah part 03 and An-Nisa' parts 20–21. Right.
- Groups: *[Verse 17]* (book 19: panel and table pp. 1261–1262, commentary p. 1262) | *[Verse 18]* (book 20: panel and table pp. 1262–1263, commentary pp. 1263–1264) | *[Verse 19]* (book 21: panel and table pp. 1264–1265, commentary p. 1265) | *[Verses 20–21]* (book 22–23: panels pp. 1265–1266, tables and commentary pp. 1266–1268) | *[Verse 22]* (book 24: panel pp. 1268–1269, table and commentary p. 1269) | *[Verses 23–24]* (book 25–27: panels pp. 1269–1270, tables and commentary pp. 1270–1272). Right.
- Files: `part.json`, `verses.json` (verses 17–24), `words.json` (131 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added after the corrections below. Five footnotes: (*) p. 1264 (‘putran, makan’, p. 246), (*) p. 1271 (Caleb, Ve. Pu. Nighantu), (*)(**) and (***) p. 1272 (map No. 1; Anakites), (****) p. 1272 (Ibn Kathir); all complete and each placed after the paragraph that holds its marker.
- `verses.json` and every `words.json` gloss match the images in the printed order, including "‘മസീഹ്’എന്ന്" (v. 17, no space), "നീ പറയുക:എന്നാൽ" (v. 18), "(കാര്യം)വിവരിച്ചു" (v. 19), "അവൻനൽകിയിട്ടില്ലാത്തത്" (v. 20), "(ആ)വാതിൽ", "(മാത്രം)നിങ്ങൾ" (v. 23), "പ്രവേശിക്കുയില്ല" (v. 24 slip), and the glosses split by line or page ends and joined: "മർയമിന്റെ മകൻ", "മസീഹിനെ", "അല്ലാഹുവിനാണ്", "ഉടമപ്പെടുത്തും", "കഴിവുള്ളവനാണ്", "(മക്കളാണ്)", "(ക്രിസ്ത്യാനി)കളും", "സന്തോഷവാർത്ത" (pp. 1264/1265). Every `ar` is in its verse (`npm run check`: 486 of 486 word entries in the surah match; no close-but-not-exact quotation).
- `[p. N]` markers 1262–1272. 1262, 1263, 1265, 1266, 1269 and 1270 stand at the first commentary line after the tables; 1264 "why *[p. 1264]* is it" (എന്തി / നാണ്); 1267 "as a whole *[p. 1267]*" (മൊത്ത / ത്തിലും); 1268 "and *[p. 1268]* the status and positions" (page starts സ്ഥാനമാനങ്ങളെയും); 1271 "some Quran *[p. 1271]* commentators" (ക്വുർ / ആൻ); 1272 "*[p. 1272]* (A; Na; Ibn Hibban)". Right.
- Honorifics: ﷺ printed 3 times (p. 1265 one, p. 1271 two); (a) 32 (p. 1262 three, p. 1263 two, p. 1264 two, p. 1265 two, p. 1266 one, p. 1267 seven, p. 1268 eight, p. 1270 two, p. 1271 five); (r) 1 (Ibn Kathir, p. 1272). Joshua (Yusha') in the footnote and in the Bible quotation has no (a) in print, and none in English. The English has the same counts in the same places.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «19» (لَّقَدۡ كَفَرَ ٱلَّذِينَ قَالُوٓاْ إِنَّ ٱللَّهَ هُوَ ٱلۡمَسِيحُ) = 5:17; «20» (وَقَالَتِ ٱلۡيَهُودُ) = 5:18; «21» (يَـٰٓأَهۡلَ ٱلۡكِتَٰبِ قَدۡ جَآءَكُمۡ رَسُولُنَا … عَلَىٰ فَتۡرَةٖ) = 5:19; «22» (وَإِذۡ قَالَ مُوسَىٰ) = 5:20; «23» (يَٰقَوۡمِ ٱدۡخُلُواْ) = 5:21; «24» (قَالُواْ يَٰمُوسَىٰٓ إِنَّ فِيهَا) = 5:22; «25» (قَالَ رَجُلَانِ … غَٰلِبُونَ) and «26» (وَعَلَى ٱللَّهِ فَتَوَكَّلُوٓاْ … مُّؤۡمِنِينَ) together = 5:23 (the panel on p. 1269 has verse-end signs ٢٥ after غَٰلِبُونَ and ٢٦ after مُّؤۡمِنِينَ); «27» (قَالُواْ يَٰمُوسَىٰٓ إِنَّا لَن نَّدۡخُلَهَآ) = 5:24; «28» = 5:25 is the next part. From the book's 27 the offset is 3.

- The third split is handled as parts 01 and 04: "(26)" in the v. 23 `ml` and `en`, and a split TN in the v. 23 `en` worded as part 04's. The word table prints «25» and «26»; its entries are all verse 23. Right.
- Commentary references: p. 1262 "76-ാം വചനത്തിൽ" (the other Christian claim, the trinity) = 5:73 (لَّقَدۡ كَفَرَ ٱلَّذِينَ قَالُوٓاْ إِنَّ ٱللَّهَ ثَالِثُ ثَلَٰثَةٖ); p. 1270 "13-ാം വചനത്തിന്റെ വിവരണത്തിൽ" (the group sent to spy) = 5:12 (the twelve leaders, as part 04). Both TNs use the reference form. Right.
- Word table p. 1264 prints «22» before يَـٰٓأَهۡلَ ٱلۡكِتَٰبِ, where the panel has «21» (confirmed on the image). The TN on the first word is kept.

## Corrections made (before → after)

### Words dropped or added in the commentary

1. p. 1264 "അലങ്കാരാർത്ഥത്തിലല്ലാതെ-സാക്ഷാൽ അർത്ഥത്തിൽ-അല്ലെന്ന്": "it is certain that it is not other than in a figurative sense - (not) in the literal sense -." → "it is certain that it is - other than in a figurative sense - not in the literal sense." The Malayalam has one negative; the old wording added a second "(not)" in the author's round brackets.
2. p. 1266 "ആദ്യം … അനുഗ്രഹങ്ങളെ മൊത്തത്തിലും, ചിലതിനെപ്പറ്റി പ്രത്യേകവും അനുസ്മരിപ്പിച്ചുകൊണ്ടാണ് അദ്ദേഹം അവരെ ഉപദേശിക്കുന്നത്": "First, the favours that Allah had done for them as a whole *[p. 1267]*, and about some of them specially, that he advises them." → "First, it is reminding them of the favours that Allah had done for them as a whole *[p. 1267]*, and of some of them specially, that he advises them." (അനുസ്മരിപ്പിച്ചുകൊണ്ട് was missing.)
3. p. 1267–1268 "… അനുഗ്രഹളെയും സ്ഥാനമാനങ്ങളെയും ഉദ്ദേശിച്ച് കൊണ്ടാണ് … എന്ന് പറഞ്ഞത്": "Anyhow, the favours … and *[p. 1268]* the status and positions, that it was said …" → "Anyhow, it is meaning the favours … and *[p. 1268]* the status and positions, that it was said …" (ഉദ്ദേശിച്ച് was missing.)
4. p. 1271 "(അവർ രണ്ടാളുടെ മേലും അല്ലാഹു അനുഗ്രഹം ചെയ്തിരിക്കുന്നു)": "(Allah has done favour upon the two of them too)" → "(Allah has done favour upon both of them)". The -ഉം on രണ്ടാളുടെ മേലും is "both", not "too" (no one else is in view).

### Renderings aligned with earlier parts

5. v. 19 panel "(അതെ)": "(it is) because you would say" → "(yes) because you would say", as every earlier panel (Ali 'Imran, An-Nisa', Al-Ma'idah part 03 v. 7).
6. v. 23 panel "(ആ)വാതിൽ": "through (the) gate" → "through (that) gate", as (ആ) "(that)" in the v. 21 panel and table.
7. p. 1268 "സീനാ മരുഭൂമിയിൽ": "the desert of Sina" → "the desert of Sinai", as Al-Baqarah (Mount Sinai, 15 places).

### Arabic as printed

8. p. 1272 Ibn Kathir: "وهذا شيء يستحيي من ذكره" → "وهذا شىء يستحيى من ذكره". At 1200 dpi both final yas are printed without dots (شىء, يستحيى); earlier parts keep the undotted final ى as printed (ادمى, اى, رضى in An-Nisa').

### Punctuation

9. p. 1272 end of the Bible quotation "… അവരെ കല്ലെറിയേണം എന്നായിരുന്നു’.": "they must be stoned'." → "they must be stoned’." (straight apostrophe for the closing quotation mark).

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Points the translator asked about

- **Third split and mappings, 76 = 73, 13 = 12**: confirmed (see above).
- **TN on the p. 1264 table «22»**: confirmed on the image; kept.
- **TN ‘putran, makan’ (p. 1264 footnote)**: kept. The footnote is about the two Malayalam words themselves, which the English must transliterate; this is the case An-Nisa' part 27's check kept for ഒരുവൻ / ഏകൻ, and Al-Baqarah has the same kind of TN for വൃക്ഷം / മരം. It points out no slip, and none is claimed.
- **v. 17 panel singular പറയുന്നവൻ "He who says"**: faithful to the Malayalam (a generic singular; the table has the plural പറഞ്ഞവർ "those who said"). Not a slip, so no TN. Kept.
- **Slips mirrored, no TN** (confirmed on the images): الفراغنة (p. 1268, for الفراعنة), പ്രവേശിക്കുയില്ല (v. 24 panel), the unbalanced quotation marks of the v. 17, 21, 22 and 24 panels, and the bracket of the 2:74 translation opened and not closed (p. 1271). None changes the meaning.
- **ملوكا (p. 1267)**: printed plain, and exactly the verse's word; copied from the data file as **مُّلُوكٗا**, the practice since Ali 'Imran part 02 (Al-Ma'idah part 02: حرم → حُرُمٌ, شعائر الله → شَعَـٰٓئِرَ ٱللَّهِ). Kept.
- **Hand-typed Arabic**: بَشِير and نَذِيرَ (p. 1265, نَذِيرَ confirmed at 600 dpi: fatha on ن, kasra on ذ, fatha on ر) are not the verse's forms (بَشِيرٖ, نَذِيرٖ) and stay as printed. Kept plain as printed: القبط, الفراغنة, العمالقة, يوشع بن نون، كالب بن يفنا, الله اعلم, and Ibn Kathir's sentence (correction 8). Quran phrases copied from the data file and matching the print: فَلِمَ يُعَذِّبُكُم بِذُنُوبِكُم, فَتۡرَةٖ, يَٰقَوۡمِ ٱدۡخُلُواْ ٱلۡأَرۡضَ ٱلۡمُقَدَّسَةَ, وَلَا تَرۡتَدُّواْ عَلَىٰٓ أَدۡبَارِكُمۡ, قَالَ رَجُلَانِ مِنَ ٱلَّذِينَ يَخَافُونَ, أَنۡعَمَ ٱللَّهُ عَلَيۡهِمَا, ثُمَّ قَسَتۡ قُلُوبُكُم مِّنۢ بَعۡدِ ذَٰلِكَ فَهِيَ كَٱلۡحِجَارَةِ (2:74, with ..الخ kept).
- **Page markers 1262–1272; five footnotes; ﷺ 3, (r) 1**: confirmed.
- **Bible names (Numbers 13–14, the Caleb footnote, Matthew 5:8–9)**: the author quotes the Malayalam Bible, which itself uses the Bible's forms (യഹോവ, മോശെ, അഹറോൻ, കാലേബ്, യോശുവ, ഹോശെ, ഹസേരോത്ത്, പാരാൻ, മിസ്രയീം, അനാക്യർ). The English uses the Bible's English forms (Jehovah, Moses, Aaron, Caleb, Joshua, Hoshea, Hazeroth, Paran, Anakites), as Ali 'Imran parts 10 and 20 and Al-Baqarah parts 09, 41, 42 and 44, and Mizraim as Ali 'Imran. In the author's own words the Quranic forms stay (Musa, Yusha', Kalab, Yafunna), and "Caleb (Kalab)", "Joshua (Yusha')" keep his brackets. Right; no change.
- **Word-table `ar` ending in pause signs** (ۚ ۖ ۗ): as in parts 03 and 04; byte-exact from the data file. Kept.

## Checked and left as they are

- v. 24 panel "നിങ്ങൾ (അങ്ങു) യുദ്ധം ചെയ്തുകൊള്ളുക" is "fight (there), the two of you": നിങ്ങൾ here addresses exactly Musa and his Rabb, as the table's "നിങ്ങൾ രണ്ടാളും" shows; left.
- v. 19 panel "(കാര്യം)" as "(matters)"; left.
- The p. 1271 footnote's "Ve. Pu. Nighantu" and the p. 1272 footnote's "(Ve. Pu. Ni)" have no TN; the abbreviation's TN stands in part 04 (p. 1258), and the full name, rendered "the Bible Dictionary", is in the p. 1264 footnote of this part. Left.
- `part.json` verses "17-24", pages "1261-1272", PDF pages "42-53": correct.

## Open doubts for the reviewer

1. No DOUBT is left in the text.
2. **Verse numbering**: as parts 01–04 (site numbering with TNs); third split at the book's verses 25–26.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| രാജാധിപത്യം | mulk | sovereign dominion |
| ഇഷ്ടക്കാർ | ahibba' | favourites |
| വിടവുഘട്ടം / വിടവുകാലം | fatrah | gap-period |
| താക്കീതുകാരൻ | nadhir | warner |
| സ്വേച്ഛാധികാരികൾ | jabbarin | despots |
| പരാക്രമശാലികൾ | — | those mighty in valour |
| ഭരമേൽപിക്കുക | tawakkul | rely (upon Allah) |
| ലോകർ | al-'alamin | the people of the world |
| ജൽപനങ്ങൾ | — | ravings |
| അമാലികഃ (അമലേക്യർ) | al-'amaliqah | the Amaliqah (the Amalekites) |
| ഒറ്റുകാർ / ഒറ്റുനോക്കുക | — | spies / spy out |
