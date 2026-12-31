# Check: An-Nahl part 02 (verses 22–29)

An independent checker session checked this part on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md.

## What was compared

- **Source.** `/mnt/project-files/16. An-Nahl.pdf`, PDF pp. 15–20 = book pp. 2564–2569 (book page = PDF page + 2549). I read all six 150 dpi page images (gray) in full, with 300 dpi crops for the v. 22 table line end. I used the text layer (ml2uni) for spelling only. I used the site text `/mnt/project-files/site-text/016/016_022-034.txt` as an aid only.
- **Scope.** The part starts at the heading "വിഭാഗം - 3" on p. 2564, below part 01's "… സമമാണ്താനും.". It ends on p. 2569 with "… സത്യവിശ്വാസികളുടെ സ്ഥിതിഗതികളെന്തായിരിക്കുമെന്ന് വിവരിക്കുന്നു:-", directly above the v. 30 panel. Groups: 22–23, 24–25, then "വിഭാഗം - 4" on p. 2567, then 26–27 and 28–29. Section 4 runs on to v. 34 (p. 2572). Ending after the 28–29 group keeps whole groups and the size near the target. Accepted.
- **Every sentence.** I compared the panels of vv. 22–29, every word-table gloss (87 entries), and all commentary paragraphs on pp. 2565, 2566, 2567, 2568 and 2569, one by one and in order. Nothing is missing. One added word was found and removed (correction 2). Negatives, conditions, tenses and who does what match. There are no footnotes in these pages.
- **Malayalam in verses.json and words.json.** It matches the images, with one join corrected (correction 4). Confirmed on the image: the v. 24 panel has പൂർവികന്മാരുടെ and the table has പൂർവ്വികന്മാരുടെ. The v. 25 panel has "കുറ്റ (ഭാര) ങ്ങൾ" and "അല്ലാ (-അറിയുക) !", with the spaces as printed. The v. 26 table has a double space in "മീതെ  നിന്ന്", set as a single space.
- **Verse numbers, table verse numbers, markers.** All correct. The markers are 2565–2569, one per page. 2564 is carried by part 01 and is not repeated. The 2567 marker falls inside the word പ്രചാ|രവേലകളും, so it stands before "propaganda".
- **Quran Arabic (byte-exact).** There are 2 bold segments: ٱلَّذِينَ تَتَوَفَّىٰهُمُ (16:28 words 1–2; الخ follows plain, as in Al-Hijr part 06) and ٱلَّذِينَ أُوتُواْ ٱلۡعِلۡمَ (16:27). I tested both with a plain substring test and no normalisation; both occur byte for byte. All 87 words.json `ar` occur byte for byte in their verse, in order (sequential find).
- **Honorifics.** I counted them on the images: ﷺ 4 (pp. 2565, 2566 ×2, 2568), (r) 3 (Ibn Mas'ud, Muslim, Ibn 'Umar), (a) 0, and തിരുമേനി "the noble Prophet" 1 (p. 2565). The English has the same counts.

## Translator's points, decided

1. **Scope.** Accepted (see above).
2. **Markers.** Accepted; 2567 stands before "propaganda".
3. **Quote glyphs.** v. 27: the print has a turned ‘ after എവിടെ!. It is kept in `ml`, and the English has ’, as in recent parts (Ibrahim 02–04, Ar-Ra'd 03–04). v. 28 opens with ‘ and closes after [മരണപ്പെടുത്തുന്നവർ]’; v. 29 has only the closing ’. Both are mirrored with no TN. Accepted.
4. **Square brackets** in vv. 25, 27, 28, 29 are printed. Kept. Accepted.
5. **Joined table glosses.** v. 22 "നിഷേധിക്കുന്ന (…)വയാകുന്നു" and "നടി|ക്കുന്നവരാണ്" were accepted. v. 22 "ഏക|ദൈവമാകുന്നു" was corrected to one word (correction 4). The 300 dpi crop shows no hyphen. This print breaks words at line ends with no hyphen, and the site text has ഏകദൈവമാകുന്നു. v. 25 "വഹിക്കു|(പേറു) വാൻ" was joined with no space; the site text agrees, so it was accepted. v. 27 "അപ|മാനപ്പെടുത്തും" and v. 28 "ഇട്ടുകൊ|ടുക്കും" and "നിങ്ങളായിരു|ന്നതുകൊണ്ട്" were accepted.
6. **Spacing.** Accepted as above.
7. **Renderings.** Accepted. അഹംഭാവം "arrogance", അഹംഭാവം നടിക്കുക "put on arrogance" and അഹംഭാവികൾ "arrogant ones" follow Al-Baqarah 06 and 13. കുറ്റം "offence" is as earlier parts. പുരാണകഥകൾ "ancient tales" is as Al-An'am 02. ജാലവിദ്യ "jugglery" is as Al-Baqarah 15. വഴിയെ "in due course" is as An-Nisa' 15. ദുർമാർഗം "the wrong path" stands against നേർമാർഗം "the right path", as Ibrahim 03 and Al-An'am 03 have it (Al-Baqarah has "misguidance"). (ആ) before a plural is "(those)", by settled practice. (കു) തന്ത്രം "(evil) stratagem" follows തന്ത്രം "stratagem" (Ali 'Imran 06). The new ones (ഐതിഹ്യങ്ങൾ, പഴംപുരാണങ്ങൾ, ജോൽസ്യം, ചേരിപിരിയുക, കീഴൊതുക്കം) are listed below.
8. **"ഇന്ന ആളുടെ" (p. 2568).** The image prints ഇന്ന ആളുടെ three times: "ഇന്ന ആളുടെ മകൻ ഇന്ന ആളുടെ മകൻ ഇന്ന ആളുടെ വഞ്ചനകളാണ്". The site text has it only twice. The print is the authority. "so-and-so son of so-and-so son of so-and-so" renders all three. No DOUBT is needed; see the reviewer points.
9. **Clause order** in vv. 23, 24, 27, 28 follows the print as far as English allows. Accepted.
10. **Supplied subjects.** p. 2565 "Again in one place He says" and p. 2569 "He describes" have no subject printed; Allah is clear from the context. On p. 2568, "He will ask" has അവൻ printed. On p. 2569, "what was said afterwards" is passive, because no subject is printed. Accepted.
11. **Added word.** രഹസ്യപരസ്യങ്ങളെല്ലാം has no "things" in it. Fixed (correction 2).
12. **"Arrogance means, defying …"** The comma is printed after എന്നാൽ. Accepted.
13. **References** are as printed: (Zumar 45), (40:60), (Ankabut 13), Su: An'am 93; Anfal 50; Muhammad 27, (Mu;Ti;Da.), (Bu.Mu.). Accepted.
14. **"Khalid ibn 'Uqbah"** stands for ഖാലിദുബ്നു ഉക്വ്ബത്ത്. Accepted; see the reviewer points.

## Corrections (before → after)

1. p. 2566: "From their sin-burdens too a share those arrogant ones will have to bear." → "From their sin-burdens a share too those arrogant ones will have to bear." (ഒരു പങ്കുംകൂടി: the "too" belongs to "a share").
2. p. 2569: "all their secret and public things are known to Allah" → "all their secret and public are known to Allah" ("things" is not printed; the wording now matches "Their secret and public" on p. 2565).
3. v. 22 table, إِلَٰهٞ وَٰحِدٞ: "is one single one worthy of worship, is the one God" → "is a single one worthy of worship, is the one God". The table has ഒരേ ആരാധ്യനാണ് without the panel's ഒരു, so it no longer shares the panel's "one single one".
4. v. 22 table `ml`: "ഒരേ ആരാധ്യനാണ്, ഏക ദൈവമാകുന്നു" → "ഒരേ ആരാധ്യനാണ്, ഏകദൈവമാകുന്നു" (a line-end break inside the compound; see point 5).

## Open DOUBTs and TNs

- 3 DOUBTs, kept:
  - v. 28 ഇല്ലാതെ "Not so". I verified the precedents it cites: Al-Anfal 01 and 02 have "Not so"; Al-Baqarah 13, 16 and 45 and Ali 'Imran 13 have "not without".
  - p. 2566 അവൻ പിൻപറ്റിയവരുടെ "of those whom he followed". The image clearly prints അവൻ, against അവനെ in the parallel clause.
  - p. 2569 ആധാരം "resort" (standing).
- 1 TN, kept: the v. 25 table has അവരെ വഴിപിഴപ്പിക്കുന്നവരുടെ ("of those who mislead them"), but the panel has യാതൊരു കൂട്ടരെ … തങ്ങൾ വഴിപിഴപ്പിക്കുന്നുവോ. I verified both on the image.

## New terms

- ഐതിഹ്യങ്ങൾ "legends"; പഴംപുരാണങ്ങൾ "old tales"; പുരാണങ്ങൾ "tales" (p. 2566); ജോൽസ്യം "fortune-telling"; ചേരിപിരിയുക "split into factions"; കീഴൊതുക്കം "submissiveness" (v. 28; Al-Baqarah 33 and An-Nisa' 13 have "submission"); പ്രചാരവേലകൾ "propaganda campaigns"; അന്ധവിശ്വാസങ്ങൾ "superstitions"; പാപഭാരം "sin-burden"; ചന്തി "buttock".

## Points for the reviewer

- v. 28 / p. 2569: കീഴൊതുക്കം is "submissiveness" here, but "submission" in Al-Baqarah 33 and An-Nisa' 13. One rendering may be wanted.
- p. 2566: ദുർമാർഗം is "the wrong path" here, set against "the right path". Al-Baqarah parts have "misguidance".
- p. 2568: the hadith has ഇന്ന ആളുടെ three times, rendered "so-and-so son of so-and-so son of so-and-so". The Malayalam order is literally "so-and-so's son, so-and-so's son, so-and-so's betrayals".
- p. 2566: ഖാലിദുബ്നു ഉക്വ്ബത്ത് is "Khalid ibn 'Uqbah". The print's -ത്ത് ending ('Uqbat) is not shown.
- v. 24 table: وَإِذَا قِيلَ പറയ (ചോദിക്ക) പ്പെട്ടാൽ is "when it is said (asked)", but the panel has "If". Both forms occur in earlier tables.

## Script checks

- 2 bold Quran segments, byte-exact (plain substring test, no normalisation). All 87 table `ar` are byte-exact and in order.
- Honorifics: ﷺ 4, (r) 3, (a) 0, noble Prophet 1, the same as the print.
- Markers 2565–2569, one each.
- `npm run check`: passes (exit 0).
