# Check: Al-A'raf part 10 (verses 106–127)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 95–106 (book pp. 1674–1685). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crops were used for the ZWNJ spots (വഹ്‌യ്, നമസ്‌ക്കരിക്കുന്ന, മുസ്‌ലിം in panel «126» and in the v. 126 table) and for the two readings الهتك on p. 1684.
- **Boundaries.** Part 09 ends on p. 1674 with "… അല്ലാഹു ഇത്രയധികം പ്രാധാന്യം കൽപിച്ചിരിക്കുന്നത്." and carries the [p. 1674] marker. This part starts directly below it with panel «106», so it has no [p. 1674] marker. It ends on p. 1685 with "… മൂസാ (അ) അവരെ സമാധാനിപ്പിക്കുകയും ധൈര്യപ്പെടുത്തുകയും ചെയ്തു അതെ,-", directly above panel «128». Nothing is missing at either end.
- **End point.** The part starts on PDF p. 95, so the suggested end is PDF p. 105. The [125–126] group ends on PDF p. 103, at the end of Section 14. The [127] group ends on PDF p. 106. PDF p. 106 is nearer (1 page against 2), so stopping at v. 127 is correct.
- **Groups.** [106–108]; the Section 14 heading (വിഭാഗം - 14, p. 1675, before panel «109»); [109–110], [111–112], [113–114], [115–116], [117–119], [120–122], [123–124], [125–126]; the Section 15 heading (വിഭാഗം - 15, p. 1682) and its introductory paragraph before panel «127»; [127]. Each matches the book's panels, tables and commentary.
- **Files.** `part.json`, `verses.json` (22 verses), `words.json` and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. There are no footnotes.
- **Numbering.** Panels «106»–«127» match `data/quran-uthmani.json` 7:106–127.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Kept as printed: panel «106» closing ’ only; panels «116» and «123» unclosed quotations; panel «117» ‘വഹ്‌യ് … ഇട്ടേക്കുക’ എന്ന്; panel «123» (ഗുഢ); v. 127 table നിശ്ചമായും and its final stop. ZWNJ confirmed at 300 dpi in വഹ്‌യ് («117»), നമസ്‌ക്കരിക്കുന്ന («120»), ‘മുസ്‌ലിം’കൾ («126») and മുസ്‌ലിംകളായി (v. 126 table).
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. Every `ar` is a byte-exact substring of its verse (`npm run check`).
- **Quran Arabic.** These are byte-exact from the data file, with pause marks dropped: 40:26 (the whole verse), 10:83 up to يَفۡتِنَهُمۡ, and وَيَذَرَكَ وَءَالِهَتَكَ (7:127, hand-typed in the book, given in the data-file form with no TN). The two readings on p. 1684 are printed alike as unvowelled الهتك. This was confirmed at 300 dpi. They are kept unbolded as word forms, like سحر / ساحر on p. 1676, with the author's glosses (alihataka) / (ilahataka). **ان شاء الله** (p. 1685) is bold and untranslated.
- **Page markers.** [p. 1675]–[p. 1683] fall at the first commentary line of each page. [p. 1684] falls at the break ഇസ്റാഈല്യരുടെ | ആൺകുട്ടികളെ, and [p. 1685] at the break മൂസാ നബി | (അ). Both are correct.
- **Honorifics.** Counted on the images, commentary only: (a) 18, (r) 1 (Ibn 'Abbas, Qatadah, Ibn Juraij, p. 1682), ﷺ 0. The English has the same.
- **Translator's points, decided on the images:**
  - End at v. 127: confirmed (see End point).
  - ജാലവിദ്യ "jugglery" and ജാലവിദ്യക്കാർ "jugglers": this is the glossary's magic-terms convention (ജാലവിദ്യ jugglery, ആഭിചാരം sorcery, ഇന്ദ്രജാലം conjuring, ചെപ്പടിവിദ്യ sleight of hand, മായതന്ത്രം illusion tricks, സിഹ്ർ sihr). It is used consistently.
  - Mirrored quirks, no TN: «106», «116», «117», «123» quotation marks; the "(Gist:" brackets on pp. 1683 and 1685 are unclosed; p. 1680 "!."; p. 1685 "(Yunus:83) That is" has no stop; p. 1675 has a comma splice; the part ends "yes,-". Each was confirmed on the images. On p. 1680, "(28:38; 79:24) that being so," is a single Malayalam sentence joined by എന്നിരിക്കെ, so a semicolon was put in (correction 3).
  - p. 1681 "… in another place (20:71). Allah has quoted.": the full stop after (20:71) is printed. It is kept as a mirrored print quirk (see Points for the reviewer).
  - Slips rendered by sense without TN: p. 1676 ജാലിവിദ്യ; p. 1682 കുരുതുവാനേ and പരാജപ്പെടുത്തുവാനുള്ള; p. 1683 പുറപ്പെടുവിക്കുയോ and നിശിപ്പിക്കുന്ന. The image has ആക്രോശിച്ചു on p. 1681 (the text layer has ആക്രാശിച്ചു).
  - Supplied subjects (all active in the Malayalam): p. 1675 "He commissioned … what He had appointed"; p. 1677 "When He appointed" (Allah is named later in the same sentence); p. 1679 "That He said"; p. 1685 "He says in Surah: Yunus"; p. 1676 "what we have explained before" (the author). Kept.
  - Possible unprinted words: p. 1681 ഒന്നു പഠിപ്പിക്കാം "I will teach you a lesson" (the English idiom for ഒന്നു പഠിപ്പിക്കുക); «117» (യുണ്ടാ) "made (up)"; «126» അതിൽ "in that"; «112» അങ്ങയുടെ അടുക്കൽ "to your presence". Kept. On p. 1677, "the brother" was changed to "his brother" (correction 1).
  - "Surah: Yunus" (സൂറഃ printed in full) against "Su:" (abbreviated); "Su: Al-Baqarah 102" for the unspaced അൽബക്വറഃ102. Kept.
  - ശതലക്ഷക്കണക്കിന് "by the hundreds of lakhs". Kept.
  - TN on p. 1676: the book prints (34:35) after സൂ: ശുഅറാഇൽ; the passage is 26:34–35. Kept.

## Corrections made (before → after)

1. p. 1677: "appointed for him the brother, the Prophet Harun (a)" → "appointed for him his brother, the Prophet Harun (a)" (സഹോദരൻ ഹാറൂൻ നബി (അ)).
2. p. 1680: "Their arrogance would not allow that" → "Their egotism would not allow that". Al-Baqarah part 44 fixed അഹന്ത as "egotism" (keeping "arrogance" for അഹങ്കാരം), and Al-A'raf part 01 follows it.
3. p. 1680: "(28:38; 79:24) that being so, how would he …" → "(28:38; 79:24); that being so, how would he …". This is punctuation only, for the എന്നിരിക്കെ clause.
4. p. 1676: "for all dazzling works whose reality is difficult to understand" → "for all sham works …" (പകിട്ടുവേലകൾ). Al-Baqarah fixed പകിട്ട് as "sham" ("arts of sham" for പകിട്ട് വിദ്യകൾ). The verb പകിട്ടാക്കുക in panel «116» and its table stays "dazzled".
5. v. 119 table, صَٰغِرِينَ: ml "ചെറിയവരായി (നിസ്സാരന്മാരായി)" → "ചെറിയവരായി (നിസ്സാരന്മാരായി)." The final stop is printed, as in the v. 127 table.

## Open DOUBTs and TNs

- No DOUBT markers.
- TN p. 1676: the book's (34:35) is the passage Ash-Shu'ara' 26:34–35.

## New terms (for the reviewer)

- ജാലവിദ്യക്കാരൻ / ജാലവിദ്യക്കാർ "juggler / jugglers" (from the glossary's ജാലവിദ്യ "jugglery"); സിഹ്റുകാരൻ (table) "a man of sihr".
- പകിട്ടാക്കുക (سَحَرُوٓاْ) "dazzled"; പകിട്ടുവേലകൾ "sham works" (correction 4).
- തന്ത്രം (مَكۡر) "stratagem", (ഗുഢ)തന്ത്രം "(secret) stratagem", as earlier parts; ഗൂഢാലോചന "conspiracy"; സൂത്രം "ruse"; സൂത്രപരമായ "crafty".
- ബഹിഷ്കരിക്കുക "banish", ബഹിഷ്കൃതർ "banished ones"; പുറത്താക്കുക "expel" (kept apart).
- സർവ്വാധിപത്യം "supreme authority"; സർവ്വാധികാരി "absolute ruler"; സിൽബന്ധികൾ "henchmen"; അമർഷം "resentment"; അരിശം "anger"; ആക്രോശിക്കുക "roar"; ഡംഭ് "pride"; ഔന്നത്യം "loftiness" (as earlier).
- ഇടകൊടുക്കുക "give respite" (as earlier); ഇളയുച്ച "late-morning" (as part 09).
- In word tables, the honorific അങ്ങ് is "(your honour)" beside നീ "you": "(to your honour)", "(your honour)", "(your honour's)". This is new.
- ശതലക്ഷക്കണക്കിന് "by the hundreds of lakhs"; ദൈവാവതാരങ്ങൾ "incarnations of god"; ധീരമനസ്കർ "brave-hearted ones"; രക്തസാക്ഷികൾ "martyrs".

## Points for the reviewer

- p. 1681: the book prints a full stop inside the sentence "… മറ്റൊരു സ്ഥലത്ത് (20:71). അല്ലാഹു ഉദ്ധരിച്ചിരിക്കുന്നു.", and the English mirrors it ("… in another place (20:71). Allah has quoted."). If Rizwin prefers, it can be joined: "Along with that, Allah has quoted in another place (20:71) that Fir'aun had also said that Musa is your leader who taught you sihr."
- Whether "(your honour)" is acceptable for bracketed അങ്ങ് forms in the word tables.
- നബിമാർ is "the prophets" on p. 1679, as in parts 06 and 08. Earlier parts also use "Nabis" in places.
