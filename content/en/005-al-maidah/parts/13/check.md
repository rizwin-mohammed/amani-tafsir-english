# Check: Al-Ma'idah part 13 (verses 72–81; the book's verses 75–84)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 127–138 (book pp. 1346–1357). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer; two spots were re-read at 300 dpi (p. 1350 "….അത്തിവൃക്ഷത്തിൽ", p. 1353 "ഒരു വരം").
- **Boundaries.** Part 12 ends on p. 1346 with "… വിവരം സൂറത്തു ബനൂഇസ്‌റാഈലിൽ വരുന്നതാണ്. ان شاء الله"; directly below it is the book's panel «75» (لَقَدۡ كَفَرَ ٱلَّذِينَ قَالُوٓاْ إِنَّ ٱللَّهَ هُوَ ٱلۡمَسِيحُ = site 5:72), where this part starts. This part ends on p. 1357 with "… സത്യവിശ്വാസത്തിൽ ഏറ്റവും ദുർബ്ബലമായതത്രെ അത്’ (മു)."; directly below it is the book's panel «85» (۞ لَتَجِدَنَّ أَشَدَّ ٱلنَّاسِ عَدَٰوَةٗ = site 5:82), the next group. Nothing printed in between is missing.
- **Section heading.** "വിഭാഗം - 11" is printed at the top of p. 1354 directly above the book's panel «81», with no introduction. The file has "### Section – 11" before *[Verses 78–81]*, as parts 06–12. Right.
- Groups: *[Verses 72–74]* (book 75–77: panels pp. 1346–1347, table pp. 1347–1348, commentary p. 1348) | *[Verse 75]* (book 78: panel pp. 1348–1349, table and commentary pp. 1349–1351, with the footnote pp. 1350–1351) | *[Verses 76–77]* (book 79–80: panels pp. 1351–1352, table and commentary pp. 1352–1353) | *[Verses 78–81]* (book 81–84: panels p. 1354, table p. 1355, commentary pp. 1355–1357). Right.
- Files: `part.json`, `verses.json` (verses 72–81), `words.json` (125 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote is present.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the slips listed below. Entries printed across a line or page break (അല്ലാഹുവിങ്ക-ലേക്ക്, അല്ലാഹുവാ-കട്ടെ, റസൂല(ദൂതന)-ല്ലാതെ, റസൂലു-കൾ, സത്യസന്ധ-യാകുന്നു, കൊടു-ക്കുന്നു, അല്ലാഹുവിനു-പുറമെ, (കഴിയാത്ത)-തിനെ, അറിയുന്നവ-നായ, കവിയ-രുത്, തന്നിഷ്ട-ങ്ങളെ, ഇസ്റാ-ഈൽ, അനുസരണ-ക്കേട്, അതിരു-വിടും, അവരായിരു-ന്നത്, അവർക്കു(തങ്ങൾക്ക്)-വേണ്ടി, ക്രോധിച്ചുവെ-ന്നുള്ളത്, അവരായിരുന്നു-വെങ്കിൽ etc.) are joined, as earlier parts. The displaced Arabic chunks in the tables pair clearly with their glosses by meaning (e.g. v. 72 يَٰبَنِيٓ إِسۡرَـٰٓءِيلَ / ٱعۡبُدُواْ ٱللَّهَ on one line read right to left; v. 79 عَن مُّنكَرٖ / فَعَلُوهُ); the pairings in the file are right and in Quran order. Every `ar` is byte-exact in its verse and in order (checked by script against `data/quran-uthmani.json`; `npm run check`).
- `[p. N]` markers 1348–1353, 1355–1357. P. 1346 holds only the end of part 12 and panel «75», p. 1347 only panels and the table, p. 1354 only the heading and panels (no markers, as part 12's pp. 1335–1336). 1348, 1349, 1352, 1353 and 1355 stand at the first commentary line after the panels or tables (p. 1353 opens with the paragraph "രണ്ടാമത്തെ വചനത്തിൽ"); 1350 "human natures *[p. 1350]* such as food" (പ്രകൃതങ്ങ-ളായ split across the page turn); 1351 inside the footnote, "in order to know *[p. 1351]* clearly" (അറിയു-വാൻ split; p. 1351 has only panel «79» above the rest of the note); 1356 "need not be *[p. 1356]* expected" (പ്രതീ-ക്ഷിക്കേണ്ടതില്ല); 1357 inside hadith 4, "‘*[p. 1357]* Anyone among you" (നിങ്ങ-ളിൽ). Right.
- Honorifics: ﷺ printed 4 times, all on p. 1356 (item 1 twice, items 2 and 4); (r) 4 times on p. 1356 (Ibn Mas'ud, Hudhaifah, Abu Umamah, Abu Sa'id); (a) 10 times on pp. 1348–1355. The English has the same counts in the same places; നബി വചനങ്ങൾ "sayings of the Prophet" (p. 1356) has none and none is added.
- Quran Arabic in the commentary, both bold and byte-exact (checked by script): ثَالِثُ ثَلَٰثَةٖ (5:73), كَانُواْ لَا يَتَنَاهَوۡنَ (5:79, with the printed "....."). Hand-typed non-Quran Arabic kept plain as printed: المسيح, رابع اربعة، خامس خمسة, ان شاء الله, والعياذ بالله.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «75» (لَقَدۡ كَفَرَ … هُوَ ٱلۡمَسِيحُ) = 5:72; «76» (… ثَالِثُ ثَلَٰثَةٖ) = 5:73; «77» (أَفَلَا يَتُوبُونَ) = 5:74; «78» (مَّا ٱلۡمَسِيحُ ٱبۡنُ مَرۡيَمَ إِلَّا رَسُولٞ) = 5:75; «79» (قُلۡ أَتَعۡبُدُونَ) = 5:76; «80» (قُلۡ يَـٰٓأَهۡلَ ٱلۡكِتَٰبِ لَا تَغۡلُواْ) = 5:77; «81» (لُعِنَ ٱلَّذِينَ كَفَرُواْ) = 5:78; «82» (كَانُواْ لَا يَتَنَاهَوۡنَ) = 5:79; «83» (تَرَىٰ كَثِيرٗا مِّنۡهُمۡ) = 5:80; «84» (وَلَوۡ كَانُواْ يُؤۡمِنُونَ) = 5:81; «85» = 5:82 is the next part. Offset 3 throughout; no split in this part.

- The commentary has no reference to a Ma'idah verse by the book's number ("this verse", "the next verse", "the first ayah", "the second verse", "the first two verses", "the next two verses" only). Ali 'Imran 45, Surat an-Nisa' 171 and Su: Nisa' are other surahs. The verses.json TNs (book 75–84) and the group-marker TNs use the forms of parts 01–12. Right.

## Corrections made (before → after)

### Punctuation

1. `verses.json` v. 72: "[Even so, they made that up,] Surely, the matter is:" → "… made that up,] surely, the matter is:". The panel's bracket ends with a comma and the next panel paragraph (നിശ്ചയമായും, കാര്യം:) continues the sentence; a capital after the comma was an English error.
2. `verses.json` v. 73: "… object of worship, moreover, If they do not desist …" → "… moreover, if they …". Same reason: the panel prints "ഇല്ല താനും," with a comma before the next paragraph "അവർ പറഞ്ഞുകൊണ്ടിരിക്കുന്നതിൽനിന്ന് …". The comma is kept as printed.
3. p. 1350 (Bible Dictionary quotation): "omniscience....-thinking" → "omniscience....thinking". The image (300 dpi) has "ഉണ്ടായിരുന്നില്ല....അത്തിവൃക്ഷത്തിൽ" with no dash; the dash came from the text layer.

### Wording

4. p. 1348 "അവൻ മാത്രമേ ആരാധ്യനും ദൈവവുമായുള്ളൂ": "He alone is the One worshipped and God" → "He alone is the object of worship and God". ആരാധ്യൻ is "object of worship" in this part's own v. 73 panel and table and in earlier parts.

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **The two Christian claims (p. 1348)**: one band made 'Isa (a) God Himself; the other made the real God one combined of three persons (ത്രിഭൂതങ്ങൾ "three beings"), Allah (the Father) one of them; both "out-and-out unbelievers"; forgiveness "in case … they desist … and repent", otherwise "very severe punishment". Right.
- **v. 75 (p. 1349)**: no earlier Rasul was God or claimed it; "It is true that he has no father; even so, it was from a mother that he was born"; his mother "was not one who had divine status"; needing food as proof of being human creatures. Right.
- **Bible quotations (p. 1350)**: Matthew 4:10–11 and Mark 12:29–30 quoted as printed; Luke 10:26–27; the Bible Dictionary passage (pp. 413–414) with its "...." omission; "he did not have omniscience"; the miracles "not by his own power, but by faith in God"; "For that there is no basis whatever in these (three) Gospels". Right.
- **The footnote (pp. 1350–1351)**: six kinds of doctrines in the Dictionary's order, the seventh its own ‘conclusion’; points (1)–(5) including "diametrically opposed" (കടക വിരുദ്ധം), "has not been able to claim success, either", John placed sixth, and the bracketed note with pages 430 and 498. Right.
- **v. 77 (p. 1353)**: the two prohibitions; "It was not from lack of devotion … or from lack of belief in the prophet" (negatives right); images of the cross "on the conclusion that he was crucified"; "most of this disease … has gradually spread to the Muslim community too"; sources of later Christian doctrine; "more than one rewriting by the Synods". Right.
- **vv. 78–81 (pp. 1355–1356)**: "there was no one to stop it or to admonish"; the second meaning of كَانُواْ لَا يَتَنَاهَوۡنَ ("they would not keep away from the evil custom they had done"); "from them very much good need not be expected"; the four hadiths with their sigla (Da; Ti; Ja), (A; Ti), (Ja.), (Mu) as printed, worded as Ali 'Imran part 11's renderings of the same hadiths. Right.

## Points the translator asked about

1. **DOUBTs.** ആധാരം (p. 1348): printed clearly; the DOUBT wording is the same as An-Nisa' part 21's and names it. Kept. ഒരു വരം (p. 1353): confirmed at 300 dpi; വരം ("boon") does not fit and തരം ("kind") is the evident reading, so the rendering "a kind" with a DOUBT that states the printed word and the reading is right per practice (not a silent change). Kept.
2. **Printing quirks kept without TN**, all confirmed on the images: the Mark quotation's opening ‘ never closed and "(മാർക്കോസു അ:12 ൽ 29,30" never closed (p. 1350); the footnote title with a closing ’ and no opener; വേദപുസത്ക (for വേദപുസ്തക, p. 1350); നിശ്ചയമായം (v. 73 table, p. 1347); അവ for അവർ ("അവ സൃഷ്ടിച്ചുണ്ടാക്കി", p. 1353, rendered "they" by sense); the stray ' before لَا يَتَنَاهَوۡنَ in the v. 79 table (p. 1355; the `ar` is the data-file text). As parts 05–12, rendered by sense. P. 1356 "ഞങ്ങൾ അവരെപ്പോലെ അവിശ്വാസികളല്ല-ഞങ്ങൾ വിശ്വാസികളാണ്-എന്നുള്ള": no quotation marks printed; the English "this claim of theirs - we are not unbelievers like them - we are believers - is right" adds only the dash needed because "claim" moves to the front. Kept.
3. **v. 73 panel**: the printed comma after "ഇല്ല താനും" is kept and the capital "If" lowered (correction 2). **v. 81 split** مَا ٱتَّخَذُو + هُمۡ: the table prints مَااتَّخَذُو "അവർ ആക്കു(സ്വീകരിക്കു)മായിരുന്നില്ല" and هُمْ "അവരെ" as separate entries; as An-Nisa' part 28 (فَسَيَحۡشُرُ + هُمۡ). Kept.
4. **Bible references**: "(ch: 4, at 10,11)", "(Mark ch:12, at 29,30" and "(ch:10, at 26,27)" follow Al-Baqarah's "(Exodus ch: 21, at 23-25)" for അ: N ൽ …, spacing as printed. പുറം and പേജ് are both "page", as earlier parts' "(page 402)" etc. Kept.
5. **Hadiths and the footnote**: hadith wording and sigla as Ali 'Imran part 11; the footnote stands after the paragraph that carries (\*) as a `> **Note:**` blockquote, with its p. 1351 marker inside it at the page turn. Kept.
6. **Page markers and honorifics**: confirmed (see above).
7. **Bold Quran quotations and `ar`**: byte-exact; hand-typed Arabic plain; pairings confirmed.
8. **Renderings**: ത്രിയേകത്വ വാദം "claim of Triunity" agrees with An-Nisa' part 27's ത്രിയേകത്വം "Triunity" and this part's വാദം "claim" (ശിർക്കുവാദങ്ങൾ "shirk claims"); kept. ചിത്തം "psyche" with the author's own bracket (മനസ്സുകൾ) "(minds)" keeps the two words apart; kept. ദിവ്യത്വം "divine status" beside ദൈവത്വം "divinity" (both on p. 1353, distinct); മുക്കൂട്ടു ദൈവങ്ങൾ "the three-together gods"; സുനഹദോസ് "Synods" with the author's bracket "(great Christian assemblies)"; അതിരു കവിയുക "go beyond the bounds" (as An-Nisa' 171); തോന്നിയവാസികൾ "wayward" (as the earlier Ma'idah verse tables) beside തോന്നിയവാസം "licentiousness" (as earlier parts); ഗുണദോഷിക്കുക "admonish"; യവന "Yavana (Greek)" (as Al-Baqarah 15 and Ali 'Imran 05). Kept.

## Checked and left as they are

- p. 1348 "(Father, Son, Holy Spirit, thus)" moved after "three persons - three beings -" for English order; no word added. Left.
- p. 1348 "What is intended is ‘one of three’": the quotation marks are the English's (the print has none here, but has them for the next pair); no word added. Left.
- p. 1355 "**كَانُواْ لَا يَتَنَاهَوۡنَ**....." : the print shows the dots beside the Arabic on the Malayalam side; placed after the Arabic, as the sense requires. Left.
- "And … moreover" for ഇല്ല താനും (v. 72, v. 73) and "And X, as for him" for ആകട്ടെ (vv. 74, 75, 80): the same forms as Ma'idah parts 11–12 and Ali 'Imran. Left.
- `part.json` verses "72-81", pages "1346-1357", PDF pages "127-138": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. **ആധാരം** (p. 1348): "support" or "abode, refuge" (same doubt as An-Nisa' part 21). DOUBT marker in the file.
2. **ഒരു വരം** (p. 1353): printed വരം "boon"; rendered as the evident ഒരു തരം "a kind of". DOUBT marker in the file.
3. **Verse numbering**: as parts 01–12 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ത്രിയേകത്വ വാദം | — | claim of Triunity (An-Nisa' 27: ത്രിയേകത്വം "Triunity") |
| ത്രിഭൂതങ്ങൾ | — | three beings |
| മുക്കൂട്ടു ദൈവങ്ങൾ | — | the three-together gods |
| ദിവ്യത്വം / ദൈവത്വം / ദൈവ പുത്രത്വം | — | divine status / divinity / divine sonship |
| ചിത്തം (മനസ്സ്) | — | psyche (mind) |
| വേദപുസ്തക നിഘണ്ടു | — | the Bible Dictionary |
| സുനഹദോസ് (ക്രിസ്തീയ മഹാസഭ) | — | the Synods (great Christian assemblies) |
| പൊളിച്ചെഴുത്ത് | — | rewriting |
| പൗരോഹിത്യ സമ്പ്രദായം | — | priestly system |
| ബന്ധുമിത്രങ്ങൾ | awliya' | kin friends |
| ദുരാചാരം / സദാചാരം | munkar / ma'ruf | evil custom / good custom (as Ali 'Imran 11) |
| ശാശ്വതന്മാർ | khalidun | everlasting ones |
| ഗുണദോഷിക്കുക | — | admonish |
| ധർമസമരം | jihad | righteous struggle (as Ali 'Imran 11) |
