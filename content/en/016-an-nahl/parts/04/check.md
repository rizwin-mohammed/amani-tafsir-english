# Check: An-Nahl part 04 (verses 51–65)

An independent checker session checked this part on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md.

## What was compared

- **Source.** `/mnt/project-files/16. An-Nahl.pdf`, PDF pp. 35–45 = book pp. 2584–2594 (book page = PDF page + 2549). I read all eleven 150 dpi page images (gray) in full. I used 300 dpi crops for കല്‌പിക്കുന്നത് (v. 59) and ഇഛിക്കുന്ന (v. 57), and 500–900 dpi crops for the footnote Arabic on p. 2589. I used the text layer (ml2uni) for spelling only.
- **Scope.** The part starts with "വിഭാഗം - 7" and the v. 51 panel on p. 2584, below part 03's last words. It ends on p. 2594 with "… ദൃഷ്ടാന്തങ്ങൾ കണ്ടെത്തുവാൻ കഴിയുമെന്ന് അവസാനം ഉണർത്തുകയും ചെയ്തിരിക്കുന്നു.", directly above "വിഭാഗം - 9". The groups are: Section 7: 51–55, 56, 57–59, 60; "വിഭാഗം - 8" (p. 2590): 61, 62, 63–65. I accepted them.
- **Every sentence.** I compared the panels of vv. 51–65, all 149 word-table glosses, every commentary paragraph on pp. 2585–2594 and the footnote on p. 2589, one by one and in order. Nothing is missing and nothing is added beyond the fixes below. I checked negatives, conditions, tenses and who does what.
- **Malayalam in verses.json and words.json.** It matches the images. I confirmed these on the image: in v. 57 the panel has ഇഛിക്കുന്നതിനെയും and the table has ഇച്ഛിക്കുന്നതിനെയും. In v. 59 the panel's കല്‌പിക്കുന്നത് shows a separated virama, so the ZWNJ is kept. In v. 64 ഭിന്നാഭിപ്രായത്തിലായി-|രിക്കുന്നുവോ is one word across the page break. The v. 62 table entry for مُّفۡرَطُونَ spills to the top of p. 2592 (മുമ്പിൽ, where the panel has മുന്നിൽ: a spelling variant of the same word, so no TN).
- **Verse numbers, table verse numbers, markers.** All are correct. There are markers for pp. 2585–2594, one per page. p. 2584 holds only the section heading, panels and a table, so it has no marker. Settled practice says: "none for pages holding only panels and tables", and part 03 did the same for p. 2570.
- **Quran Arabic (byte-exact).** There are 7 bold Quran segments: 16:52 (وَلَهُ ٱلدِّينُ وَاصِبًا; the print has it hand-typed without vowels, but the words are the verse's own, so no TN), 16:55, 16:56, 43:19, 18:4, 16:62 and 16:59. I tested each one with a plain substring test against `data/quran-uthmani.json`, with no normalisation. All of them occur byte for byte. **معاذ الله** is a formula, given as printed. All 149 words.json `ar` occur byte for byte in their verse, in order (sequential find).
- **Honorifics.** I counted them on the images: ﷺ 1 (p. 2593), (r) 5 (p. 2585 Shawkani ×2; p. 2591 Ibn Jarir, Abu Hurairah ×2), (a) 0, തിരുമേനി 0. The English has the same counts.

## Translator's points, decided

1. **No 2584 marker.** This is settled practice (see above). Accepted.
2. **Group boundaries.** Accepted. The table spill and മുമ്പിൽ/മുന്നിൽ are covered above.
3. **Mirrored print features.** I confirmed each one on the images and mirrored it with no TN: the p. 2585 run-on after ഉണ്ടായിട്ടുണ്ട്; Shawkani's ‘ (p. 2585) is never closed; the p. 2586 prayer has no quote marks ("…! thus I prayed to Allah."); the p. 2588 run-on "…കഥ കഴിക്കേണമോ ഇതായിരിക്കും…"; the brackets opened before (43:19) and (18:4) on p. 2589 are not closed; Al Kahf 36 closes with a turned ‘ (rendered ’, as part 02); v. 64 has no final stop; v. 59 prints "അല്ലാ -(അറിയുക)". Accepted.
4. **Spellings** ഇഛിക്കുന്ന / ഇച്ഛിക്കുന്ന, the ZWNJ in കല്‌പിക്കുന്നത്, and the v. 64 page-break word. I confirmed all of them (see above). Accepted.
5. **Footnote Arabic.** I re-read it at 600 and 900 dpi. Every vowel in the file matches the print (e.g. الَّذِى, نَلِدِ البَنِينَا, لَيْسَ). The print sets اَمْرِ نَا with a space. ر never joins to the following letter, so the space is only a gap in the typesetting, and the word is kept as اَمْرِنَا. The DOUBT is reworded to say this, and the remark "short vowels render faintly" is removed. The DOUBT itself stays, as settled practice asks for Arabic-only footnotes.
6. **Supplied subjects.** In each of these the Malayalam is active with no subject printed, and the subject is clear from the context: "we think" (കരുതുന്നു), "they need not think" (കരുതേണ്ട), "He will indeed question", "He describes" (വിവരിക്കുന്നത്), "they narrate" (നിവേദനം ചെയ്യുന്നു), "what He said" (പറഞ്ഞത്), "That is what He said that He will give them respite", "He stated … did He not" (പ്രസ്താവിച്ചുവല്ലോ), "He points out", "as we saw" (കണ്ടത് പോലെ), "He has pointed out", "one makes statement", "one need not … one must", and "he will have to endure" (ബാക്കിയാക്കുന്നപക്ഷം). Accepted. p. 2588 "the moment a person hears the news that a daughter has been born to him that person's face …" renders ഒരാൾക്ക് ഒരു മകൾ പിറന്നിട്ടുണ്ടെന്ന വാർത്ത കേൾക്കേണ്ട താമസം അയാളുടെ മുഖം…. ഒരാൾക്ക് ("to a person") is split into the subject "a person" and "to him". No idea is added, and അയാളുടെ is "that person's". Accepted; see the reviewer points.
7. **Renderings.** I checked them against earlier parts by grep. ആരാധ്യൻ "one worthy of worship" (An-Nahl 02 v. 22, An'am, Ibrahim); കീഴൊതുക്കം "submissiveness" (An-Nahl 02, An-Nisa'); മഹാപരിശുദ്ധൻ "Supremely Holy" (An-Nahl 01, Yunus, Al-Isra'); കൈകാര്യക്കാരൻ "manager" (Yusuf, Al-A'raf tables); പ്രതാപശാലി "Majestic", അഗാധജ്ഞൻ "Profoundly Knowing" (Ibrahim, Al-Hijr); "By Allah indeed (I swear)" (Yusuf); നാഴിക "nazhika (of time)" (Yunus). All of these are kept. അന്ത്യസമയം is "the final Hour" in Al-An'am, Al-A'raf and Yusuf, so I changed "the Final Hour" (correction 5). സുഖമെടുക്കുക "take your enjoyment", ജൽപനം "babble", തോന്നിയവാസം "waywardness", ധിക്കാരികൾ "defiant ones": kept.
8. **New terms.** All kept: ശൈഖ്പൂജകൻമാർ "Shaikh-worshippers"; ‘ജാറ’ങ്ങൾ "‘Jaram’s"; പാമര ജനങ്ങൾ "ignorant common people"; നിസ്സഹകരണം "non-cooperation"; വായാടിത്തം പറയുക "chatter idly"; കേഡികൾ "rogues"; കാടപ്പക്ഷി "quail"; മോശകരം "disgraceful".
9. **Panel vs table, no TN.** v. 54: the table has തങ്ങളുടെ റബ്ബിനോട്, the panel റബ്ബിനോട്. The panel leaves a word out; the meaning is the same. v. 63: the table's അല്ലാഹു തന്നെയാണ lacks (സത്യം). This is also an omission. v. 58: the table's സന്തോഷമറിയിക്കപ്പെട്ടാൽ and the panel's സന്തോഷവാർത്ത അറിയിക്കപ്പെട്ടാലോ mean the same. None of these is a difference in meaning (unlike part 03's അതിന്റെ/അവയുടെ), so there is no TN. Accepted.
10. **Clause order.** I checked pp. 2585–86 (Shawkani, kept in the printed order), p. 2587 (kept), and p. 2591. On p. 2591 the quotation comes first in the print: ‘…’ എന്ന് ഒരാൾ പറയുന്നതായി അബൂഹുറയ്റഃ (റ) കേട്ടു. The English had "That a person was saying ‘…’ Abu Hurairah (r) heard." It now keeps the quotation first (correction 3).
11. **Panel bracket placements.** v. 56 "for those (the real state of whom) they do not know", v. 52 "(rightfully belonging)", v. 64 "for people who believe (other than)": all placed naturally. Accepted.

## Corrections (before → after)

1. p. 2586: "gave the warning ‘So, take your enjoyment;" → "‘Then, take your enjoyment;" (എന്നാൽ, as in the v. 55 panel "(Very well) then, take your enjoyment!").
2. p. 2587: "that they are not able to do any benefit or harm." → "… any benefit or harm to them." (the printed തങ്ങൾക്ക് had been left out).
3. p. 2591: "That a person was saying ‘The one who does wrong … indeed’ Abu Hurairah (r) heard." → "‘The one who does wrong … indeed’ thus Abu Hurairah (r) heard a person saying." (the author's order, with the quotation first).
4. p. 2589 footnote DOUBT: "Some short vowels render faintly on the image." → a note on the printed space in اَمْرِ نَا (the vowels were verified at 600–900 dpi).
5. p. 2592: "the Final Hour" → "the final Hour" (×2; the earlier parts' form).
6. v. 61 panel: "(then) by one nazhika (of time) they will …" → "(then) one nazhika (of time) they will …" ("by" is not printed; Yunus 49 has "a nazhika (of time)" with no preposition).
7. v. 62 panel: "that they are ones who will be brought forward (to it)" → "… who are brought forward (to it)" (കൊണ്ടുവരപ്പെടുന്നവർ is a present participle, as in the table "ones who are brought to the front").
8. v. 63 panel: "And for them there is a painful punishment too." → "For them there is a painful punishment too." (no conjunction is printed; the -ഉം of ശിക്ഷയുമുണ്ട് is the "too").

## Open DOUBTs and TNs

- 2 DOUBTs, kept:
  - p. 2586 തനി അവിശ്വാസികൾപോലും പറഞ്ഞുകേട്ട വാക്ക്: rendered literally. With ഇരിക്കട്ടെ ("let alone") the sentence may mean a word that even pure disbelievers have not been heard to say.
  - p. 2589: the footnote is Arabic only (the woman's poem). Its likely meaning is the translation in the paragraph above. The vowels were verified, and the joined اَمْرِنَا is explained in the DOUBT.
- 0 TNs.

## New terms

- ശൈഖ്പൂജകൻമാർ "Shaikh-worshippers"; ‘ജാറ’ങ്ങൾ "‘Jaram’s"; പാമര ജനങ്ങൾ "ignorant common people"; നിസ്സഹകരണം "non-cooperation"; വായാടിത്തം പറയുക "chatter idly"; കേഡികൾ "rogues"; കാടപ്പക്ഷി "quail"; മോശകരം "disgraceful".

## Points for the reviewer

- p. 2585: "who when hardships befall to those who are unable to do benefit and harm- … appeal for help" mirrors the printed order and has no comma after ബാധിക്കുമ്പോൾ. The "to those" belongs to "appeal for help", not to "befall".
- p. 2586: "When calamities come, it is to those who forgetting their own gods call upon Allah …". The printed comma after വരുമ്പോൾ is kept. The time clause belongs to "those who … call upon Allah".
- p. 2588: "the moment a person hears the news that a daughter has been born to him that person's face …" splits ഒരാൾക്ക് into "a person … to him". A passive ("the moment the news is heard that a daughter has been born to a person") is possible, if you prefer it.
- p. 2586: അത്രയുമല്ല is rendered "Not only that", the same as മാത്രമല്ല elsewhere. Literally it is "not just that much".
- v. 59 table يَدُسُّهُۥ: തട്ടി (മൂടി)ക്കളയുകയോ is rendered "to tuck it away (covering it)". "do away with it (covering it)" is an alternative.
- vv. 54, 58, 63: small wording differences between the panels and the tables, with no TN (point 9).

## Script checks

- 7 bold Quran segments are byte-exact (plain substring test, no normalisation). The formula معاذ الله is as printed. All 149 table `ar` are byte-exact and in order.
- Honorifics: ﷺ 1, (r) 5, (a) 0, "the noble" 0, the same as the print.
- Markers: 2585–2594, one each.
- `npm run check`: see the usage-log row.
