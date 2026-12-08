# Check: Al-Ma'idah part 02 (verses 3–4; the book's verses 4–5)

Checked on 2026-12-06 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 10–21 (book pp. 1229–1240). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. For the verse-number notes, the text layer of PDF pp. 147–148 was read for the book's panels 93 and 94.
- **Boundaries.** Part 01 ends on p. 1229 with "… അല്ലാഹു ഓർമിപ്പിക്കുന്നു. (وَٱتَّقُواْ ٱللَّهَ إِنَّ ٱللَّهَ شَدِيدُ ٱلۡعِقَابِ )"; this part starts directly below with the book's panel «4» (site 5:3). It ends on p. 1240 with "… സത്യവിശ്വാസികളെ അല്ലാഹു ഓർമിപ്പിക്കുന്നു."; directly below is the book's panel «6» (site 5:5). Nothing printed between is missing.
- Groups: *[Verse 3]* (book v. 4: panel and start of table p. 1229, table p. 1230 and top of p. 1231, commentary pp. 1231–1236) | *[Verse 4]* (book v. 5: panel and start of table p. 1236, table and commentary pp. 1237–1240). Right.
- Files: `part.json`, `verses.json` (verses 3–4), `words.json` (70 entries: 3: 47; 4: 23), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. Both footnotes (p. 1237 "(*) كما فى مفردات الامام الراغب – رحـ."; p. 1239 on the mi'radh) are present after their paragraphs.
- `verses.json` and every `words.json` gloss match the images in the printed order, including "പൂർണമാക്കിത്തരുകയുംചെയ്തിരിക്കുന്നു" (joined in the panel), "(അഥവാ പ്രതിഷ്ഠകളുടെ അടുക്കൽ)വെച്ച്", "എനി (അതിനാൽ)അവരെ", "തല്ലി (അടിച്ചു)ക്കൊല്ലപ്പെട്ടതും", "നല്ല (ശുദ്ധമായ-വിശിഷ്ട) വസ്തുക്കൾ", "ചെയ്‌വിൻ" (v. 4 table, as printed). Every `ar` is in its verse.
- **Rulings** checked one by one against the print: the five added kinds of carrion (entangled, beaten, fallen, gored, eaten by a beast); slaughter before death makes them lawful only if life is truly present (signs after slaughter), not applicable to the first four (carrion, blood, swine, what is slaughtered for other than Allah); nusub forbidden "for that reason alone", whether Bismi was said or not, whether as an offering to Allah or not (Ibn Kathir); lots allowed only to settle a dispute between equally entitled persons (the imamat example), never to determine fortune or good and ill; compulsion: only in the quantity absolutely needed, with Imam Shafi'i's opinion (no concession for compulsion caused by culpable acts) "apparently right", and Ibn Jarir's point; tayyibat; hunting animals: trained, catching for the master, the prey not eaten from, untrained animals' prey forbidden if dead; the hadith of 'Adiyy ibn Hatim (other dog joining; mi'radh striking with the edge vs by weight; prey found alive must be slaughtered; "If it has eaten from it, do not eat it"); the three opinions on Bismi, the first "more correct", the A'ishah hadith "not sufficient proof". All negatives, conditions and numbers (10th, 360 stones, 81 days, Baqarah 173, 6:145, Qasas 68, A'raf 157) as printed.
- `[p. N]` markers 1231–1240, checked against the printed turns. Pp. 1229–1230 hold only the panel and the table (no marker, as part 01's p. 1224). "*[p. 1231]*" at the first commentary line; "it is not *[p. 1232]* forbidden" (നിഷി / ദ്ധമല്ല); "these ten *[p. 1233]* things" (പത്തു / വസ്തുക്കളെ); "that the Prophet ﷺ taught, *[p. 1234]* have been quoted, including them" (പൂർണ രൂപവും / അടക്കം); "such as these that *[p. 1235]* are contained in this" (ഇതിൽ / അടങ്ങിയിരിക്കുന്നത്); "apparently right. *[p. 1236]* But"; "*[p. 1237]*" at the v. 4 commentary after the table; "*[p. 1238]*" at the paragraph start; "according to the *[p. 1239]* master's command" (യജ / മാനന്റെ); "which of these three *[p. 1240]* is obligatory" (ഈ മൂന്നിൽ / ഏതാണ്). All right.
- Honorifics: ﷺ printed 9 times in the part (p. 1233 two, p. 1234 one, p. 1235 three, p. 1236 one, p. 1238 one, p. 1240 one); none at the bare തിരുമേനി in the hadiths (pp. 1239–1240, "the noble one"). (r) printed 15 times (p. 1232 one, p. 1233 one, p. 1234 one, p. 1235 seven, p. 1236 one, p. 1239 two, p. 1240 two). No (a). The English has the same counts in the same places.
- References as printed: 2-ാം (p. 1231), സൂറത്തുൽ ബകറഃ 173, 6:145, 10-ാമത്തെതായി, 360, (93, 94 വചനങ്ങളിൽ …), സൂഃ ക്വസ്വസ്വ് 68, (മുസ്‌ലിം), ഹിജ്റഃ 9-ാം, 81 ദിവസം, സൂഃ ബക്വറഃ 173, (അ, ഇബ്നു ഹിബ്ബാൻ), (അഅ്റാഫ് 157), (ബു. മു).

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: book «4» (حُرِّمَتۡ عَلَيۡكُمُ ٱلۡمَيۡتَةُ …) = 5:3; book «5» (يَسۡـَٔلُونَكَ مَاذَآ أُحِلَّ لَهُمۡ) = 5:4; the p. 1231 "2-ാം വചനത്തിൽ" (cattle animals permitted, إِلَّا مَا يُتۡلَىٰ عَلَيۡكُمۡ) = the book's verse 2, the second half of 5:1; p. 1233 "93, 94": book panel 93 (PDF p. 147, "ഹേ, വിശ്വസിച്ചവരേ, … കള്ള് … മയ്‌സിറും … ബലിപീഠങ്ങളും") = 5:90 and book 94 ("നിശ്ചയമായും … ശത്രുതയും വിദ്വേഷവും") = 5:91, as the An-Nisa' part 10 check also found. The two group markers use part 01's marker form ("the book's verse 4; in this site's numbering it is verse 3"), `verses.json` uses part 01's "the book numbers this verse 4", and the three reference TNs use the uniform form "the book's verse N is verse M in this site's numbering". Right; no change.

## Corrections made (before → after)

### Word added (-ൽനിന്നും is "from", not "also … from")

1. `verses.json` v. 4, "അവ നിങ്ങൾക്കായി പിടിച്ചു തന്നതിൽനിന്നും നിങ്ങൾ തിന്നുകൊള്ളുവിൻ": "then, eat also of what they caught for you" → "then, eat of what they caught for you". Earlier parts render -ൽനിന്നും as plain "from" (e.g. 2:255 "അവന്റെ അറിവിൽനിന്നും" "From His knowledge", 4:41, 3:91).
2. `commentary.md`, p. 1239, the same form in the hadith ("പിടിച്ചുകൊണ്ടു തന്നതിൽനിന്നും നീ ഭക്ഷിച്ചുകൊള്ളുക"): "eat also of what it caught and brought for you" → "eat of what it caught and brought for you".

### Who does what (p. 1238)

3. The Malayalam of Al-A'raf 157 begins "(അദ്ദേഹം അവർക്ക് …" – അദ്ദേഹം is "he", the Prophet, whose mission is being described. "(He will make permissible …" (capital He, read as Allah) → "(he will make permissible …".

### Rendering aligned with earlier parts

4. ഷോടതി (p. 1233): Al-Baqarah part 35 renders it "raffles" (ഭാഗ്യക്കുറി "lotteries") in the same context of gambling. "and raffle *[DOUBT: ഷോടതി: "raffle" or "lottery"; …]*" → "and raffles"; the DOUBT is removed.
5. ആയത്ത് (p. 1235, three times): earlier parts render ആയത്ത് "ayah" and use "ayat" only for the plural (ആയത്തുകൾ). "an ayat (ayah)" → "an ayah (ayah)"; "Which ayat is it?" → "Which ayah is it?"; "this ayat came down" → "this ayah came down". The bracket (സൂക്തം) is the author's Malayalam gloss of the Arabic loanword; സൂക്തം is also "ayah" in earlier parts, so the bracket repeats the word (see open points).

### Arabic from the data file

6. p. 1239, the plain-printed عليه in "(ضمير) in عليه (over it …)" is exactly the verse's word عَلَيۡهِ (5:4), which is under discussion; copied from `data/quran-uthmani.json` as **عَلَيۡهِ** (practice since Ali 'Imran part 02, as part 01 did for حرم, شعائر الله, الشهر الحرام; the translator had already done so for الجوارح on p. 1238).

No dropped sentences, tense or may/will errors, reversed negations, changed numbers, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Points the translator asked about

- **Rulings** (food, nusub, lots, compulsion, hunting animals, mi'radh, Bismi): all confirmed (see above).
- **DOUBT നരി** (pp. 1231, 1238): not in any earlier part. In the list "നരി, ചെന്നായ" (predators) and "നായ, നരി, പ്രാപ്പിടിയൻ" (hunting animals) the word may mean "tiger" or "leopard"; the page cannot settle it. Both DOUBTs kept.
- **DOUBT ഷോടതി** (p. 1233): settled by Al-Baqarah part 35 (correction 4).
- **Verse-number TNs**: confirmed (see above).
- **TN p. 1235, Hajjat al-Wida' "in the 9th year of the Hijrah"**: confirmed on the image ("ഹിജ്റഃ 9-ാം കൊല്ലത്തിൽ ഉണ്ടായ നബി ﷺയുടെ ഹജ്ജത്തുൽ വിദാഉ്"). The Farewell Hajj was in 10 AH (the Hajj of 9 AH was led by Abu Bakr, which part 01 cites at "ഹിജ്റഃ 9-ാം" on p. 1227 correctly). An evident slip; the TN is warranted under rule 7 and points only to the date. Kept.
- **ആയത്ത് (സൂക്തം)**: aligned (correction 5).
- **Slips mirrored, no TN** (all confirmed on the images): v. 3 panel "പൂർണമാക്കിത്തരുകയുംചെയ്തിരിക്കുന്നു" (joined); p. 1231 "അനുവദനീയമാക്കപ്പെട്ടിരിക്കുന്നവെന്ന്" (no effect in English); p. 1235 the Jew's answer with no opening quote but a closing ’, and Umar's (r) quotation opened and never closed (the gist sentence follows); p. 1237 ‘നല്ലവ, … opened and not closed; p. 1238 the A'raf rendering's bracket opened and not closed; p. 1239 the mi'radh question opened and not closed, and ’ after "മിഅ്‌റാദ്വു" inside the answer. None changes the meaning.
- **p. 1238 مَا أَمۡسَكۡنَ**: the print has مَا (no shadda) where the verse has مِمَّآ أَمۡسَكۡنَ. The file has the byte-exact substring مَّآ أَمۡسَكۡنَ عَلَيۡكُمۡ, as An-Nisa' kept the data file's مَّآ أَصَابَكَ (4:79) where the print has no shadda. Kept.
- **Arabic**: Quran words typed by the author are copied from the data file (إِلَّا مَا يُتۡلَىٰ عَلَيۡكُمۡ, the five kinds, إِلَّا مَا ذَكَّيۡتُمۡ, لَحۡمُ ٱلۡخِنزِيرِ, فَإِنَّهُۥ رِجۡسٌ (6:145), مَا ذُبِحَ عَلَى ٱلنُّصُبِ ×2, مَآ أُهِلَّ لِغَيۡرِ ٱللَّهِ بِهِۦ, the two quotations of 5:3, غَيۡرَ بَاغٖ وَلَا عَادٖ (2:173), وَيُحِلُّ لَهُمُ ٱلطَّيِّبَٰتِ … (7:157), ٱلۡجَوَارِحِ, the 5:4 phrases). Kept plain as printed (not exactly a Quran word or phrase, or not Quran): الخ, حجة الوداع, طيّبات (the verse has ٱلطَّيِّبَٰتُ with the article), المستلذات, الاعراف, ضمير, المعراض, and the footnote كما فى مفردات الامام الراغب – رحـ. (confirmed on the image). `npm run check`: 31 of 36 longer quotations exact in the surah, none close-but-not-exact; the 5 "not found" are the two footnotes and the three root/word lists.
- **Page markers; ﷺ 9, (r) 15**: confirmed (see above).

## Checked and left as they are

- v. 3 table وَمَآ أَكَلَ "തിന്നതും" "and what has eaten": "and what ate" would be closer, but the meaning is the same; left.
- p. 1236 "Allah will forgive that. The gist is: He is, is He not, One who has mercy." follows the printed full stop after പൊറുത്തുകൊടുക്കും; left.
- p. 1235 "That, as far as we are concerned, there is no need …" keeps the printed structure (Umar's words followed by "എന്നത്രെ … സാരം"); left.
- `part.json` verses "3-4", pages "1229-1240", PDF pages "10-21": correct.

## Open doubts for the reviewer

1. **DOUBT in the text**: നരി "tiger" / "leopard" (pp. 1231, 1238).
2. **TN**: the Hajjat al-Wida' printed as 9 AH (p. 1235).
3. **ആയത്ത് (സൂക്തം)** now reads "ayah (ayah)", because both words have the same rendering in earlier parts; the reviewer may prefer another rendering for the bracket.
4. **Verse numbering**: as part 01 (site numbering with TNs).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ശവം | maytah | carrion (as Al-Baqarah) |
| തോന്നിയവാസം | fisq | licentiousness (as Al-Baqarah) |
| പ്രതിഷ്ഠ | nusub | installed image |
| ബലിപീഠം | nusub | altar |
| അമ്പുകോലുകൾ | azlam | arrow-shafts |
| ഓഹരി (ഭാഗ്യം) നോക്കൽ | istiqsam | consulting shares (fortune) |
| ഷോടതി | — | raffles (as Al-Baqarah part 35) |
| വേട്ട ജന്തുക്കൾ | jawarih | hunting animals |
| കത്തിയമ്പ് (മിഅ്‌റാദ്വ്) | mi'radh | knife-arrow (mi'radh) |
| ഉരു | — | prey |
| നരി | — | tiger (DOUBT: or leopard) |
| എനി | — | now (as earlier parts) |
