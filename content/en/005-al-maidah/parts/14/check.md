# Check: Al-Ma'idah part 14 (verses 82–89; the book's verses 85–92)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 138–147 (book pp. 1357–1366). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. Spots re-read at 300 and 600 dpi: p. 1362 "… പറഞ്ഞിരിക്കുന്നുവല്ലോ’(\*) അതായത്" and the hand-typed قِسِيسُون / رُهْبَان.
- **Boundaries.** Part 13 ends on p. 1357 with "… സത്യവിശ്വാസത്തിൽ ഏറ്റവും ദുർബ്ബലമായതത്രെ അത്’ (മു)."; directly below it is the book's panel «85» (۞ لَتَجِدَنَّ أَشَدَّ ٱلنَّاسِ عَدَٰوَةٗ = site 5:82), where this part starts. This part ends on p. 1366 with "… നിങ്ങൾ കാത്തുസൂക്ഷിക്കുവിൻ (وَاحْفَظُوا أَيْمَانَكُمْ) എന്ന വാക്യം."; directly below it are the book's panels «93»–«94» (site 5:90–91), the next group, whose commentary runs on past p. 1366. Nothing printed in between is missing.
- **Juz' heading.** "ജുസ്ഉ് - 7" is printed at the top of p. 1358 (the running head changes from ഭാഗം 6 to ഭാഗം 7). The book's group 85–89 has already begun on p. 1357 (panel «85» and its word table), so the heading stands inside the group, after the v. 85 table and directly above panel «86». In every earlier part (Al-Baqarah 22 and 42, Ali 'Imran 09, An-Nisa' 06 and 24) the heading stood between groups and was placed before the next group marker. Here the only place in the files is also before *[Verses 82–86]*, as the translator did; a TN was added saying where the book prints it (correction 2), so the page does not suggest that Juz' 7 begins at verse 82.
- **Section heading.** "വിഭാഗം - 12" with its one-line introduction ("വേദക്കാരെക്കുറിച്ചും … അല്ലാഹു പറയുന്നു:-") is printed on p. 1362 after the end of the commentary on the book's 85–89 and directly above panel «90». The file has "### Section – 12" and the introduction before *[Verses 87–88]*, as An-Nisa' part 24 (Section 22). Right.
- Groups: *[Verses 82–86]* (book 85–89: panel «85» and table p. 1357, panels «86»–«89» p. 1358, table and commentary p. 1359, commentary pp. 1360–1362 with footnotes pp. 1360 and 1362) | Section 12 heading and introduction (p. 1362) | *[Verses 87–88]* (book 90–91: panels p. 1362, table and commentary p. 1363) | *[Verse 89]* (book 92: panel and table p. 1364, table and commentary p. 1365, commentary p. 1366). Right.
- Files: `part.json`, `verses.json` (verses 82–89), `words.json` (112 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. Both footnotes are present.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the quirks listed below.
- `[p. N]` markers 1359–1363, 1365, 1366. P. 1357 holds only the end of part 13, panel «85» and its table, p. 1358 only the Juz' heading, panels and the start of the table, p. 1364 only panel «92» and the start of its table (no markers, as part 13's pp. 1346, 1347, 1354). 1359, 1363 and 1365 stand at the first commentary line after the tables; 1361 at the paragraph that opens the page; 1360 "the words of Allah, *[p. 1360]* shedding tears" (കേട്ടാൽ / കണ്ണുനീരൊഴുക്കിക്കൊണ്ട്); 1362 "thus, too, *[p. 1362]* Allah has said" (എന്നുകൂടി / അല്ലാഹു); 1366 "ordinarily being *[p. 1366]* used" (ഉപയോഗിക്കപ്പെട്ടു / വരുന്ന). Right.
- Honorifics: ﷺ printed 5 times (p. 1360: നബി തിരുമേനി ﷺ and നബി ﷺ ×3; p. 1363: നബി തിരുമേനി ﷺ); തിരുമേനി alone (×3, p. 1360) "the noble one", with none added, as earlier parts. (r) 6 times (p. 1360: Ja'far ibn Abi Talib, Mariyat al-Qibtiyyah, 'Adiyy ibn Hatim, 'Abdullah ibn Salam; p. 1361: Baidawi, after "Ibn Kathir, Baidawi", and Ibn Taimiyyah); (a) 2 times (p. 1360: 'Isa, Maryam). The English has the same counts in the same places (checked by script).
- Quran Arabic in the commentary, all bold and byte-exact (checked by script): نَصَٰرَىٰ and ٱلَّذِينَ قَالُوٓاْ إِنَّا نَصَٰرَىٰ (5:82), وَإِذَا سَمِعُواْ مَآ أُنزِلَ إِلَى ٱلرَّسُولِ with the printed "..." (5:83), وَٱحۡفَظُوٓاْ أَيۡمَٰنَكُمۡ (5:89). Hand-typed non-Quran Arabic kept plain as printed: قِسِيسُون, رُهْبَان (lexical forms, not the verse's قِسِّيسِينَ وَرُهۡبَانٗا), اللغو, كفارة, and the Arabic-only footnote on p. 1362 (letter for letter as printed). Every `ar` in `words.json` is in its verse, in order (checked by script), and pairs with the right gloss.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «85» (۞ لَتَجِدَنَّ أَشَدَّ ٱلنَّاسِ) = 5:82; «86» (وَإِذَا سَمِعُواْ) = 5:83; «87» (وَمَا لَنَا لَا نُؤۡمِنُ) = 5:84; «88» (فَأَثَٰبَهُمُ ٱللَّهُ) = 5:85; «89» (وَٱلَّذِينَ كَفَرُواْ وَكَذَّبُواْ) = 5:86; «90» (لَا تُحَرِّمُواْ طَيِّبَٰتِ) = 5:87; «91» (وَكُلُواْ مِمَّا رَزَقَكُمُ) = 5:88; «92» (لَا يُؤَاخِذُكُمُ ٱللَّهُ بِٱللَّغۡوِ) = 5:89. Offset 3 throughout; no split in this part.

- Commentary references by the book's number: "15-ാം വചനത്തിന്റെ" (p. 1359) = site 14 (5:14 has ٱلَّذِينَ قَالُوٓاْ إِنَّا نَصَٰرَىٰٓ, the usage referred to; as part 09's log, 15 = 14); "85-ാം വചനം" (p. 1361) = 82; "(86-ാം)" (p. 1361) = 83. Each has the TN in the form of parts 01–13. Al-Baqarah 168, 224, 225 are another surah. Right.

## Corrections made (before → after)

### Arabic

1. p. 1362, the word paragraph: "قِسِّيسُون (qissisun)" → "قِسِيسُون (qissisun)". At 600 dpi the print has a kasra under the qaf and under the first sin and no shadda (the text layer agrees); hand-typed Arabic is transcribed as printed. The transliteration (qissisun) follows the author's ക്വിസ്സീസൂൻ and is kept.

### Markers

2. `commentary.md`, below "### Juz' – 7": added *[TN: the book prints this heading after the word meanings of its verse 85 (verse 82 in this site's numbering), directly above its verse 86 (verse 83).]* The heading stands inside the group in the book (see "Juz' heading" above). The TN only says where it is printed.

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **v. 89 panel and table (pp. 1364–1365)**: "will not seize you on account of the vain word in your oaths" / "will seize you on account of your confirming oaths (deliberately)"; the atonement "giving food to ten poor people from the middle level of what you are in the habit of giving your household to eat; or (giving) clothing to them; or freeing a slave"; "if anyone does not get (any of that), fasting of three days"; the bracket [for having broken it] and "oath(-breaking)s" as printed. Right.
- **Legal ruling (pp. 1365–1366)**: no action over oaths that come out without intent "in case they are not kept"; keeping oaths stated firmly with intention "is obligatory", otherwise Allah "will take action" (punishable); a person who swears to do or not do something must fulfil it, "but, in case an obstacle to some good deed arises on account of that oath, it is necessary to turn back from it, giving atonement"; whoever breaks an oath "for whatever reason it be" must give atonement; the three choices (food to ten poor people, clothing to ten poor people, freeing a slave); "although … some said first are lighter than what was said afterwards, only any one of the three is obligatory"; "if none is possible, fasting three days becomes obligatory"; the food from the middle level the families are given, "the foodstuff that is ordinarily being used among the general public in the respective places"; the quantity, and which clothes "or how much", "has not been stated here", hence difference of opinion; giving more and in full measure "the most excellent". Who does what, every negative, condition and number are right.
- **The last sentence (p. 1366)**: the four parts of the command (swearing only when a situation of urgent necessity arises; not swearing so as to cause some evil or so that an obstacle to good may arise; after swearing, keeping it strictly without neglecting it; if broken, fulfilling the atonement immediately) are all present in the printed order, and "a command in which all these are included" is the printed എന്നിവയെല്ലാം ഉൾപ്പെടുന്ന ഒരു കല്പന. The English puts the subject (the sentence "guard your oaths") first and the list after a colon; nothing is added or lost. Kept.
- **Ibn Taimiyyah (pp. 1361–1362)**: "This is not any praise concerning them"; "From that verse there is no evidence for that"; the verse becomes a witness to their truthfulness "only if" they understand the truth and their mistakes and shed tears; "Such people will also … leave the Christian religion and become Muslims". Right.
- **History (p. 1360) and the footnote**: hijrah to Habsha; Najjashi honoured them and accepted Islam; the janazah prayer on news through wahy; Heraclius' inclination and drawing back "out of fear that … the royal power might be lost"; Muqauqis' gifts; Mariyat al-Qibtiyyah (r); countries keeping peace while paying tribute "did not venture on any war"; from the Jews "only 'Abdullah ibn Salam (r) and very few individuals". The footnote: the dynasty "for thousands of years", "in its last periods showed enmity and partiality", "two or three years before writing this", the last king deposed. Right.
- **vv. 87–88 commentary (p. 1363)**: the two prohibitions (making lawful good things forbidden for oneself; overstepping the bounds in using them); "ingratitude towards His favour" / "wrongdoing and injustice"; the hadith with "Those who have dislike for my practice are not of my company". Right.

## Points the translator asked about

1. **Juz' heading**: see above and correction 2.
2. **Section 12 heading and introduction**: placement right (see above). The slip അഭീമുഖീകരിച്ചു (for അഭിമുഖീകരിച്ചു, beside the correct form in the same sentence) rendered by sense, no TN. Kept.
3. **Printing quirks kept / slips rendered by sense**, all confirmed on the images: the v. 82 table's "(കാണും-നിനക്കനുഭവപ്പെടും" never closed (mirrored in `ml`; the English bracket likewise); കണ്ണൂകൾ in panel «86» (mirrored in `ml`); the opening ‘ before ഞങ്ങളുടെ റബ്ബേ never closed (v. 83, mirrored); Ibn Taimiyyah's first quotation (‘അല്ലാഹുവിന്റെയും …) never closed; കണ്ണൂനീരൊഴുക്കി and കാണിക്കുകയം (p. 1360), സ്ഥിഗതി (p. 1361) and എനി (for ഇനി, v. 89 panel and table, mirrored in `ml`, "Now") rendered by sense without TN, as earlier parts' minor slips. Kept.
4. **Punctuation**: the two stray stops on p. 1363 (പാലിക്കാതിരിക്കുന്നതും. അനുവദിക്കപ്പെടാത്ത … and … കൂട്ടത്തിൽപെട്ടവരല്ല’. എന്നിങ്ങിനെ) joined in the English, as parts 09 and 11. The v. 89 panel has no stop after "(വേണ്ടത്)" before "അത്, നിങ്ങൾ ശപഥം …"; the English splits with a full stop, as part 12's p. 1339; `ml` as printed. P. 1362 "വല്ലോ’(\*) അതായത്" has no stop either (confirmed at 300 dpi); the English stop after (\*) is English punctuation. The semicolon in "I marry women; this is my practice" for the printed comma is English punctuation in a run of comma-joined clauses. All kept.
5. **Arabic**: bold Quran quotations byte-exact; hand-typed Arabic plain; one hand-typed form corrected (correction 1). All `ar` byte-exact and paired.
6. **Legal ruling v. 89**: right (see above).
7. **Last sentence**: faithful (see above).
8. **Haile Selassie** for ഹെയ്ലീസലാസീ: the printed name is clear and the person certain (the last Ethiopian emperor, deposed 1974); the standard English spelling is right, with no DOUBT. Kept.
9. **Honorifics and page markers**: confirmed (see above).
10. **v. 86 = 5:10**: the panel differs from part 04's v. 10 only where the print differs (here ജ്വലിക്കുന്ന നരകത്തിന്റെ, there ജ്വലിക്കുന്ന അഗ്നിയുടെ [നരകത്തിന്റെ]); the English follows part 04's wording ("those people are the people of the blazing …", ‘ayat’ [evidence]s). Kept.
11. **Verse-reference TNs**: 15 = 14, 85 = 82, 86 = 83 verified (see above).
12. **New terms**: consistent with earlier parts: ‘Nasrani’s / Nasranis (Al-Baqarah 10–21, Ma'idah 04, 05, 10), padres (Ali 'Imran 05, 07), the noble one for തിരുമേനി alone, "atonement" for പ്രായശ്ചിത്തം (part 09), "seize" for പിടികൂടുക. Kept.

## Checked and left as they are

- p. 1361 "(**وَإِذَا سَمِعُواْ …**...) - thus, too," : the dash before "thus, too" is English punctuation for എന്നുകൂടി; no word added. Left.
- p. 1360 "recited Surat Maryam in their hearing" for ഓതിക്കേൾപ്പിച്ചപ്പോൾ ("recited for hearing"). Left.
- v. 89 "you may show thanks, may you not" for നന്ദി കാണിച്ചേക്കാമല്ലോ, as v. 6's "you may give thanks, may you not". Left.
- `part.json` verses "82-89", pages "1357-1366", PDF pages "138-147": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. No DOUBT markers in this part.
2. **Juz' 7 heading** printed inside the book's group 85–89 (TN in the file); the reviewer may prefer another placement.
3. **Verse numbering**: as parts 01–13 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| പണ്ഡിതാചാര്യന്മാർ | qissisun | scholar-masters |
| ആചാര്യന്മാർ / വിദ്വാന്മാർ | — | masters / learned men |
| പുരോഹിതന്മാർ | ruhban | priests |
| സന്യാസികൾ / സന്യാസ ജീവിതം | — | ascetics / the ascetic life |
| ഭക്തന്മാർ | — | devout men |
| ഗുരുവര്യന്മാർ | — | eminent teachers |
| ധർമാദ്ധ്യക്ഷന്മാർ | — | bishops |
| പാതിരിമാർ / പാതിരിയച്ചന്മാർ | — | padres / padre-fathers |
| മഠവാസികൾ / യോഗികൾ | — | monastery-dwellers / yogis |
| സുകൃതവാന്മാർ | muhsinun | the well-doers |
| ഇമാം അവർകൾ | — | the honourable Imam |
| മർക്കട മുഷ്ടി | — | obstinacy (as An-Nisa' 25) |
| വ്യർത്ഥവാക്ക് | al-laghw | the vain word |
| പ്രായശ്ചിത്തം | kaffarah | atonement (as part 09) |
