# Check: Al-An'am part 07 (verses 74–87)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 62–73 (book pp. 1470–1481). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic); hard spots were read on 300 dpi crops (pp. 1472, 1480).
- **Verse numbering.** The book's panels «74»–«87» match `data/quran-uthmani.json` 6:74–87 one to one. No numbering TNs are needed.
- **Boundaries.** Part 06 ends on p. 1470 with "… ഏകനായ സർവ്വാധികാരിയായ അല്ലാഹുവിന്!)."; directly below it is the panel «74», where this part starts. It ends on p. 1481 with "… സാമാന്യം മനസ്സിലാക്കാവുന്നതാണ്. അല്ലാഹു പറയുന്നു:-"; directly below it is the panel «88», which belongs to the next part. Nothing printed in between is missing.
- Groups: *[Verses 74–75]* (panels, tables and commentary pp. 1470–1471) | *[Verses 76–79]* (panels pp. 1471–1473, tables pp. 1472–1473, commentary pp. 1473–1475) | *[Verses 80–82]* (panels pp. 1475–1476, tables p. 1476, commentary p. 1477) | "### Section – 10" (no introduction, p. 1478) | *[Verse 83]* (panel, table and commentary p. 1478) | *[Verses 84–87]* (panels pp. 1478–1479, tables pp. 1479–1480, commentary pp. 1480–1481). Right.
- Files: `part.json`, `verses.json` (14 verses), `words.json`, `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including panel «75» ‘മലകൂത്തും (opened, never closed), "വേണ്ടിയും(കൂടിയാണത്)", panel «80» "(അതെ) എന്റെ റബ്ബ്", panel «82» "അക്കൂട്ടർ-അവർക്കത്രെ", v. 84 table "സുലയ്മാനെയും" (panel "സുലൈമാനെയും"), v. 86 table "ശ്രേഷ്ഠമാക്കി", v. 87 table "തെരഞ്ഞെടുക്കുക(തെളിയിച്ചെടുക്കുക)യും ചെയ്തു" (300 dpi crop).
- **Slips by sense, no TN** (as earlier parts treat letter slips), each confirmed on the image (300 dpi crops for the first three): "മറഞ്ഞു / പോകുന്നരെ" (panel «76», for മറഞ്ഞുപോകുന്നവരെ) "those who disappear"; "നിശ്ചമായും" (panel «77») "surely"; "ആയിരിക്കതന്നെചെയ്യും" (v. 77 table) "will indeed be"; "വിഗ്രങ്ങളുടെ", "വിഗ്രങ്ങളും" (p. 1473) "idols"; "അടിസ്ഥാനപ്പെടത്തി" (p. 1480) "Based on"; "അനുഗ്രങ്ങൾക്കെല്ലാം" (p. 1481) "all these favours". ml stays as printed.
- **ശ്രേഷ്ഠ** (panels «86», «87», v. 86 table, pp. 1481 twice): the image has the e-sign (ശ്രേഷ്ഠ); the text layer's "ശ്രഷ്ഠ" is wrong. The files have ശ്രേഷ്ഠ. Right.
- **Punctuation as printed** (confirmed on the images): panels «76», «77», «78» open ‘ and do not close it; «79» opens ‘ and closes ’; «80» opens ‘ and does not close it; «81» closes "(ആലോചിച്ചു നോക്കൂ)!’"; the Ibn Kathir quotation on p. 1474 opens ‘ and closes ’ after "....)"; the one on p. 1475 opens ‘ and never closes; the 21:51 and 57:26 brackets are never closed (only the references are); the hadith on p. 1477 has an outer ‘, an inner ‘ and one ’ at "ഉദ്ദേശ്യം’."; "ഇതാണ്," (p. 1477, comma before the reply); "ഇപ്രകാരമാകുന്നു :" (spaced colon); no stop after "(11:71)" (p. 1480), run on into "നൂഹ് നബി (അ)…". All mirrored in the English without TN, as earlier mirrored print quirks (part 06; An-Nisa' part 18; Al-Ma'idah part 08).
- `[p. N]` markers 1471, 1473, 1474, 1475, 1477, 1478, 1480, 1481. P. 1470's turn belongs to part 06 (its *[p. 1470]* stands at "among the creatures too, *[p. 1470]* are in existence"), so the second *[p. 1470]* at the start of this part's commentary was a duplicate (correction 1). Pp. 1472, 1476 and 1479 hold only panels and tables (no marker, as earlier panel-only pages). 1473, 1477, 1478 and 1480 stand at the first commentary line after a table; 1475 at the paragraph start "Ibn Kathir (r) goes on to say"; 1471 "his own father *[p. 1471]* and countrymen" (പിതാവി / നെയും); 1474 "the debate *[p. 1474]* that he conducted" (വാദപ്രതി / വാദമാണ്); 1481 "In another *[p. 1481]* ayah" (വേറൊരു / ആയത്തിൽ). Right.
- Honorifics counted on the images: ﷺ 3 (p. 1477 ×2, p. 1478 ×1); (r) 3 (Ibn Kathir pp. 1474, 1475; Bukhari p. 1477); (അ) 28, plus "(ലുക്മാൻ-അ)" on p. 1477. The English has the same, in the same places (the Luqman form now "(Luqman-(a))", correction 2).
- Arabic (checked by script against `data/quran-uthmani.json`): **ءَازَرَ** (6:74; printed آزر), **مَلَكُوتَ** (6:75; printed مَلَكُوت), 6:75 in full, **أَوَلَمۡ يَنظُرُواْ فِي مَلَكُوتِ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ** (7:185), **وَلِيَكُونَ مِنَ ٱلۡمُوقِنِينَ** (6:75), **وَحَآجَّهُۥ قَوۡمُهُۥ** (6:80), **وَتِلۡكَ حُجَّتُنَآ ءَاتَيۡنَٰهَآ إِبۡرَٰهِيمَ** (6:83), **يَٰقَوۡمِ إِنِّي بَرِيٓءٞ** (6:78; printed يَاقوم اني بريئ), **وَلَقَدۡ ءَاتَيۡنَآ إِبۡرَٰهِيمَ رُشۡدَهُۥ** (21:51), 16:120 in full, **دِينٗا قِيَمٗا مِّلَّةَ إِبۡرَٰهِيمَ حَنِيفٗاۚ وَمَا كَانَ مِنَ ٱلۡمُشۡرِكِينَ** (6:161), 31:13 in full, **مِن قَبۡلُ**, **وَمِن ذُرِّيَّتِهِۦ**, **هَدَيۡنَا** (6:84), **وَلَقَدۡ أَرۡسَلۡنَا نُوحٗا وَإِبۡرَٰهِيمَ وَجَعَلۡنَا فِي ذُرِّيَّتِهِمَا ٱلنُّبُوَّةَ وَٱلۡكِتَٰبَ** (57:26): all byte-exact substrings of the verses. The hand-typed آزر, مَلَكُوت and يَاقوم اني بريئ are the verse words unvowelled or partly vowelled, so they take the data-file form without TN (part 06 point 4; part 05 يَتَوَفَّىٰكُم). Plain as printed: ملك (mulk), تارح, **الله اعلم** (×2), ذرية, هداية، هدى, (ابن كثير), the Arabic references الاعراف ١٨٥, الانبياء, النحل, الأنعام, لقمان. Every `ar` in `words.json` is in its verse, byte-exact, in the printed order and paired with the right gloss.
- `part.json` verses "74-87", pages "1470-1481", PDF pages "62-73": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Corrections made (before → after)

### Page marker

1. Start of the v. 74–75 commentary: the duplicate "*[p. 1470]* That the name …" → "That the name …". P. 1470 begins in part 06, which already carries the marker (the part 03 check removed a duplicate of the same kind).

### Honorific form

2. p. 1477 (ലുക്മാൻ-അ): "(Luqman-a)" → "(Luqman-(a))", as An-Nisa' part 27 renders (ഈസാ-അ) "('Isa-(a))", keeping the agreed "(a)" form.

### Rendering consistency

3. p. 1473 പ്രതിഷ്ഠകൾ: "some special consecrated images, such as the goddess of desire" → "some special installations, such as the goddess of desire". Al-Baqarah part 41 lists ബിംബാരാധന / വിഗ്രഹം / പ്രതിഷ്ഠ as "image-worship / idol / installation", and the commentary uses "installations (of gods)" elsewhere.

### Naming across Al-An'am parts 01–07 (point 10 of the task)

4. Al-An'am part 03 commentary (p. 1436): "the staff of Musa Nabi (a)" → "the staff of the Prophet Musa (a)".
5. Al-An'am part 03 commentary (p. 1436): "the camel of Salih Nabi (a)" → "the camel of the Prophet Salih (a)".
6. Al-An'am part 05 commentary (p. 1452): "the community of Nuh Nabi (a)" → "the community of the Prophet Nuh (a)".
   Across all parts "the Prophet X (a)" is the settled form for ‹X› നബി (അ) (about 200 times, against a handful of "X Nabi (a)"); "'Isa Nabi (a)" stays as it is. Al-An'am parts 01, 02, 04, 06 and 07 had no stray forms; this part already used "the Prophet Ibrahim (a)" and "the Prophet Nuh (a)" / "the Prophet Yunus (a)". The part 03 and 05 `check.md` files still quote the old wording as a record of what was checked then.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **Duplicate [p. 1470]**: removed (correction 1).
2. **Panel «80» (അതെ) "(yes)"**: kept without DOUBT. Here (അതെ) stands alone in brackets before the exception clause, the author's common connective; earlier parts render it "(yes)" without DOUBT in 28 verse files (e.g. Al-Baqarah vv. 26, 61, 68, 71, 89). Part 06's «71» DOUBT is a different case: there അതെ is printed inside a bracket with other words, "(അതെ വഴി അറിയാതെ)", where "yes" does not fit the sentence. The two are consistent as they stand.
3. **Slips** മറഞ്ഞുപോകുന്നരെ, നിശ്ചമായും, ആയിരിക്കതന്നെചെയ്യും, വിഗ്രങ്ങളുടെ (and വിഗ്രങ്ങളും), അടിസ്ഥാനപ്പെടത്തി, അനുഗ്രങ്ങൾക്കെല്ലാം: each confirmed on the image; by sense, no TN.
4. **ശ്രേഷ്ഠ**: confirmed (see above).
5. **Mirrored quotes, brackets and the missing stop after (11:71)**: confirmed; mirrored without TN.
6. **"(Luqman-a)"**: now "(Luqman-(a))" (correction 2).
7. **References as printed**: "Su: A'raf" (സൂഃ), "(Su: Hadid:26)" (സൂ:), the Arabic references (- الاعراف ١٨٥, - الانبياء, النحل, -الأنعام, - لقمان, (ابن كثير)) and "(21:51-70)", "(16:120-123)", "(6:161)", "(11:71)": kept as printed.
8. **Arabic**: confirmed (see above). ۞ (6:74) and pause marks are absent because no quotation includes the verse start or a mark-bearing point except 6:161's حَنِيفٗاۚ and 31:13's بِٱللَّهِۖ, which keep the data-file marks.
9. **Honorifics**: ﷺ 3, (r) 3, (a) 28 + Luqman; English matches.
10. **Naming**: corrections 4–6.
11. **Passives**: used only where no subject is printed (p. 1474 "Later, turning to the moon …, it was established"; p. 1477 "it will be threats and aggression that are used"; "If a finger is pointed"; v. 87 "(many have been made superior)"; p. 1480 "the good news had been given", "مِن قَبۡلُ (before) was specially said"); active wherever the Malayalam names the subject. Kept, as the part 06 check kept "(it has been commanded)".
12. **ഭീഷണിയും അക്രമവും** "threats and aggression"; **കാമദേവി** "the goddess of desire": kept.
13. **New terms**: see the table.

## Checked and left as they are

- v. 74 table ബാപ്പയോട്, പിതാവിനോട് "to his dad, to his father": ബാപ്പ is the everyday word for father in Kerala Muslim speech; the gloss pairs it with the formal പിതാവ്, and "dad" keeps the two apart. Al-Baqarah part 33 rendered "എന്റെ ബാപ്പാ" (quoted speech) "my father". Left for the reviewer (open point 1).
- v. 87 table (തെളിയിച്ചെടുക്കുക) "(picked out clear)": the bracket is confirmed on a 300 dpi crop; the rendering is literal. Left.
- p. 1474 "it is the debate *[p. 1474]* that he conducted …": the turn is inside വാദപ്രതി / വാദമാണ്; the marker stands after the word. Left.
- p. 1478 "For I am the Profoundly Knowing …": the author shifts from "We" to "I" (ഞാൻ … ആണല്ലോ); mirrored. Left.
- p. 1480 Lut (a) "the son of his paternal uncle" (പിതൃവ്യപുത്രൻ): translated as printed. Left.

## Open points for the reviewer

1. **v. 74 table ബാപ്പ "dad"** beside പിതാവ് "father" (Al-Baqarah part 33 has "father" for ബാപ്പാ in quoted speech).

No DOUBT markers and no TNs in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ബിംബം / വിഗ്രഹം / ബിംബാരാധന / പ്രതിഷ്ഠ | asnam | image / idol / image-worship / installation (as Al-Baqarah part 41) |
| ബാപ്പ | ab | dad (beside പിതാവ് "father") |
| മലകൂത്ത് | malakut | malakut |
| രാജാധിപത്യം / മഹാധിപത്യം | mulk / malakut | sovereign dominion (as earlier parts) / supreme dominion |
| ആരാധ്യന്മാർ | aliha | objects of worship |
| ദൃഢവിശ്വാസികൾ | muqinin | the firm believers |
| ഋജുമാനസൻ (ശുദ്ധ മനസ്കൻ) | hanif | upright-minded (pure of mind) (as earlier parts) |
| ന്യായവാദം (തർക്കം) / ന്യായം | hajja / hujjah | argument (dispute) / justification (as earlier parts) |
| അധികൃതരേഖ | sultan | authoritative record (as An-Nisa' part 24) |
| നിർഭയത | amn | security (as Ali 'Imran part 16) |
| ഉറ്റാലോചിക്കുക (ഓർമവെക്കുക) | tadhakkur | reflect intently (keep in memory) |
| തന്റേടം | rushd | firmness of mind |
| സൽഗുണവാന്മാർ / സദ്വൃത്തർ | muhsinin / salihin | those of good qualities (as An-Nisa' part 21) / the righteous (as earlier parts) |
| കാമദേവി | — | the goddess of desire |
| ഭീഷണിയും അക്രമവും | — | threats and aggression |
