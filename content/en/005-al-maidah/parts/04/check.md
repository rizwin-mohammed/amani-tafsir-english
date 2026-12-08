# Check: Al-Ma'idah part 04 (verses 9–16; the book's verses 10–18)

Checked on 2026-12-06 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 31–42 (book pp. 1250–1261). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. One 300 dpi crop: the Arabic (بَعَثۡنَا) on p. 1255.
- **Boundaries.** Part 03 ends on p. 1250 with "… നാം പ്രത്യേകം ശ്രദ്ധ ചെലുത്തേണ്ടതാകുന്നു."; this part starts directly below with the book's panels «10»–«12» (site 5:9–11), one group. It ends on p. 1261 with "… ഇസ്ലാമിക മാർഗത്തെ പിൻപറ്റുന്നതു കൊണ്ടുമാകുന്നു."; directly below is the book's panel «19» (site 5:17). Nothing printed between is missing.
- **Section heading.** "വിഭാഗം - 3" is printed on p. 1252 after the end of the commentary on the book's verses 10–12, followed by a one-paragraph introduction and then the book's panel «13». The file has "### Section – 3", the introduction, then *[Verses 12–13]*, as An-Nisa' part 22. Right.
- Groups: *[Verses 9–11]* (book 10–12: panels p. 1250, table pp. 1250–1251, commentary pp. 1251–1252) | *[Verses 12–13]* (book 13–14: panels pp. 1252–1254, tables pp. 1253–1254, commentary pp. 1254–1256) | *[Verse 14]* (book 15: panel p. 1256, table and commentary pp. 1257–1259) | *[Verses 15–16]* (book 16–18: panels pp. 1259–1260, table and commentary pp. 1260–1261). Right.
- Files: `part.json`, `verses.json` (verses 9–16), `words.json` (135 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. Four footnotes: (*) p. 1255 (map No. 5), (*) p. 1257 (Nazareth), (*) p. 1258 (Nasraya, Galila), (**) p. 1258 (Masihiyyun); all complete.
- `verses.json` and every `words.json` gloss match the images in the printed order, including "അവൻതട്ടിനീക്കി", "നിശ്ചയമായുംഅല്ലാഹു", "ഉറപ്പുവാങ്ങിയിരിക്കുന്നു", the v. 14 panel's opening “ that is never closed, "ക്വിയാമത്തുനാൾവരേക്കും" / "ക്വിയാമത്തുനാൾവരെ" (split only by the line end on the image; joined), "ഒരുപ്രകാശം", "സമാധാനത്തിന്റെ ശാന്തിയുടെ, രക്ഷയുടെ" (no comma after the first word, as printed). Every `ar` is in its verse (`npm run check`: 355 of 355 word entries in the surah match).
- `[p. N]` markers 1251, 1252, 1254–1261. P. 1253 holds only the book's panel «13» (rest) and its word table, so it has no marker (as earlier panel-only pages). 1251, 1254, 1257 and 1260 stand at the first commentary line after the tables; 1252 at "(3)"; 1255 "In places such as 3:187, 4:154 *[p. 1255]* also" (സ്ഥല / ങ്ങളിലും); 1256 "at least hereafter, *[p. 1256]* their hearts" (മാർഗമില്ലാത്ത / വണ്ണം); 1258 "‘those of the Nasraya religion’ *[p. 1258]* can be seen"; 1259 "keep adopting *[p. 1259]* a path" (സ്വീകരിച്ചുകൊ / ണ്ടിരിക്കുകയും); 1261 "This *[p. 1261]* is also". Right.
- Honorifics: ﷺ printed 16 times (p. 1251 four, p. 1252 seven, p. 1256 two, p. 1260 three); (a) 8 (p. 1255 four including the footnote, p. 1257 one, p. 1258 two including the footnote, p. 1259 one); (r) 6 (p. 1255 five, p. 1256 one). "what Ibn Ishaq said" in Ibn Kathir's quotation (p. 1255) has no (r) in print, and none in English. The English has the same counts in the same places.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «10» (وَعَدَ ٱللَّهُ) = 5:9; «11» (وَٱلَّذِينَ كَفَرُواْ وَكَذَّبُواْ) = 5:10; «12» (يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱذۡكُرُواْ نِعۡمَتَ ٱللَّهِ) = 5:11; «13» (وَلَقَدۡ أَخَذَ ٱللَّهُ مِيثَٰقَ بَنِيٓ إِسۡرَـٰٓءِيلَ) = 5:12; «14» (فَبِمَا نَقۡضِهِم) = 5:13; «15» (وَمِنَ ٱلَّذِينَ قَالُوٓاْ إِنَّا نَصَٰرَىٰٓ) = 5:14; «16» (يَـٰٓأَهۡلَ ٱلۡكِتَٰبِ … وَيَعۡفُواْ عَن كَثِيرٖ) and «17» (قَدۡ جَآءَكُم مِّنَ ٱللَّهِ نُورٞ وَكِتَٰبٞ مُّبِينٞ) together = 5:15 (the panel on p. 1259 shows the verse-end sign after كَثِيرٖ); «18» (يَهۡدِي بِهِ ٱللَّهُ) = 5:16; «19» (لَّقَدۡ كَفَرَ) = 5:17 is the next part. From the book's 18 the offset is 2.

- The second split is handled as part 01's first: "(17)" in the v. 15 `ml` and `en` where the book's verse 17 begins, and a split TN in the v. 15 `en`. The word table also prints «17» before قَدۡ جَآءَكُم; its entries are verse 15. Right.
- Commentary references: p. 1252 "8-ാം വചനത്തിലും" = the book's «8» (وَٱذۡكُرُواْ نِعۡمَةَ ٱللَّهِ عَلَيۡكُمۡ وَمِيثَٰقَهُ, favours and pacts, as the sentence says) = 5:7; p. 1257 "85-ാം വചനത്തിലും" = 5:82, the only other verse of the surah with ٱلَّذِينَ قَالُوٓاْ إِنَّا نَصَٰرَىٰ (offset 3 there, as the brief says it grows). Both TNs use the reference form. The other references (3:187, 4:154, A'raf 160, 3:52) are to other surahs. Right; no change.

## Corrections made (before → after)

### Arabic as printed

1. p. 1255: the print has (بَعَثۡنَا) without و (300 dpi crop). "We raised up (**وَبَعَثۡنَا**)" → "We raised up (**بَعَثۡنَا**)" (still byte-exact from 5:12).

### Footnote placement

2. The p. 1255 footnote (*) belongs to "പന്ത്രണ്ട് (*) ഗോത്രങ്ങൾ" in the paragraph that ends "… മനസ്സിലാകുന്നുണ്ട്. الله اعلم". It stood after the next paragraph (Musa (a) and the twelve leaders); moved to directly after its own paragraph, as the rule and An-Nisa' part 27 require. The two (*) notes of pp. 1257–1258 (marker in the paragraph that runs over the page turn) and the (**) note (after the paragraph ending الله اعلم on p. 1259) were already right.

### Renderings aligned with earlier parts

3. വേദപുസ്തക നിഘണ്ടു (p. 1258): "the Vedapustaka Nighantu *[TN: വേദപുസ്തക നിഘണ്ടു, a Bible dictionary; …]*" → "the Bible Dictionary", as An-Nisa' part 27 and Al-Baqarah parts 41, 44; the TN moved to the abbreviation in footnote (**): "(Ve. Pu. Nighantu p. 114)" → "(Ve. Pu. Nighantu p. 114) *[TN: Ve. Pu. Nighantu is the author's abbreviation of Vedapustaka Nighantu, the Bible Dictionary.]*" (form of An-Nisa' part 27's TN).
4. ക്രിസ്ത്വബ്ദം 150 (footnote (**), p. 1258): "after the Christian year 150" → "after A.D. 150", as Ali 'Imran part 12 (term table: ക്രിസ്ത്വബ്ദം "A.D.").
5. p. 1259 "വെറുപ്പും വിദ്വേഷവുമാണ്": "more hatred and spite" → "more aversion and hatred". In this part വിദ്വേഷം is "hatred" (v. 14 panel and table, p. 1257, p. 1259) and ഈർഷ്യത "spite" (v. 14 table); the old wording gave വിദ്വേഷം as "spite" here.

No dropped sentences, tense or may/will errors, reversed negations, changed numbers, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Points the translator asked about

- **Second split and mappings**: confirmed (see above).
- **TN p. 1258 doubled line**: confirmed on the image. "അപ്പോൾ / അല്ലാഹുവിന്റെ മതത്തെ സഹായിക്കുന്ന ഒരു സമുദായം എന്ന് അഭിമാനം അപ്പോൾ / അല്ലാഹുവിന്റെ മതത്തെ സഹായിക്കുന്ന ഒരു സമുദായം എന്ന് അഭിമാനം" – the line is printed twice; translated once with the TN. Kept.
- **വേദപുസ്തക നിഘണ്ടു**: aligned (correction 3).
- **DOUBT ആസ് കല്ല് (p. 1252)**: kept for the reviewer. Supporting the rendering: آس is a Persian/Urdu word for a mill or millstone, and some accounts of the Banu Nadir plot speak of a millstone (رحى) to be dropped. Not certain enough to remove the DOUBT.
- **v. 14 unclosed “, joined ക്വിയാമത്തുനാൾ, "‘ayat’ [evidence]s" (v. 10)**: confirmed on the images; mirrored. Kept.
- **Arabic**: Quran phrases typed by the author are byte-exact from the data file (نِعۡمَتَ ٱللَّهِ, ٱثۡنَيۡ عَشَرَ نَقِيبٗا, بَعَثۡنَا after correction 1, وَلَا تَزَالُ تَطَّلِعُ عَلَىٰ خَآئِنَةٖ مِّنۡهُمۡ, إِلَّا قَلِيلٗا مِّنۡهُمۡ, مِيثَٰقَ بَنِيٓ إِسۡرَـٰٓءِيلَ, ٱلَّذِينَ قَالُوٓاْ إِنَّا نَصَٰرَىٰٓ, and from 3:52 مَنۡ أَنصَارِيٓ إِلَى ٱللَّهِ and نَحۡنُ أَنصَارُ ٱللَّهِ). Kept plain as printed: صلاة الخوف, محارب, آمين, الله اعلم, الناصرية, نصارى / النصارى, نصرة, مسيحيون, مسيح, انطاكية, الجليل, "الجليل او جليلة)" (the footnote's bracket opened only at the end, mirrored). `npm run check`: no close-but-not-exact quotation in the surah.
- **Two (*) footnotes on pp. 1257–1258**: both after the Nazareth paragraph, in page order. Right. (See correction 2 for the p. 1255 note.)
- **Honorifics ﷺ 16, (a) 8, (r) 6**: confirmed.
- **Renderings**: "connecting it also with Nasrath" (-ഉം of നസ്റത്തിനോടും), "Nazereth" in the p. 1257 footnote (printed in Latin letters so), "‘No one, please save?’" (ആരുമില്ല, രക്ഷിക്കണേ?), "moreover" for കൊണ്ടുമാകുന്നു (p. 1261): all faithful; left. The reviewer may prefer "is (achieved) by following" for the last.
- **Slips mirrored, no TN** (confirmed on the images): അതേപേലെ (p. 1256), ഗ്രോത്രത്തിൽ (p. 1255), വേദക്കർ (p. 1260). None changes the meaning.
- **സഭ "denomination"** (p. 1259 "പള്ളിയും, സഭയും, മതാദ്ധ്യക്ഷന്മാരും"): An-Nisa' part 27 renders സഭ "Church, assembly" where it means the Church as a body. Here പള്ളി is already "the church" in the same list, and what is said to be separate for each faction is its own church body; "the church, the Church" would read as a repetition. Kept "denomination"; listed for the reviewer.

## Checked and left as they are

- p. 1258 "(See Luke 13:3 and Acts 24:5)": as printed. (Galileans are named in Luke 13:1–2; the reference is left as the author gives it, without a TN.)
- p. 1258 "നുസ്റത്ത്" rendered "(nusrah)", a transliteration of the same word; left.
- v. 9 "(എന്ന്)" rendered "(thus)"; v. 12 "മൂടിമറ(ച്ചു മാപ്പാ)ക്കുകയും" rendered "cover over (and pard)on", keeping the author's bracket inside the word; both left.
- v. 14: "[from the Christians]" follows ‘Nasrani’s because the bracket follows പറയുന്നവരിൽ, inside the quotation that the book never closes; left.
- `part.json` verses "9-16", pages "1250-1261", PDF pages "31-42": correct.

## Open doubts for the reviewer

1. **ആസ് കല്ല്** (p. 1252): "millstone", or some other heavy stone.
2. **Verse numbering**: as parts 01–03 (site numbering with TNs); second split at the book's verses 16–17.
3. **സഭ** "denomination" (p. 1259) against An-Nisa' part 27's "Church".

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ഭയപ്പാടിന്റെ നമസ്കാരം | salat al-khawf | the prayer of fear (as An-Nisa' part 19) |
| നായകൻ / നകീബ് | naqib | leader |
| പിൻകുഴി തോണ്ടുക | — | dig pits from behind |
| സുകൃതവാന്മാർ | muhsinun | doers of good |
| സഭ | — | denomination (here) |
| ഹവാരികൾ | hawariyyun | ‘Hawari’s (as Ali 'Imran part 06) |
| വേദപുസ്തക നിഘണ്ടു (വേ.പു.) | — | the Bible Dictionary (Ve. Pu.) (as An-Nisa' part 27) |
| ക്രിസ്ത്വബ്ദം | — | A.D. (as Ali 'Imran part 12) |
| ദാക്ഷിണ്യം | — | graciousness |
