# Check: Al-Ma'idah part 12 (verses 64–71; the book's verses 67–74)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 116–127 (book pp. 1335–1346). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 11 ends on p. 1335 with "… ആ പരാമർശത്തിന്റെ ചുരുക്കം. അല്ലാഹു തുടരുന്നു:-"; directly below it on the same page is the book's panel «67» (وَقَالَتِ ٱلۡيَهُودُ يَدُ ٱللَّهِ مَغۡلُولَةٌ = site 5:64), where this part starts. This part ends on p. 1346 with "… വിവരം സൂറത്തു ബനൂഇസ്‌റാഈലിൽ വരുന്നതാണ്. ان شاء الله"; directly below it is the book's panel «75» (لَقَدۡ كَفَرَ ٱلَّذِينَ قَالُوٓاْ إِنَّ ٱللَّهَ هُوَ ٱلۡمَسِيحُ = site 5:72), the next group. Nothing printed in between is missing.
- **Section heading.** "വിഭാഗം - 10" is printed on p. 1341 directly above the book's panel «70», with no introduction. The file has "### Section – 10" before *[Verse 67]*, as parts 06–11. Right.
- Groups: *[Verse 64]* (book 67: panel pp. 1335–1336, table p. 1336, commentary pp. 1337–1339) | *[Verses 65–66]* (book 68–69: panels and tables pp. 1339–1340, commentary pp. 1340–1341) | *[Verse 67]* (book 70: panel and table p. 1341, commentary p. 1342) | *[Verse 68]* (book 71: panel p. 1342, table and commentary p. 1343) | *[Verse 69]* (book 72: panel and table p. 1343, commentary p. 1344) | *[Verses 70–71]* (book 73–74: panels and tables pp. 1344–1345, commentary pp. 1345–1346). Right.
- Files: `part.json`, `verses.json` (verses 64–71), `words.json` (132 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. Both footnotes are present.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the slips listed under the translator's point 6. Entries printed across a line or page break (വിരുത്ത(പരത്ത-നിവർത്ത)പ്പെട്ട-താണ്, (അ-ങ്ങിനെ), നിന-ക്ക്, തിന്മ-കളെ, സ്വർഗങ്ങ-ളിൽ, പശ്ചാ-ത്താപം, അന്ധ-രായി, പ്രവർത്തിക്കു-ന്നതിനെപ്പറ്റി, സ്വന്ത-ങ്ങൾ, പരീക്ഷണ-ത്തിന്റെ etc.) are joined, as earlier parts. The displaced Arabic chunks in the tables (v. 64 p. 1336; v. 65 p. 1339; v. 66 p. 1340; v. 67 p. 1341; v. 68 p. 1343; v. 69 p. 1343; v. 70 pp. 1344–1345; v. 71 p. 1345) pair clearly with their glosses by meaning; the pairings in the file are right and in Quran order. Every `ar` is byte-exact in its verse and in order (checked by script against `data/quran-uthmani.json`; `npm run check`).
- `[p. N]` markers 1337–1346. P. 1335 holds only the start of panel «67» and p. 1336 only panels and the table (no markers, as part 11's pp. 1326 and 1334). 1337, 1340, 1342, 1343, 1344 and 1345 stand at the first commentary line after the panels or tables; 1338 "the hand of Allah *[p. 1338]* is not bound" (അല്ലാഹുവിന്റെ കൈ / ബന്ധിക്കപ്പെട്ടതല്ല); 1339 at item (3), which opens the page; 1341 "in their *[p. 1341]* worldly life" (അവരുടെ / ഐഹികജീവിതത്തിലും); 1346 "came about *[p. 1346]* in them" (the word ഉണ്ടായി-ത്തീരുകയും is split across the page turn). Right.
- Honorifics: ﷺ printed 9 times (pp. 1338, 1339, 1340, 1341 one each; p. 1342 five: നബി ﷺയോട്, ﷺചെയ്ത, ﷺയുടെ രക്ഷ, ﷺക്കു, ﷺയുടെ ജീവിത). തിരുമേനി (p. 1342) has none and none is added. No (r) or (a). The English has the same count in the same places.
- Quran Arabic in the commentary, all bold and byte-exact (checked by script): يَدُ ٱللَّهِ مَغۡلُولَةٌ (5:64), إِنَّ ٱللَّهَ فَقِيرٞ وَنَحۡنُ أَغۡنِيَآءُ (3:181), غُلَّتۡ أَيۡدِيهِمۡ وَلُعِنُواْ …الخ (5:64), بَلۡ يَدَاهُ مَبۡسُوطَتَانِ (5:64), وَنَبۡلُوكُم بِٱلشَّرِّ وَٱلۡخَيۡرِ فِتۡنَةٗ (21:35), إِنَّ ٱلدِّينَ عِندَ ٱللَّهِ ٱلۡإِسۡلَٰمُ (3:19), وَمَن يَبۡتَغِ غَيۡرَ ٱلۡإِسۡلَٰمِ دِينٗا فَلَن يُقۡبَلَ مِنۡهُ (3:85, with the printed "...."). Hand-typed non-Quran Arabic kept plain as printed: سبنى سبه الله, الماضى, يعنى انشائية دعائية وخبرية, يد الله, وجه الله, بينهم, ان شاء الله.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «67» (وَقَالَتِ ٱلۡيَهُودُ) = 5:64; «68» (وَلَوۡ أَنَّ أَهۡلَ ٱلۡكِتَٰبِ) = 5:65; «69» (وَلَوۡ أَنَّهُمۡ أَقَامُواْ ٱلتَّوۡرَىٰةَ) = 5:66; «70» (يَـٰٓأَيُّهَا ٱلرَّسُولُ بَلِّغۡ) = 5:67; «71» (قُلۡ يَـٰٓأَهۡلَ ٱلۡكِتَٰبِ لَسۡتُمۡ) = 5:68; «72» (إِنَّ ٱلَّذِينَ ءَامَنُواْ وَٱلَّذِينَ هَادُواْ وَٱلصَّـٰبِـُٔونَ) = 5:69; «73» (لَقَدۡ أَخَذۡنَا مِيثَٰقَ بَنِيٓ إِسۡرَـٰٓءِيلَ) = 5:70; «74» (وَحَسِبُوٓاْ أَلَّا تَكُونَ فِتۡنَةٞ) = 5:71; «75» = 5:72 is the next part. Offset 3 throughout; no split in this part.

- Commentary references: p. 1342 "12-ാം വചനത്തിന്റെ വിവരണത്തിൽ" = 5:11 (part 03's check: book «12» يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱذۡكُرُواْ نِعۡمَتَ ٱللَّهِ … إِذۡ هَمَّ قَوۡمٌ أَن يَبۡسُطُوٓاْ إِلَيۡكُمۡ أَيۡدِيَهُمۡ = 5:11, where the attempts on the Prophet's ﷺ life were narrated); p. 1343 "68,69 വചനങ്ങളുടെയും" = 5:65–66 (keeping up the Torah and the Injil), "67-ാം വചനത്തിന്റെയും" = 5:64 (the Quran increasing defiance and unbelief), "50-ാം വചനത്തിന്റെ വിവരണത്തിൽ" = 5:47 (part 09: panel «50» = 5:47, where the Bible and the Torah and Injil were discussed). The new two-verse form "*[TN: the book's verses 68 and 69 are verses 65 and 66 in this site's numbering.]*" follows the standard reference form, with "and" because the print gives the two numbers with a comma (68,69), not as a range; compare part 09's "the book's verses 52–53 are verses 49–50" for a printed range. Al-Baqarah 115, 62, A'raf 96, Nuh 10-12, 3:181 are other surahs. The verses.json TNs (book 67–74) and the group-marker TNs use the forms of parts 01–11. Right.
- For the reviewer: Al-Baqarah part 10's DOUBT about "Su. Ma'idah 72" is answered by this part: the book's Ma'idah verse 72 (panel «72», p. 1343) is site 5:69, the same wording as Al-Baqarah 62. Not changed here.

## Corrections made (before → after)

### Wording

1. `words.json` v. 65 وَٱتَّقَوۡاْ "അവർ സൂക്ഷിക്കുകയും ചെയ്തു": "and they guarded against (evil), too" → "and they guarded". The round-bracket "(evil)" is not printed (round brackets in the English mark the author's own additions), and the same gloss is "and they guarded" in the two earlier parts that have it.
2. p. 1342 "അവിടുന്ന് എത്തിച്ചു തരുകയും": "you have conveyed (to us)" → "you have conveyed to us". "To us" is the word തരുക itself, not a bracketed addition of the author's.

### Punctuation (to keep the meaning)

3. p. 1344 "സത്യവിശ്വാസികൾ-അഥവാ മുസ്‌ലിംകൾ, യഹൂദികൾ, സ്വാബിഉകൾ, ക്രിസ്ത്യാനികൾ എന്നിങ്ങനെ …": "True believers - that is, Muslims, Jews, Sabi'us, Christians: …" → "True believers - that is, Muslims -, Jews, Sabi'us, Christians: …". "അഥവാ മുസ്‌ലിംകൾ" explains only "true believers" (the verse's ٱلَّذِينَ ءَامَنُواْ); the four are the four communities of the verse. The print has no closing dash, and without one the English read as if Jews, Sabi'us and Christians were also called "true believers". No word was added.

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **"The hand of Allah is bound" (v. 64, pp. 1337–1338).** The phrase is an idiom for miserliness, not literal; the curse sentence may be a prayer or a report (footnotes (*) and (**)); the reply: "the hand of Allah is not bound; that is, He is not a miser …"; the reference to the two ways of the predecessors and successors on يد الله and وجه الله and the prohibition of interpretations that make Allah resemble creatures (Al-Baqarah 115). Right.
- **The four matters about the Jews (pp. 1338–1339)**, including "thirty years ago" (മുപ്പതുകൊല്ലം മുമ്പ്) and "a few decades ago" (അൽപം ദശാബ്ദങ്ങൾക്ക് മുമ്പ്) as printed, "a time when factional quarrel … had gone will not be seen", and concord "only" in the name of Israelite blood, the Jewish name and hostility to Muslims. Right.
- **Prosperity is no proof of right guidance (p. 1340)**: "there is no way to reckon that all those … will be ones who have steadfastness in right guidance", trial "not only through evil - through good too". Right.
- **v. 67 (p. 1342)**: the duty to convey everything; the Hajjat al-Wida' sermon (Muslim), the stopping of the guard after the verse came down "in some hadiths". Right.
- **v. 69 (p. 1344)**: community names give no monopoly of salvation; this is realised "only in the real true believers"; the "no-religion religion" theory rejected; 3:19, 3:85. Right.
- **vv. 70–71 (pp. 1345–1346)**: "it is not possible to say for certain which of them are those two stages"; the Nebuchadnezzar account is given as "Perhaps - as some commentators say -". Right.

## Points the translator asked about

1. **Reference TNs**: book 12 = 11, 67 = 64, 68 and 69 = 65 and 66, 50 = 47 confirmed; the two-verse wording fits (see above).
2. **p. 1339 item (4)**: the print has no full stop between "… ശ്രമിക്കുന്നുവെന്ന്" (the statement, closing like items (1)–(3) with -എന്ന്) and "നബി ﷺയുടെ കാലത്തും …" (a new question ending "…ഉണ്ടോ?"). The stop is evidently missing; splitting into statement + question is right. Kept.
3. **Hand-typed Quran words** 21:35 (p. 1340, unvowelled, no reference printed and none added), 3:19 and 3:85 (p. 1344): the printed words equal the verse spans (spelling and vowel marks only), so the data-file form in bold stands, as in Al-Baqarah practice; byte-exact. The "...." after 3:85 is kept as printed.
4. **`ar` and bold quotations**: byte-exact; table pairings in v. 64 and v. 71 confirmed on the images (e.g. مَغۡلُولَةٌ with "ബന്ധിക്കപ്പെട്ടതാണ്, കൂടുക്കപ്പെട്ടതാണ്" at the line turn; وَٱللَّهُ / بَصِيرُۢ / بِمَا يَعۡمَلُونَ in v. 71's last line read right to left).
5. **(و جه الله)** p. 1338: the gap is a typesetting space inside the word; وجه الله is right.
6. **Mirrored slips without TN**: കൂടുക്കപ്പെട്ടതാണ് (v. 64 table), അതിരു കവിച്ചൽ (v. 64 table), യാഥാസ്ഥികന്മാർ and എനി (p. 1338), എനി (p. 1342), the closing ’ after "ഏർപ്പെടുത്തിയിരിക്കുന്നുവെന്ന്’." (p. 1338) and the straight 'അല്ലാഹുവേ…' (p. 1342): all as printed, rendered by sense, as parts 05–11. The panel wording അവതരിക്കപ്പെട്ടിട്ടുള്ളത് (v. 64, p. 1336) beside അവതരിപ്പിക്കപ്പെട്ടിട്ടുള്ളത് (v. 68, p. 1342) is as printed in each panel; both "sent down". Kept.
7. **Footnotes** (*) and (**): both markers are in the paragraph that runs from p. 1337 to p. 1338; the notes stand after that paragraph, as TRANSLATING.md 4.1 requires. Kept.
8. **Page markers and ﷺ**: confirmed (see above).
9. **Renderings**: see New terms. ‘സ്വാബിഉ’കൾ is printed in quotation marks as the Arabic word with a Malayalam plural (Al-Baqarah 10 has unquoted സ്വാബീകൾ "Sabians"); the transliteration "‘Sabi'u’s" / "Sabi'us" follows the author's own form and is left for the reviewer. ഈർഷ്യത "spite" in وَٱلۡبَغۡضَآءَ "and hatred, and spite" is the same as Al-Ma'idah part 03's identical gloss for 5:14 (Al-Baqarah has "resentment" in a different pairing). ദൗത്യം "mission", പ്രബോധനം "preaching", ശിക്ഷാ നടപടി "punitive action", തോന്നിയവാസം "licentiousness", കുത്തകാവകാശം "monopoly right", ബൈത്തുൽ മുക്വദ്ദസ് "Bait al-Muqaddas", ബുഖ്ത്തുനസ്സർ (നെബുഖേദ് നേസർ) "Bukhtunassar (Nebuchadnezzar)" all match earlier parts. Kept.

## Checked and left as they are

- v. 64 "‘The hand of Allah is (tied up) bound’ – thus!-" (എന്ന്!-): left.
- p. 1338 "‘the Jews among themselves’, and ‘between the Jews and the Christians’": the quotation marks are the English's for the two readings; no word added. Left.
- p. 1338 "– such and so on is the purport": the dash before "such" is the English's; no word added. Left.
- `part.json` verses "64-71", pages "1335-1346", PDF pages "116-127": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. **Verse numbering**: as parts 01–11 (site numbering with TNs); offset 3, no split in this part.
2. **‘Sabi'u’s / Sabi'us** (v. 69 and p. 1344) against Al-Baqarah's "Sabians": a rendering choice for the reviewer.

No DOUBT markers in the files.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ‘സ്വാബിഉ’കൾ / സ്വാബിഉകൾ | al-sabi'un | ‘Sabi'u’s / Sabi'us (Al-Baqarah 10: സ്വാബീകൾ "Sabians") |
| മതമില്ലാ മതക്കാർ | — | people of the no-religion religion |
| ദൗത്യം / ദൗത്യനിർവ്വഹണം | risalah | mission / carrying out the mission |
| പ്രബോധനം ചെയ്യുക | balligh | preach (as Ali 'Imran 02) |
| ശിക്ഷാ നടപടി | — | punitive action (as earlier parts) |
| തോന്നിയവാസം | — | licentiousness (as earlier parts) |
| ബുഖ്ത്തുനസ്സർ (നെബുഖേദ് നേസർ) | Bukhtunassar | Bukhtunassar (Nebuchadnezzar) (as Al-Baqarah 44) |
| ലേവ്യാ പുസ്തകം / ആവർത്തന പുസ്തകം / യഹോവ | — | the book of Leviticus / the book of Deuteronomy / Jehovah |
| ഹജ്ജത്തുൽ വിദാഅ് | Hajjat al-Wida' | the Hajjat al-Wida' |
| യാഥാസ്ഥികന്മാർ (for യാഥാസ്ഥിതികന്മാർ) | — | conservatives |
| സൂക്ഷ്മത പാലിക്കുക | ittaqa | observe caution |
