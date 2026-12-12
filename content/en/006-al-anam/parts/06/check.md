# Check: Al-An'am part 06 (verses 63–73)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 50–62 (book pp. 1458–1470). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable on these pages, apart from the Arabic).
- **Verse numbering.** The book's panels «63»–«73» match `data/quran-uthmani.json` 6:63–73 one to one («74» on p. 1470 is 6:74). No numbering TNs are needed.
- **Boundaries.** Part 05 ends on p. 1458 with "… (സൂഃ സജദഃ 11 ഉം മറ്റും നോക്കുക)."; directly below it is the panel «63», where this part starts. It ends on p. 1470 with the 40:16 quotation and "(അന്ന് ആർക്കാണ് രാജാധിപത്യം? ഏകനായ സർവ്വാധികാരിയായ അല്ലാഹുവിന്!)."; directly below it is the panel «74», which belongs to the next part. Nothing printed in between is missing.
- Groups: *[Verses 63–65]* (panels and tables pp. 1458–1460, commentary pp. 1460–1461) | *[Verses 66–67]* (panels, table and commentary p. 1461) | *[Verses 68–69]* (panels, table and commentary p. 1462, commentary to p. 1464) | *[Verse 70]* (panel pp. 1464–1465, table pp. 1465–1466, commentary p. 1466) | "### Section – 9" (no introduction, p. 1466) | *[Verses 71–73]* (panels pp. 1466–1467, tables pp. 1467–1468, commentary pp. 1468–1470). Right.
- Files: `part.json`, `verses.json` (11 verses), `words.json`, `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including panel «65» "ആയത്തു [ലക്ഷ്യം]കളെ" (no quotation marks, unlike panel «68» "‘ആയത്തു’ [ലക്ഷ്യം]കളിൽ"), panel «71» "(അതെ വഴി അറിയാതെ)", "ഉപദ്രവ(ദ്രോഹ)വും" and "മടക്ക(തള്ള)പ്പെടുകയു(മോ)" (v. 71 table), "പല കക്ഷി(സംഘ)കളായി" (v. 65 table), and the stops after "ഗ്രഹിക്കും.", "അറിയുന്നതാണ്." and "അവിശ്വസിക്കും." (tables of vv. 65, 67, 70); none after "അവർ സൂക്ഷിക്കുക" (v. 69 table).
- **Punctuation as printed** (confirmed on the images): panel «63» opens ‘ and never closes it (the inner ‘…’ is closed); panel «66» opens ‘ and never closes it; panel «71» closes ’ after "(തന്നെ)" and ends ";-"; p. 1461 "അവിടുന്ന് പറഞ്ഞു: ഇത് (മറ്റുള്ളവയെക്കാൾ) നിസ്സാരമാണ്’." with no opening mark; the second "‘(അല്ലാഹുവേ) ഞാൻ …" without "!" (p. 1460); p. 1466 opens with ’ for ‘; p. 1469 "‘കൊമ്പ്’, കാഹളം’" (no opening mark before കാഹളം); no full stop after "… നമുക്ക് അറിഞ്ഞുകൂടാ" (p. 1469), mirrored as a run-on without TN, as earlier missing stops (An-Nisa' part 18 removed a TN of this kind; Al-Ma'idah part 08 mirrors the run-on on p. 1303); the dashes on pp. 1461, 1463, 1464, 1466 and 1469. All mirrored in `en`.
- **Slips by sense, no TN** (as earlier parts treat letter slips), confirmed on the images: "വിഷയകമയി" (p. 1463) "On this subject"; "പ്രയാസമില്ലത്ത" (p. 1464) "that has no difficulty".
- `[p. N]` markers 1460, 1461, 1462, 1463, 1464, 1466, 1468, 1469, 1470. Pp. 1465 and 1467 hold only panels and tables (no marker, as earlier panel-only pages); p. 1458's commentary belongs to part 05 and p. 1459 holds only panels and tables. 1460, 1462 and 1468 stand at the first commentary line after a table; 1466 at the first commentary line below the end of the v. 70 table; 1461 inside the hadith bracket (അനുഭ / വിപ്പിക്കുവാനും); 1463 after "including the Quran" (the turn is നിയമ / മാണെന്നും, and the whole clause before it is on p. 1462); 1464 "from such *[p. 1464]* predecessors as" (…(റ)പോലെയുള്ള / മുൻഗാമികളിൽനിന്ന്); 1469 "and *[p. 1469]* guarding against Him" (അവനെ / സൂക്ഷിച്ചും); 1470 "among the creatures too, *[p. 1470]* are in existence" (സൃഷ്ടികളിലും / നിലവിലുണ്ടല്ലോ). Right.
- Honorifics counted on the images: ﷺ 4 (pp. 1460, 1462, 1463, 1468, one each); (r) 4 (p. 1460: Jabir ibn 'Abdillah and Bukhari; p. 1463: after മുഹമ്മദുബ്നു അലി; p. 1464: Shawkani); (a) 1 (p. 1469: Israfil). The English has the same, in the same places (the translator's notes said (r) 5; the image and the English both have 4).
- Arabic (checked by script against `data/quran-uthmani.json`): **قُلۡ هُوَ ٱلۡقَادِرُ** ……**مِّن فَوۡقِكُمۡ**, **أَوۡ مِن تَحۡتِ أَرۡجُلِكُمۡ**, **أَوۡ يَلۡبِسَكُمۡ شِيَعٗا** (6:65), **وَإِمَّا يُنسِيَنَّكَ ٱلشَّيۡطَٰنُ** (6:68), **إِنَّكُمۡ إِذٗا مِّثۡلُهُمۡ** (4:140), **تُبۡسَلَ** (6:70), **خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَ بِٱلۡحَقِّ** (6:73), **إِنَّمَآ أَمۡرُهُۥٓ إِذَآ أَرَادَ شَيۡـًٔا أَن يَقُولَ لَهُۥ كُن فَيَكُونُ** (36:82), **يَوۡمَ يُنفَخُ فِي ٱلصُّورِ** and **وَلَهُ ٱلۡمُلۡكُ** (6:73), **لِّمَنِ ٱلۡمُلۡكُ ٱلۡيَوۡمَۖ لِلَّهِ ٱلۡوَٰحِدِ ٱلۡقَهَّارِ** (40:16): all byte-exact. Plain as printed: ابسل, ابسال (p. 1466), صور (p. 1469), فتح القدير (p. 1464). Every `ar` in `words.json` is in its verse, byte-exact, in the printed order and paired with the right gloss.
- `part.json` verses "63-73", pages "1458-1470", PDF pages "50-62": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Corrections made (before → after)

### Wording

1. `verses.json` v. 65 (…അയക്കുവാനും, അല്ലെങ്കിൽ, … അനുഭവിപ്പിക്കുകയും ചെയ്യാനും): "He indeed is the One who is able, both to send some punishment upon you …, and, or else, to throw you into confusion …" → "He indeed is the One who is able to send some punishment upon you …, or else to throw you into confusion …". The two -ഉം endings join the two alternatives that അല്ലെങ്കിൽ separates; "both … and, or else," read as if both were meant together. Nothing else changed.
2. `verses.json` v. 70 ഇതുമൂലം (ക്വുർആൻ മുഖേന) നീ ഉപദേശംനൽകുകയും ചെയ്യുക: "give advice also by means of this (by means of the Quran)" → "you also give advice by means of this (by means of the Quran)". The -ഉം ചെയ്യുക belongs to the verb ("and give advice", after "leave alone"), not to "by means of this"; നീ restored, as in the first sentence of the verse.
3. `words.json` v. 64 وَمِن كُلِّ كَرۡبٖ "എല്ലാ ദുഃഖത്തിൽ നിന്നും, മനോവേദനയിൽ നിന്നും": "and from every grief, from every heartache" → "and from every grief, from heartache". The second "every" is not printed.
4. `words.json` v. 65 عَلَىٰٓ أَن يَبۡعَثَ "അവൻ അയക്കുവാൻ, നിയോഗിക്കുന്നതിന്": "to send, to dispatch" → "for Him to send, for dispatching". അവൻ was left out; -ന്നതിന് is "for …-ing".
5. p. 1464 (Shawkani) … എത്രയോ ഇരട്ടി ആപൽക്കരമാണ് …: "is how many times more dangerous than" → "is many times over more dangerous than". എത്രയോ ഇരട്ടി is "ever so many times"; "how many times more" is not an English statement.
6. p. 1468 "… വിളിച്ചുകൊണ്ടിരിക്കുന്നു. എന്നിട്ടും അവൻ സമനിലതെറ്റി … വിധേയനായിത്തീരുന്നതുപോലെ, ഞങ്ങളും ആയിത്തീരണമെന്നാണോ നിങ്ങൾ പറയുന്നത്?!": "Is it that you say that we too must become just as he, even so, losing his balance, … becomes subject to being carried off by the devils?!" → "Even so, just as he, losing his balance, without accepting that invitation, becomes subject to being carried off by the devils, is it that you say that we too must become so?!" The printed sentence opens with എന്നിട്ടും; the old order put "even so" inside the comparison, where it read as part of "just as he". Same words, the author's order.

### Abbreviations as printed

7. p. 1469 "(… സൂറഃ നംല് 87 ലും, സൂറഃ സുമർ 68 ലും …)": "see Su: Naml 87 and Su: Zumar 68" → "see Surah: Naml 87 and Surah: Zumar 68". The print has the full സൂറഃ here, not the abbreviation സൂഃ; part 05 keeps "Su:" for സൂഃ and "Surah: Hud" for സൂറഃ ഹൂദ്.

### DOUBT reworded

8. `verses.json` v. 71 DOUBT on അതെ: "it may be a slip for another word (for example ഏതെ, “which”)." → "it may be a slip for another word." ഏതെ is not a Malayalam word for "which" (that is ഏത്), so the example could mislead; the doubt itself stays.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **DOUBTs.** ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ (p. 1462): worded as the standing question (Al-Baqarah part 07 and later); kept. "Abu Ja'far, Muhammad ibn 'Ali (r)" (p. 1463): the comma is on the image; one person (Abu Ja'far Muhammad ibn 'Ali) or two are both possible from the print; kept as printed with the DOUBT. തെണ്ടം "ransom" (panel «70», v. 70 table, p. 1466): standing DOUBT wording, as Ali 'Imran 09, An-Nisa' 17 and Al-Ma'idah 07; the second table entry (كُلَّ عَدۡلٖ) carries no repeat, as earlier tables; kept. Panel «71» അതെ: confirmed on the image; DOUBT kept, example removed (correction 8).
2. **Quotation marks and the missing stop**: confirmed (see above); mirrored without TN. The p. 1469 run-on is kept, as earlier missing stops (An-Nisa' part 18, Al-Ma'idah part 08). Splitting is used only where earlier checks did so for a different reason (a clause that cannot stand in English); not needed here.
3. **Panel «65» ആയത്തു without quotation marks**: confirmed; "ayat [evidence]s" without marks, panel «68» with them. Slips വിഷയകമയി, പ്രയാസമില്ലത്ത: confirmed; by sense, no TN.
4. **Hand-typed Quran words in data-file form.** p. 1460 "قل هو القادر ......من فوقكم" is printed unvowelled; both pieces are exactly words of 6:65 and the dots are the author's, so the data-file form with the dots kept stands without TN (Al-Ma'idah part 12; An'am part 05 point 3). The An'am part 05 TN was for a print that differs from the verse (مِنكُمۡ left out inside the phrase), which is not the case here. تبسل (p. 1466) is the verse word unvowelled: data-file form **تُبۡسَلَ**, as An'am 05 يَتَوَفَّىٰكُم; ابسل is not the verse's form (أُبۡسِلُواْ) and stays plain. 36:82 and 40:16 are printed vowelled and unreferenced; they equal the verses and take the data-file form (40:16 with its pause mark ۖ, which the print leaves out, as the data-file form always carries the site's marks). Kept.
5. **Honorifics**: ﷺ 4, (r) 4 (not 5), (a) 1; English matches.
6. **Page markers**: confirmed (see above).
7. **Wording.** Panel «65": reworded (correction 1). "(saying) so" in panel «63»: the bracket (പറഞ്ഞുകൊണ്ട്) is printed after എന്ന് ("so"); kept. p. 1464 "But, as far as the scholars … are concerned -for refuting them …- there is no harm at all through focusing attention on such statements": the subject is moved for English order (സംബന്ധിച്ചിടത്തോളം "as far as … are concerned"), nothing added; kept. v. 72 "(it has been commanded)" for (കൽപിക്കപ്പെട്ടിരിക്കുന്നു): no subject is printed; the sense continues "we have been commanded" from v. 71; kept as a neutral passive.
8. **Arabic**: confirmed (see above).
9. **New terms**: see the table. ശൗര്യം: An-Nisa' part 16 has "valour" (for Allah's بأس in 4:84); here it is the harm some inflict on others (beside ഊക്ക്, ഉപദ്രവം, കാഠിന്യം), so "fierceness" fits; listed for the reviewer. ബന്ധിക്കുക "bind" follows Al-Ma'idah part 12 ("is bound"). നബി തിരുമേനി "the Prophet ﷺ, the noble one" as all earlier An'am parts.

## Checked and left as they are

- p. 1461 *[p. 1461]* inside the hadith bracket "(… experience harshness from one another *[p. 1461]*)": the page turns inside അനുഭ / വിപ്പിക്കുവാനും; the English order puts "able" earlier, so the marker stands at the turn word. Left.
- p. 1460 "(or that He is able to send also from beneath your feet)" for "(അല്ലെങ്കിൽ … അയക്കുവാനും കഴിവുള്ളവനാണ്)": "that" follows the first bracket's ‘… കഴിവുള്ളവനാണെന്ന് പറയുക’ ("Say that He is able"); left.
- v. 71 "being bewildered in mind (yes, not knowing the way)": the bracket stands first in the Malayalam; moved after the word it explains for English order; left.
- v. 73 "(He) is the One who knows the unseen and the seen; He indeed is …": the print has a comma; left.

## Open points for the reviewer

1. **p. 1462 ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ "evidences and signs"** (DOUBT, standing question).
2. **p. 1463 "Abu Ja'far, Muhammad ibn 'Ali (r)"** (DOUBT: one person or two).
3. **തെണ്ടം "ransom"** (DOUBT ×3, standing question).
4. **Panel «71» (അതെ വഴി അറിയാതെ)** (DOUBT: അതെ "yes" printed; possibly a slip).
5. **v. 72 "(it has been commanded)"**: "(we have been commanded)" is equally possible.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ബോധോദയം | — | awakening of awareness |
| ശൗര്യം / ഊക്ക് / കാഠിന്യം | ba's | fierceness / force / harshness (An-Nisa' 16 has "valour" for ശൗര്യം) |
| രത്നച്ചുരുക്കം | — | précis (as part 01) |
| തൽപരകക്ഷികൾ / തന്നിഷ്ടക്കാർ | — | interested parties / the self-willed |
| ആദർശങ്ങൾ | — | ideologies |
| മതപ്രമാണങ്ങൾ | — | the authoritative sources of the religion |
| പുത്തൻവാദക്കാർ | — | proponents of new claims |
| ബന്ധിക്കപ്പെടുക (പണയപ്പെടുക) | tubsal / ubsilu | be bound (be pledged) |
| കാഹളം / കൊമ്പ് | sur | trumpet / horn |
| രാജാധിപത്യം | mulk | sovereign dominion (as earlier parts) |
| അഗാധജ്ഞൻ / യുക്തിമാൻ / സൂക്ഷ്മജ്ഞൻ | hakim / khabir | the Profoundly Knowing / the Sagacious / One of minute knowledge (as earlier parts) |
| നേർമാർഗം / നേർവഴി / സന്മാർഗം | huda | the straight path / the straight way / the right path |
