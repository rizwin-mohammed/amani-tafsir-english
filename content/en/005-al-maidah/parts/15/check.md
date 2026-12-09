# Check: Al-Ma'idah part 15 (verses 90–95; the book's verses 93–98)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 147–156 (book pp. 1366–1375). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. Spots re-read at 300 dpi: the quotations of Al-Baqarah 219 and An-Nisa' 43 (p. 1367), the quotation of 5:93 (p. 1369) and the hand-typed name عبد الله بن عوف الاشبح رضـ (p. 1369).
- **Boundaries.** Part 14 ends on p. 1366 with "… നിങ്ങൾ കാത്തുസൂക്ഷിക്കുവിൻ (وَاحْفَظُوا أَيْمَانَكُمْ) എന്ന വാക്യം."; directly below it are the book's panels «93»–«94» (site 5:90–91), where this part starts. This part ends on p. 1375 with "… കൽപിച്ചുകൂട്ടി ചെയ്തവർ മാത്രമേ അല്ലാഹുവിങ്കൽ കുറ്റക്കാരാവുകയുള്ളൂവെന്നതിൽ സംശയമില്ല." (printed with ളള); directly below it is the book's panel «99» (أُحِلَّ لَكُمۡ صَيۡدُ ٱلۡبَحۡرِ = site 5:96), the next group. Nothing printed in between is missing.
- **Section heading.** "വിഭാഗം - 13" is printed at the top of p. 1372, with no introduction, directly above panel «97». The file has "### Section – 13" after the commentary on the book's 95–96 and before *[Verse 94]*. Right.
- Groups: *[Verses 90–91]* (book 93–94: panels and start of table p. 1366, table and commentary p. 1367, commentary pp. 1368–1370 with a footnote on p. 1368) | *[Verses 92–93]* (book 95–96: panels p. 1370, table and commentary p. 1371) | Section 13 | *[Verse 94]* (book 97: panel, table and commentary p. 1372, commentary p. 1373) | *[Verse 95]* (book 98: panel pp. 1373–1374, table and commentary p. 1374, commentary p. 1375). Right.
- Files: `part.json`, `verses.json` (verses 90–95), `words.json` (101 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote is present.
- `verses.json` and every `words.json` gloss match the images in the printed order. The printed ളള (e.g. കുറ്റക്കാരാവുകയുളളൂ, കാട്ടുപശുപോലെയുളളവ) occurs only in the commentary, which has no `ml`; no ളള occurs in `ml` anywhere in Ma'idah (as parts 01–14, ളള → ള്ള).
- `[p. N]` markers 1367–1375. P. 1366 holds only the end of part 14, the panels and the start of the table (no marker, as part 14's pp. 1357, 1358, 1364). 1367, 1371, 1372 and 1374 stand at the first commentary line after the panels/tables; 1370 at the paragraph that opens the page; 1368 "that begins thus, … *[p. 1368]* came down" (തുട / ങ്ങുന്ന … അവതരിക്കുകയും); 1369 "some people said: *[p. 1369]* ‘So-and-so" (പറയുകയുണ്ടായി: / ‘ഇന്ന ആളും); 1373 "the truly God-fearing *[p. 1373]* people" (ഭയഭക്തന്മാരായ / ആളുകൾ); 1375 "two *[p. 1375]* just men" (രണ്ടു / നീതിമാന്മാരുടെ). Right.
- Honorifics: ﷺ printed 11 times (p. 1369 ×6: റസൂൽ ﷺ, നബി ﷺ പറഞ്ഞതായി, നബി ﷺയുടെ മിമ്പറിൽ, നബി ﷺയുടെ അടുക്കൽ, നബി ﷺ പലതും, നബി ﷺയോട്; p. 1370 ×3; p. 1373 ×1; p. 1375 ×1); തിരുമേനി alone (×2 p. 1369, ×1 p. 1370) "the noble one", none added. (r) 16 times (p. 1368 ×6 including the footnote, p. 1369 ×4, p. 1370 ×4, p. 1371 ×1, p. 1373 ×1). The English has the same counts in the same places (checked by script). The Arabic رضـ after the hand-typed name stays in the Arabic.
- Quran Arabic in the commentary, all bold and byte-exact (checked by script): يَسۡـَٔلُونَكَ عَنِ ٱلۡخَمۡرِ وَٱلۡمَيۡسِرِ (2:219), لَا تَقۡرَبُواْ ٱلصَّلَوٰةَ وَأَنتُمۡ سُكَٰرَىٰ (4:43), فَهَلۡ أَنتُم مُّنتَهُونَ (5:91), لَيۡسَ عَلَى ٱلَّذِينَ ءَامَنُواْ and إِذَا مَا ٱتَّقَواْ وَّءَامَنُواْ وَعَمِلُواْ (5:93). Hand-typed non-Quran Arabic kept plain as printed: الخمر, الميسر, انصاب (×2), نصب, ازلام, انتهينا انتهينا, خمر, فضيخ, عبد الله بن عوف الاشبح رضـ, حد, تعزير. Every `ar` in `words.json` is in its verse, in order (checked by script, pause marks left out as parts 12–14), and pairs with the right gloss.
- **Dots with the Arabic quotations.** At 300 dpi, the printed dots of 2:219 ("സൂ:അൽബക്വറഃയിലെ …. يَسۡـَٔلُونَكَ"), 4:43 ("സൂ: നിസാഇലെ … لَا تَقۡرَبُواْ") and 5:93 ("സംബന്ധിച്ച്…لَيۡسَ") stand on the left of the Arabic, beside its last word (وَٱلۡمَيۡسِرِ, سُكَٰرَىٰ, ءَامَنُواْ); in the right-to-left Arabic they close the quotation. The English puts them after the Arabic, as part 14 did with 5:83. Right.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «93» (يَـٰٓأَيُّهَا … إِنَّمَا ٱلۡخَمۡرُ) = 5:90; «94» (إِنَّمَا يُرِيدُ ٱلشَّيۡطَٰنُ) = 5:91; «95» (وَأَطِيعُواْ ٱللَّهَ) = 5:92; «96» (لَيۡسَ عَلَى ٱلَّذِينَ) = 5:93; «97» (لَيَبۡلُوَنَّكُمُ ٱللَّهُ) = 5:94; «98» (لَا تَقۡتُلُواْ ٱلصَّيۡدَ) = 5:95; «99» (أُحِلَّ لَكُمۡ صَيۡدُ ٱلۡبَحۡرِ) = 5:96. Offset 3 throughout; no split in this part.

- Commentary references by the book's number: "4-ാം വചനം" (pp. 1367, 1368) = site 3 (5:3 has ٱلنُّصُبِ and بِٱلۡأَزۡلَٰمِ); "(അടുത്ത 96-ാമത്തെ)" (p. 1369) = 93; "2 ഉം 3 ഉം വചനങ്ങളിൽ" (p. 1374) = the rest of site verse 1 (غَيۡرَ مُحِلِّي ٱلصَّيۡدِ وَأَنتُمۡ حُرُمٌ, which the book prints as its verse 2, see part 01) and site verse 2 (وَإِذَا حَلَلۡتُمۡ فَٱصۡطَادُواْ). Al-Baqarah 219 and An-Nisa' 43 are other surahs. See correction 4.

## Corrections made (before → after)

### Meaning and order

1. p. 1367: "It has been explained in the commentary on the 4th verse of this surah … too that the word انصاب (altars) is the plural of نصب (nusub), that what is meant by it is the stones …" → "The word انصاب (altars) is the plural of نصب (nusub). It has been explained in the commentary on the 4th verse of this surah … too that what is meant by it is the stones …". The print ends a sentence after ബഹുവചനമാണ്; the plural statement is the author's own, not part of what the v. 4 commentary is said to have explained (the following എന്നും … എന്നും … വിവരിച്ചിട്ടുണ്ട് covers only the two meanings).
2. p. 1371: "that the Rasul has no responsibility other than conveying the messages of Allah to the people - making them obey -," → "that, other than conveying the messages of Allah to the people, the Rasul has no responsibility - making them obey -,". The printed എത്തിച്ചുകൊടുക്കുകയല്ലാതെ-അവരെ അനുസരിപ്പിക്കുക-റസൂലിനു ചുമതലയില്ലെന്നും says that making them obey is not the Rasul's responsibility; the English order made "making them obey" read as part of the conveying.
3. v. 95 panel (`verses.json`): "(Something like it) in the way two just men from among you pronounce judgement about it;" → "In the way two just men from among you pronounce judgement about it (something like it);". The bracket (അതുപോലെയുള്ളത്) is printed after കൽപിക്കുന്നവിധം; put back in the printed order.

### Notes

4. p. 1374: *[TN: the book's verses 2 and 3 are verses 1 and 2 in this site's numbering.]* → *[TN: in this site's numbering the book's verse 2 is the rest of verse 1, and the book's verse 3 is verse 2.]* The book splits site verse 1 into its verses 1 and 2 (part 01: "the book prints this group as verse 2; in this site's numbering it is the rest of verse 1"); the old TN made the book's verse 2 the whole of site verse 1.
5. p. 1369: added after the hand-typed name *[TN: the Arabic prints الاشبح; the Malayalam name before it is അശജ്ജ് (Ashajj), that is, الاشج.]* At 300 dpi the print is clearly الاشبح (sin-shin, ba, ha), which contradicts the Malayalam അശജ്ജ് printed directly before it; the Arabic is kept as printed, with a TN in the form already used ("the Arabic prints بقطهعن; the Malayalam rendering that follows has قطعهن").

### Word table

6. v. 94, يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ = വിശ്വസിച്ചവരേ: "who have believed" → "O you who have believed". The printed gloss lacks ഹേ, but വിശ്വസിച്ചവരേ is itself vocative; every earlier part (Al-Baqarah 16, 24, 46; Ali 'Imran 10, 11, 13, 21; An-Nisa' 12, 15, 23; Al-Ma'idah 07, 10) renders this same bare gloss "O you who have believed".

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **Liquor and gambling (pp. 1367–1370).** الخمر all drinks that produce intoxication; الميسر includes wagers, raffles and the like earning wealth "through an easy way - merely as a matter of luck -" and all games of dice. Three stages: 2:219 (a big offence, some benefits, the side of offence stands out; Allah "discouraged them"), 4:43 ("a partial prohibition"), 5:3 (what was slaughtered at altars and seeking luck by arrow-shafts made forbidden), and this verse (the four "strictly prohibited"). "What some people are in the habit of supposing, that only gamblings fixing some reward will be subject to the prohibition, is not right": the negative is right. Hadd and ta'zir: "A special punishment law (حد) … has not been established by the Quran or otherwise. But … some fitting punishment (تعزير) must be given according to the discretion of the ruler." Forty lashes in the Prophet's ﷺ time (Bu. Mu); the same under Abu Bakr (r) and in the early periods of 'Umar's (r) khilafah; afterwards, when drinking increased, 'Umar (r) "eighty lashes each" (Bu.). Right.
- **Hadiths (pp. 1368–1370).** Anas (r) in Abu Talhah's (r) house; the man's news; "pour away"; liquor of dates; the question about those killed in battle and the descent of the 96th (site 93rd) verse. Ibn 'Umar's nine cursed ones, in the printed order. "Everything that produces intoxication is liquor; all that produces intoxication is haram"; dying without repentance, "he will not drink it in the Hereafter (in Paradise)". 'Umar's (r) five sources and "everything that covers up the intellect". 'Abd al-Qais deputation, Ashajj's request and the reply; Tariq ibn Suwaid: "That is not medicine; but it is disease." Right.
- **Hunting in ihram (pp. 1372–1375).** No hunting or taking part in hunting from entering Hajj or 'Umrah until it ends, accepted "in the Jahiliyyah and in Islam"; harmful creatures (biting dog, snake and the like) may be killed anywhere, so the prohibition is about creatures other than those; the comparable animal among goats, cows and camels, judged by "two just men who are true believers"; ostrich = camel, wild-cow-like = cow, deer = goat; the animal taken to the surroundings of the Ka'bah and sacrificed there, "otherwise" its price in food for the poor, or fasting "as many in number as the number of poor people whose food that price will come to"; what was done before the command pardoned, repeaters severely punished; outwardly only the deliberate hunter makes atonement, but from the practice of the Prophet ﷺ and the Sahabis atonement was given "even when done by mistake"; "only those who did it deliberately will be guilty before Allah". Right.
- **v. 95 panel and table.** "In case anyone among you kills it deliberately, a recompense [atonement] from the cattle, equal to what they killed, is required"; "Or an atonement - that is, (giving) food to poor people - or fasting equivalent to that [one of the two is required]"; "In case anyone repeats it (henceforth), Allah will also take punitive action against him." Right.

## Points the translator asked about

1. **Legal rulings**: right (see above).
2. **DOUBT p. 1371 ആദ്യത്തെതിനു മുമ്പ്**: confirmed on the image (ആദ്യത്തെതിനു മുമ്പ് അവ ഉപയോഗിച്ചവർക്ക്). The DOUBT's wording is accurate and the English follows the print ("before the first"). With correction 2 the sentence still reads as printed: everything listed is "informed in the second verse". Kept.
3. **Verse-reference TNs**: 4 = 3 (×2) and 96 = 93 right; 2 and 3 corrected for the split (correction 4).
4. **Dots after the Arabic**: right (see "Dots" above).
5. **Arabic**: all bold quotations and every `ar` byte-exact and correctly paired; pause marks left out of `ar` as parts 12–14.
6. **الاشبح / അശജ്ജ്**: TN added (correction 5). The English name "Ashajj" follows the Malayalam.
7. **Slips and punctuation**: കള്ള് കുടിക്കു അറബികളിൽ (p. 1367) rendered by sense ("drinking liquor"), no TN, as earlier parts' minor slips. No unclosed bracket remains in any `ml` or `en` of this part (checked by script; the v. 91 table's തടയു(തടുക്കു)വാനും is closed on the image). The v. 92 panel has no stop after ചെയ്യുവിൻ before എനി, and the v. 95 panel none after കൊല്ലരുത്; the English splits with a full stop, as parts 12 and 14 did; `ml` as printed. Kept.
8. **Footnote and page markers, honorifics**: the footnote marker (\*) after "in the house of Abu Talhah (r)" is where it is printed (വീട്ടിൽ (\*)); the note stands after the paragraph that ends "(A; Bu; Mu.)", the end of the hadith that begins on p. 1368, as part 14 put its footnotes after their paragraphs. Markers and honorifics confirmed (see above).
9. **Renderings**: liquor (കള്ള്), gambling (ചൂതാട്ടം), wagers, raffles, lotteries (Al-Baqarah 46), altars, arrow-shafts (Ali 'Imran 04, Ma'idah 02), "licentiousness" for തോന്നിയവാസം (part 09), "the minbar (the pulpit)" (as earlier parts), "deputation" (Ali 'Imran parts on the Najran deputation), "atonement" for പ്രായശ്ചിത്തം (parts 09, 14), "punitive (retributive) action" (part 09). Consistent. Kept.

## Checked and left as they are

- "Allah has pardoned it for us" (p. 1375) for മാപ്പാക്കിത്തന്നിട്ടുണ്ട്: തന്നു is the "giving to us" auxiliary; left.
- "you may drink this much" (p. 1369) for താൻ ഇത്രത്തോളം കുടിച്ചേക്കും. Left.
- "both … and" for the ഉം … ഉം of v. 91. Left.
- `part.json` verses "90-95", pages "1366-1375", PDF pages "147-156": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. **ആദ്യത്തെതിനു മുമ്പ്** (p. 1371): "before the first" as printed, or a slip for ആദ്യത്തേതിൽ "in the first (verse)". DOUBT marker in the file.
2. **الاشبح** (p. 1369): printed Arabic against the Malayalam അശജ്ജ്; TN in the file.
3. **Verse numbering**: as parts 01–14 (site numbering with TNs); offset 3, no split in this part; the reference to the book's verses 2 and 3 crosses the split at site verse 1.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| കള്ള് / മദ്യം | khamr | liquor / alcohol |
| ചൂതാട്ടം / ചൂതുകളി | maisir | gambling / games of dice |
| പന്തയം / ഷോടതി / ഭാഗ്യക്കുറി | — | wager / raffle / lottery |
| ബലിപീഠം | ansab | altar |
| പ്രതിഷ്ഠ | — | installed image |
| അമ്പുകോലുകൾ | azlam | arrow-shafts |
| മ്ലേച്ഛം | rijs | filth |
| വിരമിക്കുക | intaha | desist |
| ശിക്ഷാ നിയമം (حد) | hadd | punishment law |
| തക്കതായ ശിക്ഷ (تعزير) | ta'zir | fitting punishment |
| മിമ്പർ (പ്രസംഗ പീഠം) | minbar | the minbar (the pulpit) |
| നിവേദക സംഘം | wafd | deputation |
| വേട്ട(യാടിപ്പിടിക്കപ്പെടുന്ന) ജന്തു | sayd | hunt(ed-and-caught) animal |
| ഉപദ്രവ ജീവികൾ | — | harmful creatures |
| കർമശാസ്ത്ര ഗ്രന്ഥങ്ങൾ | — | books of jurisprudence |
