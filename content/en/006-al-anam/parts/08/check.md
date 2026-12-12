# Check: Al-An'am part 08 (verses 88–94)

Checked on 2026-12-10 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 73–83 (book pp. 1481–1491). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic). Hard spots were read on 300–400 dpi crops: p. 1486 (the closing of the third 6:91 quotation), p. 1487 (v. 92 table ആശീർവ്വദിക്കപെട്ട) and p. 1490 (v. 94 table order).
- **Verse numbering.** The book's panels «88»–«94» match `data/quran-uthmani.json` 6:88–94 one to one. No numbering TNs are needed.
- **Boundaries.** Part 07 ends on p. 1481 with "… സാമാന്യം മനസ്സിലാക്കാവുന്നതാണ്. അല്ലാഹു പറയുന്നു:-". Directly below it is the panel «88», where this part starts. It ends on p. 1491 with the hadith "… ജനങ്ങൾക്കായി നീ വിട്ടേച്ചുപോകുന്നതുമായിരിക്കും’. (മു).". Directly below that come the heading "വിഭാഗം - 12", its introduction and the panel «95», which belong to the next part. Nothing printed in between is missing.
- Groups: *[Verses 88–90]* (panels pp. 1481–1482, tables pp. 1482–1483, commentary pp. 1483–1484) | "### Section – 11" (no introduction, p. 1484) | *[Verse 91]* (panel p. 1484, table and commentary pp. 1485–1487) | *[Verse 92]* (panel, table and commentary pp. 1487–1488) | *[Verses 93–94]* (panels pp. 1488–1489, tables pp. 1489–1490, commentary pp. 1490–1491). Right.
- Files: `part.json`, `verses.json` (7 verses), `words.json` (131 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. This includes panel «89» വിധികർത്തൃത്വവും beside the v. 89 table's വിധികർതൃത്വവും (both kept as printed), panel «91» ആവശ്യത്തിൽ, the v. 91 table's "പലതുണ്ടു, താളുകൾ" and "കണക്കാക്കേണ്ടപ്രകാരം ," (space before the comma), and the v. 92 table's ആശീർവ്വദിക്കപെട്ട with a single പ (checked on a 400 dpi crop). In panel «92», ‘ഉമ്മുൽ / ക്വുറാ’യെ is split across a line end. The text layer has no space there, so it is joined as ഉമ്മുൽക്വുറാ’യെ. The table prints ഉമ്മുൽ ക്വുറായെ with a space, and both are kept as printed.
- **Slips rendered by sense, no TN** (as earlier parts treat letter slips), each confirmed on the image: ഗന്രന്ഥം (p. 1486) "Book"; അതരിപ്പിച്ചതാണെന്ന് (p. 1487) "is what Allah sent down"; പോകതന്നെ (v. 94 table) "has indeed been cut off"; ഹീദീഥിൽ (p. 1491) "In a hadith". `ml` stays as printed.
- **Punctuation as printed** (confirmed on the images). In panel «89», a full stop stands mid-sentence after "അവിശ്വസിക്കുകയാണെങ്കിൽ.". Panel «90» opens ‘ and never closes it. Panel «91» has no stop after "(അത് അവതരിപ്പിച്ചത്)". On p. 1486, the quotation "‘മൂസാ (അ) കൊണ്ടുവന്ന വേദഗ്രന്ഥം ആരാണ് അവതരിപ്പിച്ചത്." has a stop inside a question, and the third quotation opens ‘ and never closes it (see correction 1). On p. 1491, the hadith opens with "‘ " followed by a space. All of these are mirrored in the English without TN, as earlier parts treat print quirks.
- `[p. N]` markers 1483, 1484, 1485, 1486, 1487, 1488, 1490, 1491. P. 1481's turn belongs to part 07. Pp. 1482 and 1489 hold only panels and tables, so they get no marker, as with earlier panel-only pages. 1483, 1485 and 1490 stand at the first commentary line after a table, and 1491 at the page's first line. The others fall mid-sentence: 1484 "the bearers of the mission of tawhid *[p. 1484]* is, after all, well known" (കഥ / പ്രസിദ്ധമാണല്ലോ); 1486 "the Prophet Musa (a) they *[p. 1486]* will not deny" (അവർ / നിഷേധിക്കുകയില്ല); 1487 at "Finally," (the paragraph start); 1488 "dwelling in Makkah's *[p. 1488]* surroundings" (ചുറ്റു / പുറങ്ങളിലായി, so the turn falls inside the word and the marker stands where the English word is). Right.
- Honorifics counted on the images: ﷺ 11 (p. 1483 ×2, p. 1484 ×3, pp. 1485, 1486 ×1 each, p. 1487 ×2, pp. 1488, 1491 ×1 each); (r) 4 (p. 1486: Ibn 'Abbas, Mujahid, Ibn Jarir, Ibn Kathir); (a) 7 (p. 1485 ×1, p. 1486 ×4, p. 1487 ×2). The English has the same, in the same places. The bare മൂസാ നബി inside the p. 1486 quotation (no (അ)) is "the Prophet Musa" without (a). The p. 1487 "മുഹമ്മദ് ﷺ" (no നബി) is "Muhammad ﷺ". Both are kept as printed.
- Arabic (checked by script against `data/quran-uthmani.json`): **ٱللَّهُ أَعۡلَمُ حَيۡثُ يَجۡعَلُ رِسَالَتَهُۥ** (6:124; no translation or reference is printed); 6:88 **وَلَوۡ أَشۡرَكُواْ لَحَبِطَ …**; four from 6:91 (**وَمَا قَدَرُواْ ٱللَّهَ حَقَّ قَدۡرِهِۦٓ**, **مَنۡ أَنزَلَ ٱلۡكِتَٰبَ ٱلَّذِي جَآءَ بِهِۦ مُوسَىٰ**, **تَجۡعَلُونَهُۥ قَرَاطِيسَ تُبۡدُونَهَا وَتُخۡفُونَ كَثِيرٗا**, **عُلِّمۡتُم مَّا لَمۡ تَعۡلَمُوٓاْ أَنتُمۡ وَلَآ ءَابَآؤُكُمۡ**, which is printed without و); two from 6:92 (**أُمَّ ٱلۡقُرَىٰ**, **مَنۡ حَوۡلَهَا**); 6:93 **وَٱلۡمَلَـٰٓئِكَةُ بَاسِطُوٓاْ أَيۡدِيهِمۡ**; 6:94 **وَتَرَكۡتُم مَّا خَوَّلۡنَٰكُمۡ**. All are byte-exact substrings. Every `ar` in `words.json` is a substring of its verse and in verse order. **والله الموفق والمعين** (p. 1484) and **الله اعلم** (p. 1486) are not Quran text and are kept as printed, untranslated, as earlier parts do.
- **Word tables.** Each pairing was checked on the images. On p. 1490 the v. 94 table prints مَعَكُمۡ before നിങ്ങളുടെകൂടെ and شُفَعَآءَكُمُ before നിങ്ങളുടെ ശുപാർശക്കാരെ (Arabic first, then its gloss, as in the rest of the line), so the files' pairing is right.
- **Rulings, negatives and conditions**: checked in full, including the v. 88 conditional ("If they had associated partners … would have collapsed"), the p. 1483 "Suppose that they did some such thing" passage, v. 89's "not ones who disbelieve", and the p. 1486 arguments for the two opinions. No changes were needed apart from the corrections below.
- `part.json` verses "88-94", pages "1481-1491", PDF pages "73-83": correct. `status` is set to "checked" and `checked_on` to 2026-12-10.

## Corrections made (before → after)

### Text added that was not printed

1. p. 1486, the third 6:91 quotation: "…ءَابَآؤُكُمۡ**) ( indicates the knowledge" → "…ءَابَآؤُكُمۡ**) indicates the knowledge". The image (300 dpi crop) prints only the bracket pair around the Arabic. In this font, the bracket on the right of the Arabic is drawn "(", exactly as in the quotation four lines above, where it is followed by ’. The text layer has ")" there. So the print has no extra "(": the quotation has only lost its closing ’, and that unclosed ‘ is mirrored like the others. The English had kept the drawn bracket as a second, stray "(".

### Tense

2. Panel «93»: "Than one who fabricates and makes up a lie in the name of Allah, or says, while nothing at all has been given to him as wahy" → "Than one who fabricated and made up a lie in the name of Allah, or said, while nothing at all had been given to him as wahy". The Malayalam is past (കെട്ടിച്ചമച്ചുണ്ടാക്കുകയോ … പറയുകയോ ചെയ്തവനെക്കാൾ, "than one who did"), as is the next clause (പറഞ്ഞവനെക്കാളും, already "than one who said") and the word table ("than one who fabricated").

### Wording

3. Panel «90» ലോകർക്ക് (മുഴുവൻ): "an admonition for the worlds (entire)" → "an admonition for (all) the worlds". This is the same bracket in the order English needs. The old version put the adjective after the noun.

### Rendering consistency

4. v. 93 table عَلَى ٱللَّهِ അല്ലാഹുവിന്റെ മേൽ: "against Allah" → "upon Allah". This is the literal sense of മേൽ, as in 8 of the 10 earlier word tables with the same gloss.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **Panel «91» ആവശ്യത്തിൽ**: confirmed on the image. ആവശ്യം means "need"; the word table's gloss of فِي خَوۡضِهِمۡ is അവരുടെ മുഴുകലിൽ (അനാവശ്യത്തിൽ). Losing the അന prefix reverses the meaning, so a plain silent by-sense rendering (as for minor letter slips) would hide something real. On the other hand, the table and the commentary (p. 1487 "അത്തരം അനാവശ്യങ്ങളിൽ മുഴുകി") both settle the sense, so there is no real doubt. The TN is kept: it shows the printed word and its meaning "in need", and says the English follows the table. No DOUBT. Left for the reviewer to confirm (open point 1).
2. **p. 1486 "(" instead of ’**: on a 300 dpi crop the "(" is the Arabic's own closing bracket (see correction 1). The stray "(" was removed, so the English no longer looks broken. The unclosed ‘ is mirrored without TN.
3. **ആശീർവ്വദിക്കപെട്ട**: confirmed with a single പ on a 400 dpi crop. "that has been given blessing" is kept.
4. **Panel «92» ഉമ്മുൽക്വുറാ’യെ**: joined at the line break as the text layer has it. The table's ഉമ്മുൽ ക്വുറായെ, with a space, is kept as printed.
5. **വിധികർത്തൃത്വവും / വിധികർതൃത്വവും**: confirmed (panel ർത്തൃ, table ർതൃ). Kept as printed.
6. **قَرَاطِيسَ "പലതുണ്ടു, താളുകൾ"**: printed exactly so, with the comma. "many pieces, pages" follows the print. The panel's തുണ്ടുതാളുകൾ is "fragmentary pages" here and on p. 1486. Kept.
7. **Panel «89» mid-sentence stop**: confirmed and mirrored.
8. **Other quirks** (unclosed ‘ in «90», no stop in «91», stop inside the p. 1486 question, bare മൂസാ നബി, മുഹമ്മദ് ﷺ): all confirmed and mirrored.
9. **Slips** ഗന്രന്ഥം, അതരിപ്പിച്ചതാണെന്ന്, പോകതന്നെ, ഹീദീഥിൽ: each confirmed on the image and rendered by sense, without TN.
10. **Page markers**: confirmed (see above).
11. **v. 94 table pairing**: confirmed (see above).
12. **Honorifics**: ﷺ 11, (r) 4, (a) 7; the English matches.
13. **Arabic**: confirmed (see above).
14. **Passives**: used only where no subject is printed. Examples: p. 1483 "was pointed out in the preceding verses" (ചൂണ്ടിക്കാട്ടി) and "has been said"; p. 1484 "two things have been brought to attention"; p. 1487 "what the Prophet ﷺ was commanded"; p. 1488 "it is stated in this verse", "It is pointed out". Wherever the Malayalam names the subject (Allah), the English is active. Kept.
15. **New terms**: see the table. None conflicts with the glossary or earlier parts, except as noted in open point 2.

## Checked and left as they are

- p. 1490 "Allah has equals and partners. He has children: those who keep making false accusations such as these; …": the Malayalam has the same order. The two claims are printed as full sentences and only then named as false accusations ("… സന്താനങ്ങളുണ്ട് എന്നിവപോലെയുള്ള കള്ളാരോപണങ്ങൾ"). The colon makes the link clear without adding words. Left as it is.
- p. 1486 "had come to believe" (വിശ്വസിച്ചുവശായിട്ടുണ്ട്): kept.
- v. 90 table أَجۡرًا ഒരു കൂലി, പ്രതിഫലം "any wage, reward": "any" fits the negative sentence. Left.

## Open points for the reviewer

1. **Panel «91» TN** on ആവശ്യത്തിൽ ("in need") followed by the table's (അനാവശ്യത്തിൽ) "in vain talk": please confirm a TN is the right treatment.
2. **വിധികർത്തൃത്വം**: this part has "the authority to judge" (panel «89», table and p. 1483). Ali 'Imran part 08 has "judgeship" for the same word in the same phrase (വേദഗ്രന്ഥവും, വിധികർത്തൃത്വവും (അഥവാ വിജ്ഞാനവും)), and there renders അഥവാ വിജ്ഞാനവും "(or wisdom)", where this part has "(or knowledge)". The glossary has no entry. One rendering may be wanted.

No DOUBT markers in this part. One TN (panel «91», above).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| വിധികർത്തൃത്വം | hukm | the authority to judge (Ali 'Imran part 08: "judgeship") |
| ഉൽബോധനം | dhikra | admonition (as Ali 'Imran part 07) |
| തുണ്ടുതാളുകൾ | qaratis | fragmentary pages |
| ഉമ്മുൽ ക്വുറാ | umm al-qura | Umm al-Qura (the mother of the lands, the centre) |
| ശുപാർശകന്മാർ / ശുപാർശക്കാർ | shufa'a' | intercessors (as Al-An'am part 04) |
| ജൽപിക്കുക | za'ama | babble (as Al-An'am part 02) |
| ഹീനത / നിന്ദ്യത | hun | degradation / disgrace |
| മുസൈലമത്തുൽ കദ്ദാബ് | — | Musailimat al-Kadhdhab |
| നബി തിരുമേനി | — | the noble Prophet (as earlier parts) |
