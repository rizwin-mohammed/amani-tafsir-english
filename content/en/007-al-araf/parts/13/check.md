# Check: Al-A'raf part 13 (verses 146–154)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 128–136 (book pp. 1707–1715). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300–900 dpi crops were used for panel «148» (ഉളളതായ), panel «150» (കല്‌പനക്കു) and the three Arabic idioms on p. 1710.
- **Boundaries.** Part 12 ends at the top of p. 1707 with "… എന്നുള്ള ഒരു താക്കീതാണ് അവസാനത്തെ വാക്യം." and carries the [p. 1707] marker. This part starts directly below it with panel «146», so it has no [p. 1707] marker. It ends on p. 1715 with "… വാസ്തവം അല്ലാഹുവിനറിയാം. അനന്തരം ഉണ്ടായ സംഭവമാണ് തുടർന്നു പറയുന്നത്." directly above panel «155». The [154] group ends mid PDF p. 136 (9 pages). Ending at [155–156] (PDF p. 140) would also be 2 pages from the suggested end, so the translator's choice is accepted.
- **Groups.** [146–147], the Section 18 heading (വിഭാഗം - 18, p. 1708, before panel «148»), [148–149], [150–151], the Section 19 heading (വിഭാഗം - 19, p. 1713, before panel «152»), [152–153], [154]. Each matches the book's panels, tables and commentary.
- **Files.** `part.json`, `verses.json` (9 verses), `words.json` (129 entries) and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. The part has no footnotes.
- **Numbering.** Panels «146»–«154» match `data/quran-uthmani.json` 7:146–154.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, after corrections 7–9. Kept as printed: the v. 147 table വ്യജമാക്കിയവർ (rendered by sense); panel «148» with no stop after "[ആരാധിച്ചു വന്നു]"; panel «153» തിൻമകൾ and the v. 153 table തിന്മകളെ.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. These entries are kept as printed: the three separate وَإِن يَرَوۡاْ entries in v. 146; بِرَأۡسِ and أَخِيهِ as two entries in v. 150; قَالَ رَبِّ as one entry in v. 151; وَفِي نُسۡخَتِهَا as one entry in v. 154. Fragment glosses such as "when fell" (v. 149), "when returned" (v. 150) and "when subsided" (v. 154) follow the table style of earlier parts.
- **Quran Arabic (byte-exact check).** A script confirmed that the only bold Quran segment, **وَكَذَٰلِكَ نَجۡزِي ٱلۡمُفۡتَرِينَ** (p. 1714), occurs byte for byte in 7:152 (plain `seg in text`, no normalisation). Every word-table `ar` is a byte-exact substring of its verse.
- **Unbolded Arabic idioms (p. 1710).** Checked on 600–900 dpi crops. The print has سَقَط فِي أيْدِيهِمْ (fatha on the س and on the ق, nothing on the ط, no fatha on the أ), عَضُّوا الانَامل (fatha on the ن) and نَكَسُوا عَلَى رُؤُوسِهِمْ (no superscript alef on على). The file now has these forms (correction 4). The print's line layout scrambles the order of the Arabic and the glosses: reading left to right, نَكَسُوا… stands before "(വിരൽ കടിച്ചു)". The English pairs each idiom with the gloss that fits its meaning: عَضُّوا الانَامل with "(bit the finger)" and نَكَسُوا… with "(became head downwards)". That is also the order of the Malayalam idioms in the same sentence (hand, tongue, head). Kept.
- **Page markers.** [p. 1708], [p. 1709] and [p. 1710] are correct. [p. 1710] is at the word break കൈവശമുണ്ടാ | യിരുന്ന. P. 1711 holds only panels and tables, so it has no marker. [p. 1712], [p. 1713] (at the word break ആലോ | ചന), [p. 1714] and [p. 1715] (at the word break എന്നു | മാണ്) are also correct.
- **Honorifics.** Counted on the images: (a) 17, (r) 3 (Ibn Mas'ud, Hasan Basri, Abu Qilabah), ﷺ 1 (p. 1708). The English has the same.

## Translator's points, decided on the images

1. End at [154]: accepted (see Boundaries).
2. p. 1710 idioms: the vowels were corrected to the print (correction 4). سَقَط gets a TN (correction 5) because verse 149, which the paragraph explains, has سُقِطَ. نَكَسُوا (the print) also differs from نُكِسُواْ in 21:65. It gets no TN, because the author gives it as an Arabic usage, not as a quotation of 21:65. `npm run check` lists it as "close but not exact" to 21:65 for that reason.
3. 7:152 quotation: byte-exact.
4. ളള / ള്ള: on the 300 dpi crop, panel «148» ഉളളതായ is drawn with the same glyph as ള്ള elsewhere on the page. Every earlier Al-A'raf part uses ള്ള, and so does An-Nisa' part 22. Both words were normalised (correction 7).
5. ZWNJ: the panel «150» crop shows a separated chandrakkala on ല in കല്‌പനക്കു. ZWNJ was added (correction 8), as in Al-A'raf parts 01 and 03 for കല്‌പിച്ച.
6. Mirrored quirks: all were confirmed on the images and kept with no TN. These are the quote mark in the middle of the word അഹം ‘ഭാവമെന്നാൽ, which the English places at "‘Arrogance means"; "Paradise: Then"; "(is this arrogance ? )"; the stray " , " (on p. 1708 after പര്യവസാനത്തെയും, at the end of the matching English clause); the p. 1709 comma splice; "he bit his hand. bit his tongue"; "?!."; the unclosed ‘ on p. 1714; and the missing stop in panel «148». "mission ." is kept as well, because the text layer has "ആളുമാണ് ." and the line break hides the gap on the image.
7. Slips rendered by sense, no TN: വ്യജമാക്കിയവർ, സഹോദന്, മാപ്പാക്കുകുയും, പറഞ്ഞയായി. None of them reverses the meaning.
8. Restructured sentences: kept. On p. 1712 the Taha 92–94 sentence is restructured, and its printed stop after ഭയപ്പെട്ടു now falls at the sentence end. Also kept on p. 1712: "He reproached with such things as:" for the closing എന്നൊക്കെ അദ്ദേഹം ആക്ഷേപിച്ചു. The p. 1713 Bible sentence and the p. 1714/1715 dashes and marker are kept too. No word is lost or added.
9. Supplied subjects: "He said" (p. 1710, Allah), "He commanded" (p. 1714, Allah) and "He also burnt the calf up" (p. 1714, Musa) are kept. Each verb is active in the Malayalam. On p. 1714 "He" refers to the Prophet Musa (a) (see p. 1710 and 20:97). "his men" for ആൾക്കാർ was changed (correction 1). "his brother" (p. 1709, for സഹോദരൻ) and "the brother" elsewhere are kept: the possessive is natural English and adds no meaning.
10. Renderings: checked against the glossary and earlier parts. അഹംഭാവം "arrogance", ഗർവ്വ് "pride" and അഹന്ത "egotism" match Al-Baqarah part 44 and Al-A'raf parts 04–11. The others are listed under New terms. തിരുമേനി: changed (correction 2).
11. Panel «149» "fell into hands" and the v. 149 table "when fell": kept as literal renderings of the idiom.
12. Panel «150»: "pulled it towards himself" is kept. English needs the object, and the table has അതു വലിച്ചുകൊണ്ട് "pulling it". "My mother's son" was changed (correction 6).
13. Table splits: as printed (see Word tables).
14. DOUBTs: both are kept (see below). Page markers and honorifics: confirmed.

## Corrections made (before → after)

1. p. 1708: "the egotism and pride of Fir'aun and his men ," → "… of Fir'aun and his people ,". ആൾക്കാർ is "people" in earlier parts (ഫിർഔന്റെ … ആൾക്കാർ "Fir'aun's people"), and on p. 1714 of this part (അതിന്റെ ആൾക്കാരുടെ "its people").
2. p. 1708: "The noble one said:" → "The noble Prophet said:". Al-A'raf part 08 (correction 13) made bare തിരുമേനി "the noble Prophet".
3. p. 1712: "and even made an attempt to kill (him)." → "… to kill him.". The bracket was not printed (കൊലപ്പെടുത്തുവാൻ പോലും ശ്രമം).
4. p. 1710 idioms, corrected to the print: سَقَط فِي أَيْدِيهِمْ → سَقَط فِي أيْدِيهِمْ (no fatha on the أ); عَضُّوا الانامل → عَضُّوا الانَامل; نَكَسُوا عَلَىٰ رُؤُوسِهِمْ → نَكَسُوا عَلَى رُؤُوسِهِمْ.
5. p. 1710: TN added after سَقَط فِي أيْدِيهِمْ: "*[TN: printed سَقَط, with a fatha on the س and on the ق; verse 149 has سُقِطَ.]*".
6. Panel «150» en: "My mother's son [brother of the same womb]" → "Son of my mother [brother of the same womb]". The same എന്റെ മാതൃപുത്രാ is "son of my mother" twice on p. 1712.
7. Panel «148» ml: ഉളളതായ → ഉള്ളതായ.
8. Panel «150» ml: കല്പനക്കു → കല്‌പനക്കു (ZWNJ).
9. Panel «151» ml: കരുണയുളളവനുമാകുന്നു → കരുണയുള്ളവനുമാകുന്നു.
10. Panel «151» en: "He [Musa] said: Rabb !" → "He [Musa] said: O Rabb !". Bare റബ്ബേ is "O Rabb" in earlier parts (Ali 'Imran 3:38, 3:40, 3:41).
11. Panel «154» en: "he took the tablets; in the writing in them" → "he took the tablets, in the writing in them". This mirrors the printed comma (എടുത്തു, അവയിലെ).

## Open DOUBTs and TNs

- DOUBT panel «150» കൊലപ്പെടുത്തുമാറാക്കുക "came near to killing me". The Malayalam is literally "brought it about that (they) would kill". The English follows وَكَادُواْ يَقۡتُلُونَنِي and the table's gloss.
- DOUBT p. 1713 "കൊത്തുളികൊണ്ട് ഭാഷ വരുത്തി" "fashioning with a chisel". ഭാഷ seems to mean "shape, form" here (Exodus 32:4: "fashioned it with a graving tool").
- TN p. 1710 سَقَط (correction 5).

## New terms (for the reviewer)

- നിന്ദ്യത "abasement"; ന്യായമില്ലാതെ "without right"; വിഫലമാകുക "become futile"; പൊളിയുക "collapse".
- പശു പൂജ / പശുവാരാധന "cow worship"; മുക്കുറ "lowing".
- മാതൃപുത്രാ "son of my mother" (table: "mother's son"); ഏകോദര സഹോദരാ "brother of the same womb"; പക്ഷക്കാരൻ "partisan".
- പാതകം "crime"; കൃത്യവിലോപം "dereliction of duty"; ബിദ്അത്ത് "bid'ah" (with the printed gloss അനാചാരം "wrong custom").
- (അ.ദാ.) "(A.Da.)" (Abu Dawud); "the Book of Exodus: 32, at 1 -6" (പുറപ്പാട് പുസ്തകം, in full).

## Points for the reviewer

- p. 1710: the print sets the idioms and glosses out of order (see Unbolded Arabic idioms). The English pairs each idiom with its gloss by sense.
- نَكَسُوا (p. 1710) is printed active, while 21:65 has نُكِسُواْ. It has no TN because the author gives it as a usage, not a quotation. Rizwin may want a TN as for سَقَط.
- p. 1714 "He also burnt the calf up": "He" is Musa (a). The reviewer may prefer "Musa (a)" if "He" could be read as Allah, though no name is printed.
- തിരുമേനി: Al-An'am and Al-A'raf part 04 have "the noble one"; Al-A'raf part 08 and this part have "the noble Prophet". One rendering should be fixed in the glossary.
