# Check: At-Tawbah part 16 (verses 120–129; Section 15 end, Section 16; end of the surah)

Checked on 2026-12-29 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 2048–2059 are PDF pp. 153–164 of `/mnt/project-files/quran/09. At-Taubah.pdf` (p. 164 is the PDF's last page). Each page was rendered at 150 dpi (gray) and read in full. Crops: p. 2057, the 18:6/62:2 lines and the ഇബ്റാഹീം നബി line (400 dpi); p. 2059, the dua and the three colophon lines (400 dpi), and a 600 dpi crop of the dua and the colophon together to compare their type weight. PDF word boxes (`pdftotext -bbox`) were used for the brackets on p. 2057 and the dots on pp. 2056 and 2058. The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 15 ends at the foot of p. 2047. This part starts with panel «120» at the top of p. 2048. It ends on p. 2059 with "… എന്നൊക്കെ ഓർമിപ്പിച്ചുകൊണ്ട് ഈ സൂറത്ത് അല്ലാഹു അവസാനിപ്പിക്കുന്നു.", the dua اللهم لك الحمد ولك المنة والفضل and the three-line colophon in ornate brackets. The rest of the page is blank. This is the end of the surah, and nothing is missing. Groups: [120–121] (panels p. 2048, table and commentary pp. 2049–2050), [122] (panels, table and commentary pp. 2050–2052), "വിഭാഗം - 16" on p. 2052 above panel «123», [123] (pp. 2052–2053), [124–125] (pp. 2053–2054), [126] (pp. 2054–2055), [127] (pp. 2055–2056), [128–129] (panels p. 2056, table and commentary pp. 2057–2059). No footnotes.
- **Page markers (point 1).** 2049–2059, one each. p. 2048 holds only panels, so it has no marker, and part 15 does not carry one either. Pages 2049, 2051, 2053, 2054, 2055, 2056 and 2057 have their marker where their commentary starts. 2050: "a huge *[p. 2050]* reward" (വമ്പിച്ച | പ്രതിഫലം). 2052: "the Quran commentators *[p. 2052]* are seen" (വ്യാഖ്യാ | താക്കൾ). 2058: "That is, *[p. 2058]* your falling" (അതാ | യത്). 2059: "that being *[p. 2059]* so" (എന്നി | രിക്കെ). Confirmed.
- **Malayalam (points 7, 12).** Every `verses.json` `ml` (10 verses) and every `words.json` `ml` (142 entries) was compared with the images. They match. Confirmed as printed: «124» വർധിപ്പിച്ചത് and then വർദ്ധിപ്പിക്കുന്നതാണ് in the same panel, and [അദ്ധ്യായവും] (ദ്ധ); «127» [അധ്യായവും] (ധ); «127» [തമ്മതമ്മിൽ] (split across lines as തമ്മ / തമ്മിൽ); «129» ‘അർശി‘ന്റെ and the closing ‘ inverted; the table's (കൃഫാലു) (a slip for കൃപാലു, mirrored with no TN, as the gloss reads "(gracious)"). ZWNJ in അത്‌നിമിത്തം and താഴ്‌വര matches the separated virama on the image. «122» പുറപ്പെട്ടു / പോകാവതുമല്ല is split across lines. The file has a space, and the image cannot settle it (see reviewer point 3).
- **Word tables (point 13).** Every Arabic–gloss pairing on pp. 2049, 2050, 2053, 2054, 2055 and 2057 was read on the image, gloss by gloss. All 142 are right. A script joined each verse's `ar` entries in order and compared them with the verse in `data/quran-uthmani.json` (pause marks dropped). All 10 verses match.
- **Quran Arabic (byte-exact check).** A script checked every bold Arabic segment and every `words.json` `ar` with plain `seg in text`, no normalisation. All 142 `ar` are byte-exact in their verses. The 11 bold Quran segments are byte-exact: صَرَفَ ٱللَّهُ قُلُوبَهُم (9:127); مِّنۡ أَنفُسِكُمۡ, عَزِيزٌ عَلَيۡهِ مَا عَنِتُّمۡ, حَرِيصٌ عَلَيۡكُم, بِٱلۡمُؤۡمِنِينَ رَءُوفٞ رَّحِيمٞ (9:128); هُوَ ٱلَّذِي بَعَثَ فِي ٱلۡأُمِّيِّـۧنَ رَسُولٗا مِّنۡهُمۡ (62:2); لَعَلَّكَ بَٰخِعٞ نَّفۡسَكَ (18:6); وَمَا عَلَيۡكَ أَلَّا يَزَّكَّىٰ (80:7); وَمَآ أَكۡثَرُ ٱلنَّاسِ (12:103); ٱلنَّبِيُّ أَوۡلَىٰ بِٱلۡمُؤۡمِنِينَ مِنۡ أَنفُسِهِمۡ (33:6); وَمَآ أَرۡسَلۡنَٰكَ إِلَّا رَحۡمَةٗ لِّلۡعَٰلَمِينَ (21:107). None needed re-copying. `npm run check` passes.
- **Honorifics (point 14).** Counted on the images: ﷺ 25 (p. 2049 2, p. 2051 8, p. 2053 3, p. 2056 2, p. 2057 5, p. 2058 5), (r) 2 (Abu Bakr p. 2053, Abu Hurairah p. 2058), (a) 0. Bare തിരുമേനി ×3 (p. 2053 "the noble Prophet also entered"; p. 2058 "the noble Prophet went somewhat beyond", "advises the noble Prophet") is "the noble Prophet" with no ﷺ. The English has the same counts. The English shows 26 ﷺ because the TN on p. 2057 names the sign once.

## Translator's points, decided

1. **Boundaries and markers.** Confirmed (see above).
2. **Colophon.** Read word by word on the 400 dpi crop: "﴿فرغ من تسويد هذه السورة المكية ليلة السبت ٩٧/٥/٤ هـ الموافق" / "٧٧/٤/٢٢ م ومن تبييضه ضحوة يوم الخميس ٩٩/٢/٦ هـ" / "الموافق ٧٩/١/٤ م﴾". The file has the same text, with the digits in the order they stand on the page. No initials are printed. Al-A'raf 19 and Al-An'am 17 set the weight of these lines as printed. On the 600 dpi crop the colophon is clearly in bold type and the dua above it in regular type, so the colophon is now bold and the dua stays plain (correction 7). The DOUBT keeps the likely meaning and the transcription notes. On المكية it now says only what the page shows: the colophon stands on At-Tawbah's last page under its running head, the book's introduction says the surah was revealed in Madinah, and whether المكية is a slip cannot be settled from the page. The speculation that the colophon was written for another surah was removed (correction 8).
3. **Dua DOUBT.** Kept, as at the end of every earlier surah (Al-A'raf 19: plain dua with a DOUBT giving the likely meaning).
4. **TN p. 2057 (ﷺ after ഇബ്റാഹീം നബി).** The 400 dpi crop shows "ഇബ്റാഹീം നബി ﷺയുടെ", the same sign as after നബി elsewhere on the page. The English mirrors it. The TN only states what the print has, so a reader does not take it for an error in the English. Kept. No earlier part has had this case.
5. **TN p. 2058 (18:6 from لَعَلَّكَ).** Removed (correction 2). The words quoted are the verse's own words, byte-exact, and the rest of the verse is left out after printed dots. At-Tawbah part 04 settled this case: 9:27 is quoted from يَتُوبُ without ثُمَّ and has no TN. Leaving out the prefixed فَ is the same kind of abridgement.
6. **Brackets and quotes.** p. 2057, 62:2: the word boxes show a bracket before هُوَ and one after مِنْهُمْ. The font draws them reversed (the opening one, beside അവൻ, as ")"), but the Arabic is fully enclosed. The English lacked the closing bracket, and it is now restored (correction 3). The unclosed ‘ of the 62:2 rendering is mirrored with no TN. Also mirrored: the ( مِنۡ أَنفُسِكُمۡ ) and later brackets, ‘murtadd‘s and the closing ‘ of «129», the unclosed bracket of the 18:6 rendering, and "setting out for war’" with no opening quote.
7. **Line-end joins; ധ/ദ്ധ.** Confirmed (see Malayalam).
8. **Slips and stray punctuation.** p. 2051: സമ്പാദിക്കുന്നവർപഠിപ്പിക്കപ്പെടേണ്ടവർ is run together with no stop, and the English mirrors that ("went away from the homeland those who must be taught"). p. 2052: the stray stop in "(2)യുദ്ധവിഷയത്തിലായാലും. വിജ്ഞാന…" is rendered by sense with no stop and no TN. p. 2057: ശ്രേഷ്ഠമാക്കി is rendered "(made him excellent)". words.json "is very Kind (gracious)" had a stray capital and is now "kind" (correction 6).
9. **Supplied subjects.** Checked. "The reason, when He commands thus" (കൽപിക്കുമ്പോൾ), "We have already stated" (p. 2053, പ്രസ്താവിച്ചുകഴിഞ്ഞിട്ടുണ്ട്), "The reply that He gives them" (p. 2054, following "the reply that Allah gives" two sentences before), "Allah also commands that … they must adopt" and v. 121 "without His recording it" (active രേഖപ്പെടുത്താതെ, where v. 120 has the passive രേഖപ്പെടുത്തപ്പെടാതെ "being recorded"). These are active verbs, and the subject comes from the context. Kept.
10. **Dots and Arabic (part 15 word-box method).** The word boxes put each set of dots on the left of the Arabic run, touching its last word: "…..", touching قُلُوبَهُم (p. 2056); "...", touching نَّفۡسَكَ (p. 2058, at the line's start); "….", touching ٱلنَّاسِ (p. 2058). Read as part 15 read them, they follow the Arabic and mark the rest of the verse as left out. The draft had all three before the Arabic, and they now follow it (corrections 1, 2, 4). The 18:6 dots are now "..." as the text layer has them (three dots), not "….".
11. **Renderings.** Kept: നാഥൻ "Lord" (as the table's "Rabb (is Lord)" and the glossary's Rabb = Lord; രക്ഷിതാവ് does not occur here); ധർമയുദ്ധം "righteous war" (At-Tawbah 10); പ്രവാചകൻ "prophet"; തിരുമേനി "the noble Prophet"; തന്റേടം "sense". Changed: ഉണർത്താറുള്ളത് "wont to awaken" → "wont to remind of", as earlier parts render ഉണർത്തുക "remind" or "alert" (correction 5).
12. **v. 122 panel.** The printed sentence "മതത്തിൽ … താക്കീത് ചെയ്യുവാനും വേണ്ടി അവർ കാത്തുസൂക്ഷിച്ചേക്കാമല്ലോ." has no stop or semicolon inside it. The English had a semicolon, and it is now a comma (correction 9). The rest is kept.
13. **Tables.** Confirmed (see above).
14. **Honorifics and markers.** Confirmed (see above).
15. **meta.json.** Left unchanged. "pages 1896-2059" is right, since p. 2059 is the surah's last page. Status "draft" is left, as in the completed surahs Al-A'raf (007) and Al-Anfal (008), whose meta.json files are still "draft".

Also p. 2055: the sentence "Even so, that sense does not come to them is indeed a wonder" was ungrammatical, and it now reads "Even so, it is indeed a wonder that sense does not come to them" (correction 10).

## Corrections made (before → after)

1. p. 2056: "The sentence ….. **صَرَفَ ٱللَّهُ قُلُوبَهُم**, to which" → "The sentence **صَرَفَ ٱللَّهُ قُلُوبَهُم**….., to which".
2. p. 2058: "….**لَعَلَّكَ بَٰخِعٞ نَّفۡسَكَ** *[TN: the verse (18:6) begins فَلَعَلَّكَ; the print quotes it from لَعَلَّكَ.]* (If" → "**لَعَلَّكَ بَٰخِعٞ نَّفۡسَكَ**... (If".
3. p. 2057: "(**هُوَ ٱلَّذِي … مِّنۡهُمۡ** What He said" → "(**هُوَ ٱلَّذِي … مِّنۡهُمۡ**) What He said".
4. p. 2058: "….**وَمَآ أَكۡثَرُ ٱلنَّاسِ** (Though" → "**وَمَآ أَكۡثَرُ ٱلنَّاسِ**…. (Though".
5. p. 2053: "Allah is often wont to awaken this reality." → "Allah is often wont to remind of this reality."
6. words.json v. 128 رَءُوفٞ: "is very Kind (gracious)" → "is very kind (gracious)".
7. p. 2059 colophon: plain → bold (printed in bold type; the dua stays plain, printed in regular type). The DOUBT now says "in bold as printed (the dua above it is in regular type)".
8. p. 2059 colophon DOUBT: "Whether this is a slip, or the colophon was written for another surah, cannot be settled from the page." → "Whether المكية is a slip cannot be settled from the page."
9. v. 122 `en`: "to warn them; they may keep guard" → "to warn them, they may keep guard".
10. p. 2055: "Even so, that sense does not come to them is indeed a wonder: this is the gist." → "Even so, it is indeed a wonder that sense does not come to them: this is the gist."

## Open doubts

DOUBT: 2 (p. 2059 dua meaning; p. 2059 colophon meaning and its السورة المكية). TN: 1 (p. 2057 ﷺ after ഇബ്റാഹീം നബി).

## Points for the reviewer

1. **Colophon (p. 2059).** It calls the surah المكية, while the book's introduction to At-Tawbah says "Revealed in Madinah". The page does not settle which is meant. The colophon is set bold because it is printed bold, and the dua plain because it is printed in regular type, as Al-A'raf 19 decided by weight.
2. **ﷺ after ഇബ്റാഹീം നബി (p. 2057).** It is mirrored with a TN. If the reviewer prefers no TN (the formula is not wrong for any prophet), the TN can go.
3. **«122» പുറപ്പെട്ടു പോകാവതുമല്ല.** It is split at a line end. The file keeps a space, while the second panel and the table write പുറപ്പെട്ടുപോ… joined. The image cannot settle it.
4. **p. 2052 stray stop.** "(2) Whether in the subject of war, or …" leaves out the stop the print has after യുദ്ധവിഷയത്തിലായാലും, as a slip rendered by sense.

## New terms

None.
