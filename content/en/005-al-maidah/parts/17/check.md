# Check: Al-Ma'idah part 17 (verses 103–108; the book's verses 106–111)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 165–174 (book pp. 1384–1393). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 16 ends on p. 1384 with "… ക്വുർആനിൽ നിന്നും ഹദീഥിൽ നിന്നും അറിയപ്പെട്ടിട്ടുള്ളതാകുന്നു."; directly below it is the book's panel «106» (مَا جَعَلَ ٱللَّهُ مِنۢ بَحِيرَةٖ = site 5:103), where this part starts. This part ends on p. 1393 with "… അല്ലാഹു സമുദായത്തിന് സൽബുദ്ധിയും, തന്റേടവും തോന്നിപ്പിക്കട്ടെ!"; directly below it are "വിഭാഗം - 15" (no introduction) and the book's panel «112» (يَوۡمَ يَجۡمَعُ ٱللَّهُ ٱلرُّسُلَ = site 5:109), which belong to the next part. Nothing printed in between is missing.
- Groups: *[Verses 103–104]* (book 106–107: panels pp. 1384–1385, table pp. 1384–1385, commentary pp. 1385–1387) | *[Verse 105]* (book 108: panel and table p. 1387, commentary pp. 1387–1388) | *[Verses 106–108]* (book 109–111: panels pp. 1389–1391, tables pp. 1389–1391, commentary pp. 1391–1393). Right.
- Files: `part.json`, `verses.json` (verses 103–108), `words.json` (105 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote (p. 1386) is present.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the table slip നിശ്ചമായും (v. 106, p. 1390), kept as printed in `ml`.
- `[p. N]` markers 1385–1388, 1391–1393. P. 1384 holds only the end of part 16 and panels/table; pp. 1389 and 1390 hold only panels and tables (no marker, as parts 15 and 16). 1385 and 1391 stand at the first commentary line after the tables; 1387 at "That is why Allah asks" (അതുകൊണ്ടാണ്, top of the page); 1386 "releasing animals as vows to idols *[p. 1386]* existed" (… നേർച്ചയാക്കി വിടുന്ന / പലസമ്പ്രദായങ്ങളും: the English must put "many practices" before the clause); 1388 "every*[p. 1388]*one" (എല്ലാ / വരും); 1392 "two persons who are not Muslims *[p. 1392]* witnesses" (മുസ്ലിംക / ളല്ലാത്ത); 1393 "*[p. 1393]* Allah Himself has pointed out" (അല്ലാഹുതന്നെ ചൂണ്ടിക്കാട്ടിയിരിക്കുന്നു). Right.
- Honorifics: ﷺ printed 2 times (p. 1388 ×2); (r) 3 times (p. 1386 Sawi; p. 1388 Abu Bakr, Abu Tha'labah). The English has the same counts in the same places; none added (തിരുമേനി "the noble one" carries the printed ﷺ only once).
- Quran quotations in the commentary: **أَوَلَوۡ كَانَ ءَابَآؤُهُمۡ** (p. 1387, from 5:104) and **عَلَيۡكُمۡ أَنفُسَكُمۡ** (p. 1388, from 5:105) are byte-exact from `data/quran-uthmani.json` (checked by script), with the printed trailing dots. Hand-typed non-Quran Arabic kept plain as printed: بحيرة, سائبة, وصيلة, حام (p. 1385), منكم (p. 1391), من غيركم (p. 1392), and the footnote حاشية الصاوي على تفسير الجلالين ج 1 ص 249. Every `ar` in `words.json` is in its verse, in order (checked by script), byte-exact and paired with the right gloss.
- Footnote (\*) on p. 1386 (Hashiyat al-Sawi): placed after the paragraph of Sawi's statement, whose last word carries the (\*). Right.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «106» (مَا جَعَلَ ٱللَّهُ مِنۢ بَحِيرَةٖ) = 5:103; «107» (وَإِذَا قِيلَ لَهُمۡ تَعَالَوۡاْ) = 5:104; «108» (يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ عَلَيۡكُمۡ أَنفُسَكُمۡ) = 5:105; «109» (شَهَٰدَةُ بَيۡنِكُمۡ) = 5:106; «110» (فَإِنۡ عُثِرَ) = 5:107; «111» (ذَٰلِكَ أَدۡنَىٰٓ) = 5:108. Offset 3 throughout; no split in this part.

- Commentary reference by the book's number (p. 1387): "103-ാം വചനത്തിലും" = 5:100 (قُل لَّا يَسۡتَوِي, confirmed in part 16), TN in the agreed form. Right.

## Corrections made (before → after)

### Wording

1. p. 1393: "This warning is indeed applicable to all, indeed, to those who make a wasiyyah, … and to those in authority." → "It is indeed to those who make a wasiyyah, … and to those in authority, to all of them indeed, that this warning is applicable." The print is വസ്വിയ്യത്തു ചെയ്യുന്നവർക്കും … അധികാരസ്ഥന്മാർക്കുമെല്ലാം തന്നെ ബാധകമായതത്രെ ഈ താക്കീത്: എല്ലാം തന്നെ ("all of them indeed") sums up the list, and അത്രെ emphasises it; the English made "all" a separate first object with a doubled "indeed".

No reversed negations, changed numbers or conditions, tense or may/must errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **Bahirah, sa'ibah, wasilah, ham (p. 1385).** Five deliveries, ear slit as its mark, not milked (bahirah); vowed for cure of illness and the like, let go to graze at will, not used as a mount (sa'ibah); a goat's first delivery: male for the deities, female "for themselves"; male and female together: wasilah; the stallion that has fathered a fixed number of offspring (ham). All as printed. Spelling consistent across panel, table and commentary: bahirah, sa'ibah, wasilah, ham, with the printed quotation marks (none round ബഹീറത്ത് in the commentary).
- **Votive offerings today (p. 1386).** "In the name of whomever … other than Allah, that is indeed among shirk"; Sawi: "If they believe that it is a meritorious deed and a votive offering, they have become unbelievers. Otherwise, it is also among the matters that are haram." Condition and alternative as printed.
- **Verse 105 (pp. 1387–1388).** The limitation that advising, enjoining good and forbidding evil remain necessary (… ആവശ്യമില്ലെന്നല്ല ഇപ്പറഞ്ഞതിന്റെ താൽപര്യം) is rendered as a negative of the import, as printed. Abu Bakr's hadith ("In case people … do not bring about a change in it …") and Abu Tha'labah's hadith (singular "you" for നീ, "fifty people") as printed.
- **Witnesses to a wasiyyah (pp. 1391–1393).** (1) two persons with justice and propriety; "from among you" means Muslims. (2) only during a journey, because Muslims may be hard to get, two non-Muslims are permissible; not those at war and in enmity with the Muslims, but non-Muslims living under Muslim rule (the commentators' opinion, as printed), with both printed reasons. (3) in case of doubt or dispute, for the heirs or for the beneficiaries, the witnesses "may be made to swear" (ചെയ്യിപ്പിക്കാവുന്നതാണ്); this "must be" after the prayer, in a public assembly immediately after the congregational prayer; mosque, people. (4) what they must make clear on oath; the wasiyyah then comes into force and the heirs are obliged. (5) if, even after the oath, contrary evidence shows a wrong, it must be established by two other witnesses, from the side of those harmed by the first statement, of more propriety and more connected with the testator. (6) their oath; the first testimony becomes void; the wasiyyah is fulfilled by the new statement. Closing: these rulings are stated in the Quran on no other subject than wasiyyah. All "may", "must", "only" and negatives as printed.

## Points the translator asked about

1. **DOUBT on v. 107 അവകാശപ്പെട്ടു**: the panel's literal "have become entitled to an offence" / "against whom it [the offence] has become entitled" follows the print (and the table's അവകാശപ്പെട്ടിരിക്കുന്നു, അർഹമായിരിക്കുന്നു "have become entitled, have become deserving"; അതവകാശപ്പെട്ടു "it became entitled"). The DOUBT stands at the second, harder use, gives the options and cites point (5) of the commentary. Kept.
2. **Legal rulings**: right (see above).
3. **സ്വന്ത(ശരീര)ങ്ങളെ "your own (bodily) selves"** (v. 105 panel): the author's bracket inserts ശരീര "body" into സ്വന്തങ്ങൾ "own selves"; a literal "own (bodie)s" is not English. "your own (bodily) selves" keeps the bracket and both words. The table keeps the three words apart as earlier parts: സ്വന്തങ്ങൾ "own selves" (Al-Baqarah 30, An-Nisa' 14), ദേഹങ്ങളെ "selves" (Al-Baqarah 44, An-Nisa' 49), ശരീരങ്ങളെ "bodies". Kept; the reviewer may prefer "your own selves (bodies)".
4. **v. 108 "is more near[is helpful]"**: the print has no space before the square bracket (അടുപ്പമുള്ളതാകുന്നു[ഉപകരിക്കുന്നതാണ്]); mirrored. Kept.
5. **Mirrored quirks and slips**: confirmed on the images. Panel «110» ends with ’ and has no opening ‘ (…തന്നെയായിരിക്കും’.); Abu Tha'labah's reply opens ‘ twice and closes ’ once; the single dash in "മുസ്ലിം സമുദായം-മൊത്തമായി പറഞ്ഞാൽ" (p. 1393); all mirrored. എനി (v. 107 panel and table) "Now" as Al-Baqarah 182; ക്രിത്രിമം (p. 1393) "fraud" by sense; നിശ്ചമായും (table) kept in `ml`, "certainly" in `en`. Kept.
6. **Footnote, page markers, honorifics**: right (see above).
7. **Reference TN p. 1387**: right.
8. **Terms**: checked by grep. bahirah / sa'ibah / wasilah / ham consistent (first use in the repository). "deities" for ദൈവങ്ങൾ (11 earlier uses), "great souls" for മഹാത്മാക്കൾ, "way(s) of deliverance" for രക്ഷാമാർഗം, "good custom / evil custom" for സദാചാരം / ദുരാചാരം (Ali 'Imran 104, 110, 114), "wrong customs" for അനാചാരങ്ങൾ (as part 16), "self-will", "miserliness", "fruit of deeds", "licentiousness" and "the wayward" for തോന്നിയവാസം / തോന്നിയവാസികൾ (Al-Baqarah 26, 99, 197; Al-Ma'idah 06), "firmness of mind" for തന്റേടം, "good sense" for സൽബുദ്ധി, "use reason (and understand)" for ബുദ്ധികൊടു(ത്തു ഗ്രഹി)ക്കുന്നില്ല (as Al-Baqarah 44, 73 "use reason (and think)"), "wrongdoers" for അക്രമികൾ (Al-Baqarah 35, 145), "offenders" for കുറ്റക്കാർ (കുറ്റം "offence"). New: "votive offering(s)" (നേർച്ച വഴിപാട്), "grave-places" (ക്വബ്ർസ്ഥാനങ്ങൾ), "imitation-advocates / majority-advocates" (അനുകരണവാദികൾ / ഭൂരിപക്ഷവാദികൾ), "argument of the majority" (ഭൂരിപക്ഷവാദം). Kept.
9. **Arabic**: right (see above).

## Checked and left as they are

- p. 1391 "Since it has been said ‘those from among you’ (منكم)" and p. 1392 "That which has been said, ‘from those other than you’ (من غيركم)": no quotation marks are printed (… (منكم) എന്ന് പറഞ്ഞിരിക്കകൊണ്ട്); the English marks only the phrase that എന്ന് introduces, as Al-Baqarah parts left such marks. Left; the reviewer may prefer them removed.
- v. 106 "when death draws near to one of you" for ആസന്നമായാൽ (Al-Baqarah 180 has "If death draws near"); ആയാൽ carries both senses. Left.
- p. 1393 "all of them will not be seen stated in the Holy Quran on any other subject except the subject of wasiyyah" follows the print's വിധികളെല്ലാം … മറ്റൊരു വിഷയത്തിലും … പ്രസ്താവിക്കപ്പെട്ടുകാണുകയില്ല; "on any other subject" carries the negative. Left.
- p. 1392 (6) "There is no need to say specially, too, that each witness has to make clear …" for … വ്യക്തമാക്കേണ്ടതുണ്ടെന്നും പ്രത്യേകം പറയേണ്ടതില്ല: the "too" renders the -ഉം. Left.
- `part.json` verses "103-108", pages "1384-1393", PDF pages "165-174": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. **v. 107 അവകാശപ്പെട്ടു** (DOUBT marker in the panel): "against whom it [the offence] has become entitled" — "was committed against" or "the right has been claimed against".
2. **സ്വന്ത(ശരീര)ങ്ങളെ** "your own (bodily) selves" (v. 105 panel): see point 3 above.
3. **Verse numbering**: as parts 01–16 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ബഹീറത്ത് / സാഇബത്ത് / വസ്വീലത്ത് / ഹാം | bahirah / sa'ibah / wasilah / ham | bahirah / sa'ibah / wasilah / ham (transliterated) |
| നേർച്ച വഴിപാട് / വഴിപാട് | — | votive offering |
| ക്വബ്ർസ്ഥാനങ്ങൾ | — | grave-places |
| അനുകരണവാദികൾ / ഭൂരിപക്ഷവാദികൾ / ഭൂരിപക്ഷവാദം | — | imitation-advocates / majority-advocates / argument of the majority |
| രക്ഷാമാർഗം | — | way of deliverance |
| വസ്വിയ്യത്ത് | wasiyyah | wasiyyah (as Al-Baqarah 180–182) |
| മര്യാദ | — | propriety |
| തോന്നിയവാസികൾ / ദുർന്നടപ്പുകാർ / തെമ്മാടികൾ | fasiqun | the wayward / those of evil conduct / rogues |
