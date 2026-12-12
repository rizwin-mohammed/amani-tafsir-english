# Check: Al-An'am part 05 (verses 52–62)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 40–50 (book pp. 1448–1458). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable on these pages, apart from the Arabic).
- **Verse numbering.** The book's panels «52»–«62» match `data/quran-uthmani.json` 6:52–62 one to one («63» on p. 1458 is 6:63). No numbering TNs are needed.
- **Boundaries.** Part 04 ends on p. 1448 with "… അതുകൊണ്ടാണ് പ്രസ്തുത ഭയപ്പാടുള്ളവരെ താക്കീത് ചെയ്യണമെന്ന് പറയുന്നത്."; directly below it is the panel «52», where this part starts. It ends on p. 1458 with "… (സൂഃ സജദഃ 11 ഉം മറ്റും നോക്കുക)."; directly below it is the panel «63», which belongs to the next part. Nothing printed in between is missing.
- Groups: *[Verses 52–55]* (panels pp. 1448–1450, table pp. 1448–1451, commentary pp. 1451–1452) | "### Section – 7" (no introduction, top of p. 1453) | *[Verses 56–59]* (panels and tables pp. 1453–1455, commentary pp. 1455–1456) | *[Verse 60]* (panel, table and commentary p. 1456, commentary p. 1457) | "### Section – 8" (no introduction, p. 1457) | *[Verses 61–62]* (panels and tables pp. 1457–1458, commentary p. 1458). Right.
- Files: `part.json`, `verses.json` (11 verses), `words.json`, `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including "ഉത്തമനുമത്രെ." (panel «57»; the text layer's -ത്ര is wrong), "(ഉണ്ട്-ഉണ്ടാവട്ടെ)" with one dash (v. 54 table; the text layer has three), "(ഈറമായത്-നനവുള്ളത്)യും" (v. 59 table), "പിന്നെ അവർ മടക്കപ്പെടും" with no dash (v. 62 table; the text layer has one), "സന്മാർഗം പ്രാപിച്ചവരിൽ(പെട്ടവൻ)." and "നിങ്ങൾ പ്രവർത്തിക്കും." with their stops (vv. 56, 60 tables). Words broken at a line end are joined, as earlier parts.
- **Punctuation as printed** (confirmed on the images): panel «58» has no opening quotation mark and closes ’ twice ("ചെയ്തിരുന്നു’." and "അറിയുന്നവനാകുന്നു.’"); the chiefs' words on p. 1451 open ‘മുഹമ്മദേ … and are never closed; single dashes "-അവർ എത്ര പാവങ്ങളായിക്കൊള്ളട്ടെ-" (p. 1451) and "-അതെത്ര … ശരി-" (pp. 1455–1456); no stop after the A'raf 156 bracket "(… വിശാലമായിരിക്കുന്നു)" (p. 1452) or after "(… ക്വാഫ് 18 ലും നോക്കുക)" (p. 1458); the comma after "(കാവൽക്കാർ)," (p. 1458); "3: 55" with a space (p. 1457); "10-12" (p. 1458). All mirrored in `en`.
- **Slips by sense, no TN** (as earlier parts treat letter slips), all confirmed on the images: "അവന്റ മുഖത്തെ" (v. 52 table) and "അവന്റ കോപത്തെ" (p. 1452) "His"; "നമിത്തം" (v. 54 table) "owing to"; "രോഖപ്പെടുത്തുന്നതിനായി" and "നിയോഗിക്കപെട്ട" (p. 1458) "for recording", "deputed".
- `[p. N]` markers 1451, 1452, 1455, 1456, 1457, 1458. Pp. 1449, 1450, 1453 and 1454 hold only panels and tables (no marker, as earlier panel-only pages); p. 1448's commentary belongs to part 04. 1451, 1455 and 1458 stand at the first commentary line after a table; 1452 at the paragraph that opens the page; 1456 "-however *[p. 1456]* hidden" (അ / തെത്ര); 1457 "in the sense of ‘putting to sleep’ *[p. 1457]* that" (ഉദ്ദേശ്യത്തി / ലാണ്). Right.
- Honorifics counted on the images: ﷺ 8 (p. 1451 ×2, p. 1452 ×5, p. 1455 ×1); (r) 4 (p. 1451: after Khabbab and after Ibn Abi Hatim; p. 1452: Abu Sufyan ×2); (a) 1 (p. 1452: Nuh Nabi). The English has the same, in the same places. None on pp. 1456–1458.
- Arabic (checked by script against `data/quran-uthmani.json`): **كَتَبَ رَبُّكُمۡ عَلَىٰ نَفۡسِهِ ٱلرَّحۡمَةَ** (6:54), **وَرَحۡمَتِي وَسِعَتۡ كُلَّ شَيۡءٖ** (7:156), **مَا تَسۡتَعۡجِلُونَ بِهِۦ** (6:58; 6:57 has بِهِۦٓ), **يَتَوَفَّىٰكُم** (6:60), **أَجَلٞ مُّسَمّٗى** (6:60), **حَفَظَةً** and **رُسُلُنَا** (6:61): all byte-exact. **عمل سوءا بجهالة** (p. 1452) and **توفى** (p. 1456) are printed plain and are kept plain; `npm run check` lists عمل سوءا بجهالة as "close but not exact" (to 4:17), which is expected. Every `ar` in `words.json` is in its verse, byte-exact, in the printed order and paired with the right gloss.
- `part.json` verses "52-62", pages "1448-1458", PDF pages "40-50": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Corrections made (before → after)

### Wording

1. p. 1452 (Hud 27, the chiefs' words) അധികമൊന്നും ആലോചിക്കാതെയാണ്: "That too is without thinking over much, moreover" → "That too is without thinking much at all, moreover". "Over much" reads as "too much" (that is, "without over-thinking"); the Malayalam means "without thinking much at all".
2. `verses.json` v. 57 വിധി(യുടെ അധികാരം) അല്ലാഹുവിനല്ലാതെ(ആർക്കും) ഇല്ല: "The judgement (its authority) is not, except for Allah, (for anyone)." → "(The authority of) the judgement is not (for anyone) except for Allah." The bracket (യുടെ അധികാരം) adds "'s authority" to വിധി; earlier parts render such brackets "(the X of) Y" ("(the days of) the Hajj", Al-Baqarah 2:196; "(the reading of) the scripture", Ali 'Imran 3:78; "(the matter of) disorder", Ali 'Imran 3:118). Both brackets are printed.
3. `verses.json` v. 62 അവന്നാണ് വിധി(യുടെ അധികാരം) ഉള്ളത്: "it is to Him that the judgement (its authority) belongs." → "it is to Him that (the authority of) the judgement belongs.", as correction 2.
4. `words.json` v. 62 ثُمَّ رُدُّوٓاْ "പിന്നെ അവർ മടക്കപ്പെടും, ആക്കപ്പെടും": "then they will be returned, will be made (to go)" → "then they will be returned, will be put". The bracket "(to go)" is not printed and read like the author's own bracket; ആക്കപ്പെടും is "will be put (placed)".

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **p. 1451 ലക്ഷ്യങ്ങളിലും "evidences" (DOUBT)**: worded as the standing question (part 03, p. 1439, and earlier parts); beside സന്ദേശങ്ങൾ "messages" the older sense fits. Kept.
2. **p. 1452 TN for (عمل سوءا بجهالة)**: the print is unvowelled and leaves out مِنكُمۡ, so the words are not exactly a verse span and stay plain as printed (Al-Ma'idah part 07: forms that are not the verse's stay plain); the TN giving the verse 54 wording follows Al-Baqarah p. 244 ("Arabic as printed, with a TN where it differs from the verse": اذكرو نعمتى) and is in the same form. The Al-Ma'idah 19 / An-Nisa' 28 TN for Al-An'am 149 was for an unreferenced quotation with no rendering, a different case. Kept.
3. **يَتَوَفَّاكُمۡ printed with alif (p. 1457)**: the printed word is the verse's word, differing only in spelling and marks; the data-file form **يَتَوَفَّىٰكُم** stands without TN, as Al-Ma'idah part 12 (hand-typed words equal to the verse span take the data-file form). Kept.
4. **Slips by sense**: all five confirmed on the images (see above); no TN, as earlier parts.
5. **Punctuation and forms**: all confirmed (see above); ഉത്തമനുമത്രെ is right on the image.
6. **Page markers**: confirmed (see above).
7. **Honorifics**: ﷺ 8, (r) 4, (a) 1 confirmed.
8. **Arabic**: confirmed (see above).
9. **Wording.** Passives for subjectless lines (p. 1451 "If these are driven away", v. 56 "(if that is done)", v. 59 "except by Him, they are not known about", p. 1455 "If that is done", p. 1457 "in order that it be borne in mind", "action will be taken"): as earlier parts; kept. v. 57 brackets: printed; reworded (correction 2). v. 55 വിശദീകരിച്ചു തരുന്നു "We explain in detail": the helper തരുന്നു ("for (you)") has no recipient printed here, unlike Al-Baqarah 2:219, 2:242 and Al-Ma'idah 5:89 (നിങ്ങൾക്ക് "to you"); nothing is added; kept (v. 57 കഥനം ചെയ്തു(വിവരിച്ചു)തരുന്നു "narrates (and explains)" the same). Abbreviations "(Bu; Mu)", "Su:", "Surah: Hud" as printed.
10. **New terms**: see the table. പിടിച്ചെടുക്കുക "take hold of" for tawaffa: earlier tables have "take", "take (in full)", "take away" (Al-Baqarah 39, Ali 'Imran 06 and 21, An-Nisa' 18); here the commentary lists it beside പൂർണമായെടുക്കുക "take fully" and നിറവേറ്റിയെടുക്കുക "take in fulfilment", so "take hold of" keeps the three apart; used consistently in vv. 60–62 and the commentary. അഹ്മദിയ്യാ മതക്കാർ (ഖാദിയാനികൾ) "the people of the Ahmadiyya religion (the Qadianis)": Ali 'Imran part 06 has "the people of the Ahmadi religion … ‘Qadianis’"; here the print has the -iyya form; kept.

## Checked and left as they are

- p. 1457 يَتَوَفَّىٰكُم "(He will take hold of you)" for "(നിങ്ങളെ പിടിച്ചെടുക്കും)": "He" is not in the Malayalam but is the verb's subject in the Arabic; kept.
- v. 53 "We have conducted testing" for പരീക്ഷണം ചെയ്തിരിക്കുന്നു (the table has നടത്തിയിരിക്കുന്നു): same sense; kept.
- p. 1451 "Are we to become ones behind these (with these being the foremost)?": the author's bracket stands before the clause in Malayalam; moved after it for English order, nothing added; kept.
- p. 1457 "some misguided parties … are wont to misinterpret the meaning of this verb and try to establish their new claim" for "… ദുർവ്യാഖ്യാനം ചെയ്തു … സ്ഥാപിക്കുവാൻ ശ്രമിക്കാറുള്ളത്": same content; kept.
- "Quraishi chiefs" (ക്വുറൈശീ പ്രമാണികൾ): An-Nisa' has "Quraish leaders" once (p. 896 footnote); the chief class / upper class pair on p. 1451 keeps "chiefs" for പ്രമാണി; kept and listed.

## Open points for the reviewer

1. **p. 1451 ലക്ഷ്യങ്ങൾ "evidences"** (DOUBT, standing question).
2. **p. 1452 (عمل سوءا بجهالة)** TN giving the verse 54 wording (the print leaves out مِنكُمۡ).
3. **v. 62 table ആക്കപ്പെടും "will be put"** (correction 4): "will be taken (there)" is also possible.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| കുറ്റവാളികൾ | mujrimin | the guilty |
| പ്രമാണികൾ / പ്രമാണി വർഗം / ഉന്നതവിഭാഗം / ഉന്നതവർഗം | — | chiefs / the chief class / the upper section / the upper class |
| സാധുക്കൾ / പാവപ്പെട്ടവർ / ദരിദ്രന്മാർ | — | the needy (as earlier parts) / the poor / the destitute |
| അധമന്മാർ / താഴേക്കിടക്കാർ / ദുർബ്ബല വിഭാഗം | — | the base ones / those of the lower rungs / the weak section |
| പിടിച്ചെടുക്കുക | tawaffa | take hold of |
| പൂർണമായെടുക്കുക / നിറവേറ്റിയെടുക്കുക | — | take fully / take in fulfilment |
| കാവൽക്കാർ, സൂക്ഷിപ്പുകാർ | hafazah | guards, keepers |
| അഹ്മദിയ്യാ മതക്കാർ (ഖാദിയാനികൾ) | — | the people of the Ahmadiyya religion (the Qadianis) |
| ദുഷ്ടജന്തുക്കൾ | — | vicious beasts |
| തീർപ്പു കൽപിക്കുന്നവർ | fasilin | those who decree a settlement |
| സർവ്വാധികാരി | qahir | the One who holds all authority (as part 02) |
