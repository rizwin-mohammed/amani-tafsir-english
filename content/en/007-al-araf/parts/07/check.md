# Check: Al-A'raf part 07 (verses 65–79)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 63–74 (book pp. 1642–1653). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. The Badr hadith Arabic on p. 1653 was also read on a 300 dpi crop.
- **Boundaries.** Part 06 ends on p. 1642 with the 22:46 quotation and carries the [p. 1642] marker. This part starts directly below it with വിഭാഗം - 9 and panel «65», so it has no [p. 1642] marker. It ends on p. 1653 with "… അതെന്നു മൊത്തത്തിൽ മനസ്സിലാക്കാം. الله اعلم". Panel «80» (Lut) follows on the same page. Nothing is missing at either end.
- **Groups.** The groups are [65–66], [67–69], [70], [71], [72], the Section 10 heading (p. 1647, before panel «73»), [73–74], [75–76] and [77–79]. Each matches the book's panels, tables and commentary. Panels «67»–«69» share one table and one commentary, and so do «73»–«74», «75»–«76» and «77»–«79».
- Files: `part.json`, `verses.json` (15 verses), `words.json`, `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are two footnotes, on pp. 1644 and 1648.
- **Numbering.** Panels «65»–«79» match `data/quran-uthmani.json` 7:65–79.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. These are kept as printed and rendered by sense with no TN:
  - ഭീഷണപ്പെടുത്തി… (panel «77»; the table has ഭീഷണിപ്പെടുത്തുന്നതുമായി);
  - അയക്കപെട്ടവൻ and (അയക്കപെട്ടവരിൽ), both with a single പ (v. 75 and v. 77 tables);
  - "ഞാൻ നങ്ങളെ" (p. 1651, for നിങ്ങളെ).

  The line-broken (മേഞ്ഞു)|തിന്നു in panel «73» is joined. The v. 71 table's رِجۡسٞ gloss reads മ്ലേച്ഛത (ശി|ക്ഷ) on the image, broken across two lines.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. Every `ar` is a byte-exact substring of its verse.
- **Quran Arabic.** All quotations are byte-exact substrings of the data file: 7:66 قَالَ ٱلۡمَلَأُ … قَوۡمِهِۦٓ, 7:65 أَخَاهُمۡ, 7:78 ٱلرَّجۡفَةُ, 11:67 ٱلصَّيۡحَةُ and 51:44 ٱلصَّـٰعِقَةُ. The non-Quran Arabic was transcribed from the image: ملأ, ابو رغال, the Badr hadith, and **الله اعلم** ×2 (bold and untranslated, as settled). References are kept as printed: "11-67" with a hyphen, "Su: al-Haqqah (6,7)", "(15:65,66)" and "verses 91,92".
- **Why `npm run check` does not list the Badr hadith as non-Quran Arabic.** Its wording, قد وجدنا ما وعدنا ربنا حقا فهل وجدتم, is word for word the wording of 7:44 (أَن قَدۡ وَجَدۡنَا مَا وَعَدَنَا رَبُّنَا حَقّٗا فَهَلۡ وَجَدتُّم). The check removes the vowel marks and matches the letters, so it finds the hadith inside 7:44 and counts it as a Quran match. The book presents it as the Prophet's ﷺ words at Badr, not as a verse. It is therefore kept as transcribed, unvowelled as printed, with no data-file text and no reference.
- **Page markers.** There are markers for pp. 1643–1653. Every page has commentary, so none is left out.
  - The markers at 1643 (നേതാക്കളു|മായിരിക്കുമല്ലോ), 1650 (ധിക്കാ|രത്തിലും) and 1652 (അങ്ങനെ | അവശേഷിച്ച) are confirmed.
  - The markers at 1647 (ഇവിടെ | വ്യക്തമാക്കപെട്ടിട്ടില്ല), 1649 (ഒരു | ശല്യമായി) and 1653 (എന്നും | അല്ലാഹു) fall between words, mid-sentence, and are placed correctly.
  - The markers at 1644, 1645, 1646, 1648 and 1651 are at the first commentary line of the page.
- **Honorifics.** Counted on the images: (a) 17, ﷺ 6 (p. 1651 ×2, p. 1653 ×4) and (r) 2 (Ahmad, 'Umar). The English has the same.
- **Footnotes.** p. 1644 "(\*) See pictures 4, 5." and p. 1648 "(\*) See picture 4" (no stop, as printed). Each is placed after its paragraph.
- **Mirrored print quirks, no TN.** All confirmed on the images:
  - Panel «70» opens a quotation and never closes it, and has a spaced " - ".
  - Panel «75» has a closing ’ with no opening mark.
  - On p. 1652 the 69:8 question has a closing ’ only.
  - The Badr hadith quotation on p. 1653 is never closed.
  - P. 1644 has no stop after വാസസ്ഥലം(\*).
  - P. 1652 has a full stop in "എന്നും (27:51). അവർ…".
  - On p. 1653 "…എന്നും | അല്ലാഹു പലപ്പോഴും എടുത്തു പറയാറുണ്ട്" leaves an "and" hanging, as printed.
  - The v. 76 table brackets "അഹംഭാവം (വലുപ്പം നടിച്ചവർ)" oddly, and this is rendered as printed.
- **Panel «69» dash.** The book prints "വേണ്ടി-നിങ്ങളുടെ" and "ഓർക്കുവിൻ-നിങ്ങൾ" with no spaces, and "പ്രാപിച്ചേക്കാം’ ." with a space before the stop. The English mirrors this.
- **Supplied subjects.**
  - p. 1646 "He destroyed that people" (നശിപ്പിച്ചു കളഞ്ഞു, Allah).
  - p. 1652 item 1: "He destroyed", "He says that He saved … He drowned".
  - Item 4: "He says …", "He would cut off" (മുറിച്ചു കളയുമെന്നും), "He destroyed", "He turned their land upside down".

  Each verb is active in the Malayalam and Allah is the subject implied by the context, so each is kept. No unprinted words were found.
- **Renderings.** These were checked against earlier parts:
  - ഒട്ടകം "camel" (the Malayalam does not say she-camel);
  - തെമ്മാടിത്തം "roguery" (Al-Baqarah);
  - നാശകാരികൾ "corrupters" (Ali 'Imran);
  - ഗുണകാംക്ഷി "well-wisher" (Al-A'raf part 06);
  - ഭോഷത്തം "foolishness" and വിഡ്ഢിത്തം "stupidity";
  - ജിഹ്വ "tongue";
  - ബദർ യുദ്ധം "battle of Badr";
  - (അ; ബു; മു) "(A; Bu; Mu)";
  - ആലോചിച്ചു നോക്കുക "Reflect and see!" and ഓർത്തു നോക്കുക "Think and consider!".
- `part.json`: verses "65-79", pages "1642-1653" and pdf_pages "63-74" are correct. `status` is set to "checked" and `checked_on` to 2026-12-28.

## Corrections made (before → after)

1. Panels «66» and «75», the v. 66 and v. 75 tables, and the p. 1643 commentary (the 7:66 gloss and the ملأ meanings): പ്രധാനികൾ "the chief ones" → "the chiefs". This follows part 06's correction 14 and Al-Baqarah. Example: "The chief ones who disbelieved" → "The chiefs who disbelieved"; "‘Chief ones, leaders, …’" → "‘Chiefs, leaders, …’".
2. p. 1643: "since the Prophet Hud (a) has been described as ‘their brother’" → "since He has described the Prophet Hud (a) as ‘their brother’". വിശേഷിപ്പിച്ചിരിക്കുന്നതുകൊണ്ട് is active, and Allah is the subject (settled practice).
3. p. 1643: "In other places too, describing thus some other Nabis as well as ‘their brother’ can be seen." → "In other places, it can be seen that He has thus described some other Nabis too as ‘their brother’." "as well as" read as "and", and the -ഉം belongs to വേറെയും ("some other Nabis too"). The verb is active.
4. p. 1644: "It is because of that that it was said, the successors after them." → "… that He said, …". Also "It is indicating all this that it was said that He increased" → "… that He said that He increased". പറഞ്ഞത് is active (Allah, in the verse).
5. p. 1645: "Allah alone may be worshipped" → "Allah alone should be worshipped" (ആരാധിക്കാവൂ, "only … should be worshipped").
6. Panel «73»: "Here is the camel of Allah (His own), as a sign for you!" → "Here is Allah's (own) camel, as a sign for you!". The printed bracket (വക) is placed naturally, as settled.
7. Panel «73»: "let it eat (grazing) in Allah's earth" → "let it (graze and) eat in Allah's earth" ((മേഞ്ഞു)തിന്നു).
8. p. 1651: "All fell over in their own dwelling places themselves and perished." → "All fell over right in their own dwelling places and perished." തന്നെ is emphatic; "themselves" was ambiguous.
9. p. 1653: "other than the prophets and the believers, -those belonging to the disbelievers-" → "… the believers -those belonging …". The comma was not printed (…സത്യവിശ്വാസികളുമല്ലാതെ-അവിശ്വാസികളിൽപെട്ടവർ-…).

## Open doubts

1 DOUBT marker, 1 TN.

1. p. 1652 തുരുമ്പുപോലെ (51:42) — kept. In Malayalam തുരുമ്പ് is "rust" and also "a bit of straw, a trifle" (as in the proverb of the drowning man clutching a തുരുമ്പ്). 51:42 has كَٱلرَّمِيمِ ("like decayed matter"). "like rust" stays in the text and the DOUBT gives both senses.
2. TN p. 1653: the book prints حقافهل with no space between حقا and فهل — kept. The image (300 dpi) confirms the joined form. A TN is warranted because an earlier part (the TN on the space after the article's alif) points out Arabic word-spacing slips. A reader might also take the joined form for a typing error on the site.

## New terms

None. ഭോഷത്തം "foolishness" and വിഡ്ഢിത്തം "stupidity" are used throughout this part.

## Points for the reviewer

- An Al-An'am table has the two words the other way round: വിഡ്‌ഢിത്തമായി "foolishly", ഭോഷത്താൽ "out of stupidity". This part uses ഭോഷത്തം "foolishness" and വിഡ്ഢിത്തം "stupidity". One pairing should be fixed in the glossary.
- The Badr hadith matches 7:44 word for word (see above), so `npm run check` counts it as a Quran match. It is presented as a hadith, as the book does.
- The p. 1652 item 3 reference (51:45) is printed for the thunderbolt and the "could not even stand". The thunderbolt is in 51:44 and the "could not stand" is in 51:45. The reference covers the passage, so there is no TN.
