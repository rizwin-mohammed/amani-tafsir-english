# Check: Al-An'am part 09 (verses 95–104)

Checked on 2026-12-10 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 83–93 (book pp. 1491–1501). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic). Hard spots were read on 300 dpi crops: p. 1493 (panel «99» കതിപ്പുകളും), p. 1495 (the bracket around فَمُسۡتَقَرّٞ وَمُسۡتَوۡدَعٞ), p. 1497 (the bracket around سُبۡحَٰنَهُۥ …), p. 1500 (panel «104») and p. 1501 (بصسيرة).
- **Verse numbering.** The book's panels «95»–«104» match `data/quran-uthmani.json` 6:95–104 one to one. No numbering TNs are needed.
- **Boundaries.** Part 08 ends on p. 1491 with the hadith "… ജനങ്ങൾക്കായി നീ വിട്ടേച്ചുപോകുന്നതുമായിരിക്കും’. (മു).". Directly below it come the heading "വിഭാഗം - 12" and its four-line introduction, where this part starts. It ends on p. 1501 with "… ഹൃദയങ്ങൾക്കാണ് അന്ധത ബാധിക്കുന്നത് (ഹജ്ജ്:46).". Directly below that is the panel «105», which belongs to the next part. Nothing printed in between is missing.
- Groups: "### Section – 12" with its introduction (p. 1491) | *[Verses 95–99]* (panel «95» and its table p. 1491, panels «96»–«99» pp. 1492–1493, tables pp. 1493–1494, commentary pp. 1494–1496) | *[Verse 100]* (panel, table and commentary pp. 1496–1497) | "### Section – 13" (no introduction, p. 1497) | *[Verse 101]* (panel and table pp. 1497–1498, commentary and footnote p. 1498, closing paragraph p. 1499) | *[Verses 102–103]* (panels, tables and commentary pp. 1499–1500) | *[Verse 104]* (panel p. 1500, table and commentary pp. 1500–1501). Right.
- Files: `part.json`, `verses.json` (10 verses), `words.json` (131 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote (p. 1498) is present.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. This includes panel «95» എങ്ങനെയാണ് beside the table's എങ്ങിനെയാണ്; the v. 95 table's "തെറ്റിക്ക(തിരിച്ചു വിട-നുണയിലക)പ്പെടുന്നത്." (വിടപ്പെടുക / നുണയിലകപ്പെടുക: no slip); panel «96» "[വ്യവസ്ഥ]" and no stop after "(ആക്കിയിരിക്കുന്നു)"; the v. 96 table's വ്യവസ്ഥപെടുത്തലാണ് (single പ); panel «97» "-അവമൂലം … വേണ്ടി-"; panel «99» "[അല്ലാഹു]", no stop after "പുറത്ത് വരുത്തി" and after "…മായിക്കൊണ്ട്", and കതിപ്പുകളും (the table has കതിർപ്പുകൾ); panel «101» "ഉണ്ടാകുക-അവന്", "[സഖി]" and "(-എന്നിരിക്കെ)?!"; panel «104» "(അതിന്റെദോഷം)" without a space and കാവൽക്കനല്ല.
- **Slips rendered by sense, no TN** (as earlier parts treat letter slips), each confirmed on the image: panel «99» കതിപ്പുകളും (300 dpi crop; table കതിർപ്പുകൾ) "bunches"; p. 1495 ഗർഭാശത്തിൽ "womb"; panel «104» കാവൽക്കനല്ല "not a guard" (the table has സൂക്ഷിപ്പു(കാവൽ)കാരൻ). `ml` stays as printed.
- **Punctuation as printed** (confirmed on the images): panel «96» runs on without a stop into "അത് (ഒക്കെയും)…"; panel «99» has no stop after "പുറത്ത് വരുത്തി" or before "അത് കായ്ക്കുമ്പോൾ"; panel «104» opens ‘ and never closes it; p. 1500 the 75:22–23 bracket "(ചില മുഖങ്ങൾ …" is never closed and there is no stop after "(75:22,23)"; p. 1501 "(സാരം: …" is never closed (only the reference bracket "(ഹജ്ജ്:46)" is); p. 1498 "ഉരുവിടാറുണ്ട് ." (spaced stop; English "uttering in these times."). All mirrored in the English without TN.
- **Brackets around Arabic (point raised by the part 08 check).** p. 1495: the bracket on the right of فَمُسۡتَقَرّٞ وَمُسۡتَوۡدَعٞ is drawn "(" in this font, exactly as on p. 1486; it is the closing bracket, and the English has one pair "( **…**)". There is no stray "(" anywhere in this part. p. 1497: the brackets around سُبۡحَٰنَهُۥ وَتَعَٰلَىٰ عَمَّا يَصِفُونَ are drawn normally, with a gap after the opening one; "( **…**)." is kept. On both lines the exact place of the space inside the bracket cannot be fixed with certainty from a legacy-font layout; it does not affect the text.
- `[p. N]` markers 1494, 1495, 1496, 1497, 1498, 1499, 1500, 1501. P. 1491's turn belongs to part 08. Pp. 1492 and 1493 hold only panels and tables, so they get no marker, as with earlier panel-only pages. 1494, 1498 and 1501 stand at the first commentary line after a table; 1495 ("(5)") and 1499 ("After establishing …") at the page's first line. The others fall mid-sentence: 1496 "of Allah, *[p. 1496]* each one of these" (ദൃഷ്ടാന്തങ്ങളത്രെ / ഇവ ഓരോന്നും); 1497 "some *[p. 1497]* differences" (വ്യത്യാ / സങ്ങളു…, inside the word); 1500 "very vast and deep *[p. 1500]* principles" (ആഴമേറിയതുമായ / തത്വങ്ങൾ). Right.
- Honorifics counted on the images: ﷺ 1 (p. 1501); (a) 3 (p. 1497: ഈസാ നബി (അ), ഉസൈർ (അ) ×2); (r) 0. The English has the same, in the same places. The footnote's "യേശുവിനെ (ഈസാനബിയെ)" has no (അ) and is "Jesus ('Isa Nabi)", as printed.
- Arabic (checked by script against `data/quran-uthmani.json`): **فَمُسۡتَقَرّٞ وَمُسۡتَوۡدَعٞ** (6:98), **سُبۡحَٰنَهُۥ وَتَعَٰلَىٰ عَمَّا يَصِفُونَ** (6:100), 42:11 **لَيۡسَ كَمِثۡلِهِۦ شَيۡءٞۖ وَهُوَ ٱلسَّمِيعُ ٱلۡبَصِيرُ**, 75:22 and 75:23 (now two bold segments, correction 6), 83:15 **كَلَّآ إِنَّهُمۡ عَن رَّبِّهِمۡ يَوۡمَئِذٖ لَّمَحۡجُوبُونَ**, 22:46 **فَإِنَّهَا لَا تَعۡمَى ٱلۡأَبۡصَٰرُ وَلَٰكِن تَعۡمَى ٱلۡقُلُوبُ ٱلَّتِي فِي ٱلصُّدُورِ**. All are byte-exact. Every `ar` in `words.json` is a byte-exact substring of its verse, in verse order, and each pairing with its gloss was checked on the images. Not Quran text, kept as printed: **بصسيرة** (with TN), **بصائر**, **بصر**, **ابصار**, and the Arabic references "- القيامة", "-المطففين".
- **Rulings, negatives and conditions**: checked in full, including the four reasons of v. 101 (pp. 1498), the footnote's argument, the Mu'tazilah passage (p. 1500) and the v. 104 paraphrase (p. 1501). No changes were needed apart from the corrections below.
- `part.json` verses "95-104", pages "1491-1501", PDF pages "83-93": correct. `status` is set to "checked" and `checked_on` to 2026-12-10.

## Corrections made (before → after)

### Voice

1. Panel «99» (പുറത്തു വരുത്തുന്നു): "Gardens of grapes, and the olive tree, and the pomegranate plant (are brought out);" → "… and the pomegranate plant (We bring out);". The Malayalam verb is the active causative ("brings out"; the passive would be വരുത്തപ്പെടുന്നു), and its subject is the നാം of the clauses just before it (നാം [അല്ലാഹു] പുറത്തു വരുത്തി … നാം പുറപ്പെടുവിക്കുന്നു); the Arabic وَجَنَّٰتٍ … وَٱلزَّيۡتُونَ وَٱلرُّمَّانَ are objects of the same verb. English cannot drop the subject, so "We" is supplied inside the printed bracket (open point 1).

### Tense

2. p. 1495, (9): "while some are alike to one another, some will also be different" → "while some will be alike to one another, some will also be different". Both halves are printed in the same form (സാദൃശ്യമുള്ളവയായിരിക്കുമെങ്കിൽ … വ്യത്യസ്തങ്ങളുമായിരിക്കും).
3. p. 1501: "Sufficient proofs … you have now received." → "… you have already received." (കിട്ടികഴിഞ്ഞിട്ടുണ്ട്; "now" is not printed).

### Wording

4. Intro to Section 12 (p. 1491): "are signs for those two which are some eternal truths, clear and plain:-" → "are signs, for those two, which are some eternal truths, clear and plain:-". The Malayalam (ആ രണ്ടിനും … നിത്യസത്യങ്ങളാകുന്ന ദൃഷ്ടാന്തങ്ങളാണ്) says the signs are the eternal truths; without the commas the English could be read as saying that tawhid and the Hereafter are.

### Rendering consistency

5. Panel «96» (ആ): "of (the) Almighty, the All-Knowing" → "of (that) Almighty, the All-Knowing". (ആ) is the demonstrative; 23 earlier verse files render a bracketed (ആ) "(that)", 4 "(the)".

### Arabic format

6. p. 1500, 75:22–23: one bold run "**وُجُوهٞ … نَاظِرَةٞ**" → two bold segments "**وُجُوهٞ يَوۡمَئِذٖ نَّاضِرَةٌ** **إِلَىٰ رَبِّهَا نَاظِرَةٞ**", one per verse, each byte-exact to its verse.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **Page markers**: confirmed (see above).
2. **Panel and print quirks**: all confirmed on the images and mirrored without TN. The p. 1495 right-hand "(" is the Arabic's own closing bracket, as on p. 1486; the English already had a single pair, so nothing stray needed removing.
3. **Slips** കതിപ്പുകളും, കാവൽക്കനല്ല, ഗർഭാശത്തിൽ: confirmed, by sense, no TN. The v. 95 table's "(തിരിച്ചു വിട-നുണയിലക)പ്പെടുന്നത്" is not a slip (വിടപ്പെടുക, നുണയിലകപ്പെടുക); "(turned back - caught up in falsehood)" is right.
4. **بصسيرة TN**: confirmed on a 300 dpi crop (an extra tooth of س between ص and ي). The TN is warranted: the printed form is not an Arabic word, and the author's own transliteration ബസ്വീറത്ത് shows بصيرة is meant. Earlier parts give a TN for misprinted cited Arabic (Al-Baqarah part 07; Al-An'am part 05). Kept.
5. **Wording**: "greatness of power" (ശക്തി മാഹാത്മ്യം, printed without a comma between) kept. "No need," (വേണ്ട,) kept literal (open point 2). The footnote's restructured first sentence ("… and so on: this they are in the habit of uttering …") keeps every clause in order; kept. "nazhikas -vinazhikas" mirrors the printed "നാഴിക -വിനാഴികകൾ" (nazhika is a traditional unit of time, vinazhika its sixtieth); kept. The v. 99 passive is now active (correction 1).
6. **Arabic**: confirmed (see above), 75:22–23 split (correction 6).
7. **Footnote format**: "(\*)" after "?!" in (2), and "> **Note:** (\*) …" after that paragraph, as in Al-An'am part 01 and Ali 'Imran parts 08, 13, 17, 19, 21. Right.
8. **Counts**: ﷺ 1, (a) 3, (r) 0; English matches.
9. **Renderings**: രക്ഷിതാവ് "Lord" (panel «104», v. 102 table) and റബ്ബ് "Rabb" (panel «102», v. 104 table, p. 1500) as the glossary and earlier parts; മഹാപരിശുദ്ധൻ "Supremely Holy" as 6 earlier verse files; സൂക്ഷ്മജ്ഞാനി "One of minute knowledge" as the earlier word tables for സൂക്ഷ്മജ്ഞാനി; ജല്പിക്കുക "babble" as part 08; ലക്ഷ്യം "evidence" in the v. 97 table as Al-An'am parts 03–06 tables (part 05's DOUBT concerns a commentary usage, ലക്ഷ്യങ്ങൾ, not table glosses; none is needed here). വകീൽ "(ബാധ്യത) ഏൽപിക്കപ്പെട്ട (ഏറ്റെടുത്ത)വനാണ്" "is the One entrusted with (the responsibility) (who has taken it upon Himself)": literal, and in line with earlier وَكِيل glosses ("One to whom (affairs) are entrusted"). Kept.

## Checked and left as they are

- v. 100 table عَمَّا يَصِفُونَ "above what they portray …" (…പറയുന്നതിൽനിന്ന്): "above" follows from وَتَعَٰلَىٰ, as in the panel's "very exalted above (all) that they describe". Left.
- v. 103 table "and also sees" (കാണുകയും ചെയ്യും): the -ും form is the general present here. Left.
- p. 1497 "He, for His part, is ever so pure and exalted … too" (താനും): kept as the translator has it.
- p. 1498 (1) "What is done is, after all, not making offspring newly" (സന്താനത്തെ പുത്തനായി നിർമിച്ചുണ്ടാക്കുകയല്ലല്ലോ ചെയ്യുക): literal. Left.

## Open points for the reviewer

1. **Panel «99» "(We bring out)"**: "We" is not printed inside the bracket, but the Malayalam verb is active and its subject is the നാം of the preceding clauses; English needs a subject. Please confirm this is preferred to the passive "(are brought out)".
2. **p. 1497 വേണ്ട, "No need,"**: the idiom means roughly "Why go far," / "Indeed,". Kept literal as the settled practice; one rendering may be wanted if it recurs.

No DOUBT markers in this part. One TN (p. 1501 بصسيرة).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| സന്താനം | walad | offspring |
| മക്കൾ | — | children |
| കൂട്ടുകാരി / സഖി / സഹധർമിണി | sahibah | female companion / consort / wife |
| കുല | tal' | cluster |
| കതിർപ്പ് | qinwan | bunches |
| സസൂക്ഷ്മൻ / സൗമ്യൻ | al-latif | the Subtle One / the Gentle One |
| ഉൾക്കാഴ്ച / മനോദൃഷ്ടി | basa'ir | insight / the mind's eye |
| നാഴിക -വിനാഴിക | — | nazhikas -vinazhikas |
| മുഅ്തസിലഃ കക്ഷി | — | the Mu'tazilah party |
