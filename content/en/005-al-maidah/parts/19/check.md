# Check: Al-Ma'idah part 19 (verses 116–120; the book's verses 119–123; end of the surah)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 182–189 (book pp. 1401–1408). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. 300 dpi crop: p. 1408, the takbir line, the dua and the colophon.
- **Boundaries.** Part 18 ends on p. 1401 with "… അഭിപ്രായത്തെയും ശരിവെച്ചു കാണുന്നു. الله اعلم". Directly below it are "വിഭാഗം - 16" (no introduction) and the book's panel «119» (وَإِذۡ قَالَ ٱللَّهُ يَٰعِيسَى ٱبۡنَ مَرۡيَمَ = site 5:116), where this part starts. It ends on p. 1408 with the commentary on «123», "… ഈ മഹത്തായ സൂറത്ത് അവസാനിപ്പിക്കുന്നു.", then the bold takbir line, the bold dua and the bracketed colophon (regular weight); the rest of the page is blank. This is the end of the surah. Nothing in between is missing.
- Groups: *[Verses 116–118]* (book 119–121: panels pp. 1401–1403, tables pp. 1402–1404, commentary pp. 1404–1406) | *[Verse 119]* (book 122: panel, table and commentary p. 1407, commentary to p. 1408) | *[Verse 120]* (book 123: panel, table and commentary p. 1408). "### Section – 16" stands before the first group, as in parts 01–18. Right.
- Files: `part.json`, `verses.json` (verses 116–120), `words.json` (87 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote (p. 1405, (*) Apocrypha) is present, after the paragraph that holds its marker.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the printed slips kept in `ml`: the unclosed "(അഥവാ" in panel «119»; the two opening ‘ in panel «119» never closed; "അവരുട മേൽ" in panel «120»; no closing ’ in panel «120». All mirrored or rendered by sense in `en`. Panel «122» and its table print "അതത്രെ" (the text layer's അതത്ര is the converter's error); the files have അതത്രെ. Right.
- **ZWNJ.** ചെയ്‌വാൻ in panel «121» keeps its ZWNJ: the image shows the separated virama, as the ചെയ്‌വാൻ / ചെയ്‌വിൻ of Al-Baqarah parts 08–38. Part 18 had no such cluster. Consistent; left.
- `[p. N]` markers 1404, 1405, 1406, 1407, 1408. Pp. 1402 and 1403 hold only panels and tables (no marker, as parts 15–18). 1404 and 1407 stand at the first commentary line after the tables; 1405 "Apocrypha *[p. 1405]* Gospels(*)" (‘അപ്പൊ ക്രിഫാ / സുവിശേഷങ്ങളെ(*)); 1406 "The noble one *[p. 1406]* made known the matter" (തിരുമേനി വിവരം / അറിയിച്ചു); 1408 "Here*[p. 1408]*after" (പരലോ / കത്ത്). Right.
- Honorifics: ﷺ printed 4 times (p. 1405 ×2, p. 1406 ×2); (a) 15 times (p. 1404 ×8, p. 1405 ×4, p. 1406 ×1, p. 1407 ×2; Jibril without (a) on p. 1406 as printed); (r) 11 times (p. 1404 ×3, p. 1405 ×2, p. 1406 ×4, p. 1407 ×2). The English has the same counts in the same places.
- Quran quotations in the commentary, byte-exact from `data/quran-uthmani.json` (checked by script): **قُلۡ فَلِلَّهِ ٱلۡحُجَّةُ ٱلۡبَٰلِغَةُ** (6:149, p. 1405); **إِن تُعَذِّبۡهُمۡ فَإِنَّهُمۡ عِبَادُكَ** ×2 (5:118, pp. 1405, 1406); **وَكُنتُ عَلَيۡهِمۡ شَهِيدٗا**... (5:117); **فَلَمَّا تَوَفَّيۡتَنِي** (5:117); **وَرِضۡوَٰنٞ مِّنَ ٱللَّهِ أَكۡبَرُ** (9:72, p. 1408); **ذَٰلِكَ هُوَ ٱلۡفَوۡزُ ٱلۡعَظِيمُ** (p. 1408; the same words end 9:72, 9:111, 10:64, 40:9, 44:57). Hand-typed non-Quran Arabic plain as printed: قال (qala), روح المعاني, الكتب المتروكة (footnote), توفى. Every `ar` in `words.json` is in its verse, in order (checked by script), byte-exact and paired with the right gloss.
- **Closing (p. 1408, 300 dpi crop).** The takbir line and the dua are printed bold, the colophon in regular weight inside square brackets; the files follow this. Colophon checked word by word: "ليلة عيد الاضحى – ليلة الخميس سنة ١٣٩٦ هـ الموافق ١٩٧٦/١٢/١ م", "والفراغ من تبييضه يوم الثلاثاء الثامن عشر من رمضان المبارك سنة١٣٩٨ هـ الموافق ١٩٧٨/٨/٢٢ م ـ م نى" (year at the left on the page; "سنة١٣٩٨" joined). Dates: the tabular Islamic calendar gives 10 Dhu al-Hijjah 1396 = Thursday 2 December 1976 (its night is the evening of Wednesday 1 December) and 18 Ramadan 1398 = Tuesday 22 August 1978. Both agree with the print; no TN needed. `meta.json` already gives pages 1221–1408.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «119» (وَإِذۡ قَالَ ٱللَّهُ يَٰعِيسَى) = 5:116; «120» (مَا قُلۡتُ لَهُمۡ) = 5:117; «121» (إِن تُعَذِّبۡهُمۡ) = 5:118; «122» (قَالَ ٱللَّهُ هَٰذَا يَوۡمُ يَنفَعُ) = 5:119; «123» (لِلَّهِ مُلۡكُ ٱلسَّمَٰوَٰتِ) = 5:120. Offset 3 throughout; no split. The commentary refers to no Ma'idah verse by the book's number ("the past verses", "this verse"; Ali 'Imran 55 is another surah). The verses.json TNs and the three group-marker TNs use the agreed forms. `npm run check` reports 120 of 120 verses for the surah.

## Corrections made (before → after)

### Wording

1. p. 1408: "But a fortune greater than that is obtaining the pleasure of Allah" → "But a fortune greater than that is indeed obtaining the pleasure of Allah". The print has ഭാഗ്യമത്രെ; the emphatic അത്രെ is rendered "indeed" elsewhere in this part (panel «122», p. 1408 "ലഭിക്കുമെന്നത്രെ").
2. p. 1408: "When Allah is pleased with them" → "When Allah is pleased about them". അവരെക്കുറിച്ച് തൃപ്തിപ്പെടുമ്പോൾ: the same construction as panel «122» (അവരെക്കുറിച്ച് … തൃപ്തിപ്പെടുന്നതാണ് "will be pleased about them").

### Additions removed

3. p. 1404: "made 'Isa (a) and his mother Maryam (a) Ilah (made them God)" → "… Ilah (made God)". The author's bracket is (ദൈവമാക്കി); "them" was not printed.

### Consistency

4. pp. 1405, 1406: "(If You punish them, they are Your servants…)" → "(In case You punish them, they are Your servants…)" (×2). The print is ശിക്ഷിക്കുന്ന പക്ഷം, rendered "In case You punish them" in panel «121» and the word table.
5. p. 1404: "attributing divinity to Maryam" → "attributing divine status to Maryam" (×2). The print is ദിവ്യത്വം കൽപിക്കുക; Al-Ma'idah part 13 renders ദിവ്യത്വം "divine status" and keeps "divinity" for ദൈവത്വം.

### TNs removed (p. 1408)

6. "*[TN: At-Tawbah 72, quoted without a reference.]*" after **وَرِضۡوَٰنٞ مِّنَ ٱللَّهِ أَكۡبَرُ**, and "*[TN: the end of At-Tawbah 72 (also of At-Tawbah 111 and Yunus 64), quoted without a reference or a Malayalam rendering; …]*" after **ذَٰلِكَ هُوَ ٱلۡفَوۡزُ ٱلۡعَظِيمُ**: removed. Established practice adds no TN for a missing reference ("no reference printed and none added": Al-Ma'idah part 13 for 21:35, Ali 'Imran for 2:286). Both phrases have the author's own Malayalam just before them ("a fortune greater than that is indeed obtaining the pleasure of Allah"; "That indeed is the greatest fortune!"), so the An-Nisa' part 28 reason for its 6:149 TN (no Malayalam at all) does not apply. The second phrase also occurs in five verses, so naming one would be a guess.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **When the conversation takes place (p. 1404).** Two opinions; the past-tense قال may carry past and future meaning; the first is the majority opinion, strengthened by Ibn Kathir (r); Ibn Jarir (r) "can be seen to have confirmed as right the second opinion too" (രണ്ടാമത്തെ അഭിപ്രായവും, with the printed -ഉം). As printed.
- **Maryam as God (pp. 1404–1405).** Alusi's (r) third reply, "the better reply", and "To say that the Christians of this time believe so is not right"; "many" (പലരും) today do not say so; "some sections … today" do. The dictionary quotation (A.D. 450, "she who gave birth to God", "Mother of God", sinless, the body went to Paradise, the Roman Church); the Heraclius flag; "the Protestants especially". As printed.
- **The two hadiths (pp. 1405–1406).** Ibn Abi Hatim from 'Abdullah ibn 'Amr ibn al-'As (r), "Muslim (r) too has quoted approximately in this manner"; Abu Dawud (r) from Ibn 'Abbas (r), "Bukhari (r) too has quoted this hadith"; the night prayer with (അ;ന) "(A; Na)". Attributions as printed; no TN.
- **توفى (p. 1406).** The "crooked interests" claim in the printed order; "not ‘to cause to die’"; "only that the life on the earth ended and he was raised up"; his return "on the basis of many strong hadiths- and that it is not because of imitating the Christians". As printed.
- **Verse 119 (p. 1407–1408).** "whichever of the two it is", "what is stated in this verse is indeed about the Day of Qiyamah"; the second opinion: "will not have any special connection"; the negative "It need not be said that it is not, on the other hand, that … deliverance can be gained … by having spoken the truth openly at the time of the reckoning" (… രക്ഷനേടാമെന്നല്ല എന്ന് പറയേണ്ടതില്ല, "രക്ഷനേടാമെന്നല്ലഎന്ന്" run together in the print). Kept; the meaning (truth spoken only at the reckoning does not save) is right.

## Points the translator asked about

1. **Closing material.** Ali 'Imran part 21 and An-Nisa' part 28 put a DOUBT (not a TN) after the dua and after the colophon, because no Malayalam is printed; the takbir line here is treated the same way. Kept. Colophon Arabic and dates confirmed at 300 dpi (see above); no date TN is needed.
2. **TNs.** "(Ve. Pu. Ni. page: 331)" TN kept: it points out the printed abbreviation ഭാ:, as An-Nisa' part 27 explained "puram" and Al-Ma'idah part 04 explained Ve. Pu. Nighantu; the footnote's "(page:15)" follows it. Al-An'am 149 TN kept, as An-Nisa' part 28 (no Malayalam at all). At-Tawbah 72 TNs removed (correction 6).
3. **Mirrored slips** confirmed on the images: the unclosed "(അഥവാ" and the unclosed ‘ in panel «119»; the unclosed ’ in panel «120»; the dictionary quotation opened on p. 1404 and not closed before "(വേ. പു. നി. ഭാ: 331)"; the Jibril quotation with only a closing ’ (p. 1405); the single dash after അടിസ്ഥാനമാക്കിയാണെന്നും- (p. 1406). "ക്രിസ്ത്യനികളിൽ", "അക്ഷാരാർത്ഥത്തിൽ", "അവരുട" rendered by sense. "(Remember)" placed first in the English, as every earlier "(ഓർക്കുക)" panel; "(other than)" moved before "that you must worship" because English needs the bracket next to the clause it limits. Both kept.
4. **Panel «122» അതത്രെ**: confirmed on the image (panel and table).
5. **Page markers**: confirmed (see above).
6. **ZWNJ in ചെയ്‌വാൻ**: kept (see above).
7. **Hadith attribution and sigla**: as printed; "(A; …)" is the form used throughout the earlier parts.
8. **Arabic weight**: bold takbir and dua, plain colophon, as printed on this page. (In Ali 'Imran and An-Nisa' the colophons are bold in the files; this page prints this one in regular weight, so it stays plain.)
9. **Wording.** p. 1408 "It need not be said that it is not, on the other hand, that …": the print's structure (അല്ലാതെ … എന്നല്ല എന്ന് പറയേണ്ടതില്ല) with the subject "it" (the import) carried from the previous sentence; kept. p. 1405 "even today some keep regarding her so" (ഇന്നും ചിലർ കരുതി വരുന്നുണ്ടെന്നും): the object is elided in Malayalam from the parallel clause just before (അവരെ ദൈവമായിത്തന്നെ … കരുതി വന്നിരുന്നു), and English needs it; it adds no meaning, like the pronoun subjects the English supplies elsewhere. Kept; the reviewer may prefer "keep doing so".
10. **Terms**: see the table below. ദിവ്യത്വം aligned to "divine status" (correction 5). യുക്തിമാൻ "the Sagacious" and വിജ്ഞാനി "the Wise" as the earlier word tables (e.g. the gloss അഗാധജ്ഞൻ, വിജ്ഞാനി, യുക്തിമാൻ). തൃപ്തി "satisfaction" / തൃപ്തിപ്പെടുക "be pleased" and പ്രീതി "pleasure" kept apart.
11. **Arabic and pairing**: confirmed by script; `npm run check` passes with 120 of 120 verses.

## Checked and left as they are

- p. 1405 "They also decided that she must be worshipped": the Malayalam has no subject (നിശ്ചയിക്കയും ചെയ്തു), continuing "many"; English needs one. Left.
- p. 1406 "some men from my community will be brought and taken to the left side": the print is active with no subject named (കൊണ്ടു വന്ന് … എടുക്കും); the passive names no one either. Left.
- Panel «122» "the great success" with the table's "huge, great" for വമ്പിച്ച, മഹത്തായ: വമ്പിച്ച alone is "great" in four earlier glosses. Left.
- `part.json` verses "116-120", pages "1401-1408", PDF pages "182-189": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. **DOUBT p. 1408**: the takbir line has no Malayalam; the English offered is not the author's.
2. **DOUBT p. 1408**: the dua [اللهم لك الحمد ولك المنة والفضل] has no Malayalam; the English offered is not the author's.
3. **DOUBT p. 1408**: the colophon has no Malayalam; the English offered is not the author's; "م ـ م نى" probably the author's initials.
4. **TN p. 1405**: Al-An'am 149 quoted unvowelled, without reference or Malayalam (as An-Nisa' part 28); the reviewer may prefer to drop the English meaning.
5. **TN p. 1405**: ഭാ: rendered "page".
6. **Verse numbering**: as parts 01–18 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| അപ്പൊക്രിഫാ | — | Apocrypha |
| ദൈവ മാതാ / ദൈവമാതാവ് | — | Mother of God |
| തള്ളപ്പെട്ട വേദപുസ്തകങ്ങൾ / പുസ്തകങ്ങൾ | الكتب المتروكة | the rejected scriptures / books |
| പ്രൊട്ടസ്റ്റണ്ടുകാർ | — | the Protestants |
| ദിവ്യത്വം | — | divine status (as Al-Ma'idah part 13) |
| പ്രീതി / തൃപ്തി / തൃപ്തിപ്പെടുക | riḍwan / riḍa | pleasure / satisfaction / be pleased |
| വക്രതാൽപര്യക്കാർ | — | people with crooked interests (as earlier) |
