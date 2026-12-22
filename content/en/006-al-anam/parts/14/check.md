# Check: Al-An'am part 14 (verses 145–149)

Checked on 2026-12-21 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 135–147 (book pp. 1543–1555). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic; it drops most ﷺ). Hard spots were read on 300–500 dpi crops: p. 1543 panel «145» (‘വഹ്‌യ്’, മ്‌ളേച്ഛമാകുന്നു, ശബ്‌ദം), p. 1544 v. 145 table (വഹ്‌യ്, ഹറാമാക്കപെട്ടത്, മ്ലേച്ഛമാണ്, ശബ്‌ദം) and p. 1550 (ذِوظُفُرٍ).
- **Verse numbering.** Panels «145»–«149» match `data/quran-uthmani.json` 6:145–149 one to one. No numbering TNs.
- **Boundaries.** Part 13 ends on p. 1543 with "… അവർക്ക് രക്ഷയില്ലതന്നെ."; "വിഭാഗം - 18" and panel «145» follow directly. This part ends on p. 1555 with "… അവിടെ നോക്കിക്കൊള്ളട്ടെ. والله الموفق للصواب" directly above panel «150» (no heading). Nothing in between is missing.
- Groups: "### Section – 18" (no introduction) | *[Verse 145]* (panel p. 1543–1544, table and commentary p. 1544–1549) | *[Verses 146–147]* (panel «146» p. 1549–1550, table p. 1550, panel and table «147» p. 1550, joint commentary pp. 1550–1551) | *[Verses 148–149]* (panels pp. 1551–1552, joint table p. 1552, commentary pp. 1553–1555). Right. The 148–149 ending (PDF p. 147) is the group end nearest the suggested end page.
- Files: `part.json`, `verses.json` (5 verses), `words.json` (82 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. One footnote (p. 1547), present after its paragraph.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Confirmed as printed: panel «145» the outer quote ‘എനിക്ക് never closed, the dashes "പന്നിമാംസം-കാരണം, … മ്‌ളേച്ഛമാകുന്നു-അല്ലെങ്കിൽ"; panel «148» the closing ’ after ചെയ്യുമായിരുന്നില്ല with no opening quote, the dash after അറിവുമുണ്ടോ, and no end stop; v. 145 table ചിന്തപെട്ട, ഒരു നിഷിദ്ധമാക്കപെട്ടതും, ഹറാമാക്കപെട്ടത് (single പ, 300 dpi crop), ends "കരുണാനിധിയാണ്."; v. 146 table ends "സത്യം പറയുന്നവർതന്നെ."; v. 147 table no end stop; 148–149 table ends "മുഴുവൻ, എല്ലാവരെയും.".
- **Text-layer dashes.** The text layer has "(-വാനുദ്ദേശിക്കു)", "പന്നിമാംസം--", "--അല്ലെങ്കിൽ" (panel «145»), "(എനി---അപ്പോൾ)", "(തേടുന്ന---നിയമലംഘനം നടത്തുന്ന)-വന" (v. 145 table), "(-പറ്റി)" (panel «146»), "(അതിക്രമം---നിയമലംഘനം)-കൊണ്ട്" (v. 146 table), "(-മട്ടം പറയുക)-യല്ലാതെ" (v. 148 table). The images show single dashes or none (ഭക്ഷിക്കു(വാനുദ്ദേശിക്കു)ന്ന, എല്ലുമായി(പറ്റി), മതിപ്പിടുക(മട്ടം പറയുക)യല്ലാതെ …). The files follow the images.
- **ZWNJ.** Crops show a separated chandrakkala in panel «145» ‘വഹ്‌യ്’, മ്‌ളേച്ഛമാകുന്നു (മ് + ളേ) and ശബ്‌ദം, and in the v. 145 table വഹ്‌യ് and ശബ്‌ദം: ZWNJ kept. The table's മ്ലേച്ഛമാണ് is the stacked ല conjunct (300 dpi crop): no ZWNJ, right. (‘വഹ്‌യ്’ is written with ZWNJ in 3 earlier entries and without in about 25; ശബ്ദം without in Al-Ma'idah 02: point for the reviewer 5.)
- **Word tables.** Each pairing was checked on the images. Every `ar` is a byte-exact substring of its verse, in verse order (`npm run check`: 1912 of 1912 Al-An'am entries match).
- `[p. N]` markers 1544–1551 and 1553–1555; none for 1543 (part 13 carries it) and none for 1552 (panels and table only). 1544, 1550 and 1553 stand at the first commentary line. Mid-word splits: 1545 (വിവരിക്കു / വാനുള്ളത്, correction 3), 1546 "Madani surahs *[p. 1546]*" (സൂറത്തുക / ളുമാകുന്നു), 1547 "many statements *[p. 1547]* of many of them" (പ്രസ്താവ / നകളിൽ), 1549 "permissible *[p. 1549]*" (അനുവദ / നീയങ്ങളാണെന്നും), 1551 (അവ / രുടെ, correction 9), 1554 "those before them *[p. 1554]* too lied" (മുമ്പുള്ള / വരും), 1555 "those who are on the earth *[p. 1555]*" (ഭൂമിയി / ലുള്ളവർ). 1548: p. 1547 ends "… നിഷിദ്ധമായി പ്രഖ്യാപിക്കാമെന്ന്" and the English puts "is understood from this" after the marker. Right.
- **Honorifics** counted on the images: ﷺ 24 in the Malayalam (p. 1544 1, p. 1546 8, p. 1547 5, p. 1548 4, p. 1549 3, p. 1551 1, p. 1553 1, p. 1554 1) plus 1 inside the Arabic **نهى النبي ﷺ** (p. 1546) = 25; (r) 3 (p. 1546: after 'A'ishah, Malik, Razi); (a) 2 (p. 1551: Musa twice). The English has the same (its two further ﷺ are inside the p. 1546 DOUBT note).
- **Quran Arabic** (checked by script): **فَإِنَّهُۥ رِجۡسٌ** ×2, **قُل لَّآ أَجِدُ فِي مَآ أُوحِيَ** (6:145); **ذَٰلِكُمۡ فِسۡقٌ** (5:3; printed unvowelled ذلكم فسق, same wording, data form without TN); **إِنَّمَا حَرَّمَ** (2:173, 16:115); **أُحِلَّتۡ لَكُم بَهِيمَةُ ٱلۡأَنۡعَٰمِ** (5:1); **وَيُحِلُّ لَهُمُ ٱلطَّيِّبَٰتِ وَيُحَرِّمُ عَلَيۡهِمُ ٱلۡخَبَـٰٓئِثَ** (7:157, printed "- الاعراف" outside the bold); **يَسۡـَٔلُونَكَ مَاذَآ أُحِلَّ لَهُمۡۖ قُلۡ أُحِلَّ لَكُمُ ٱلطَّيِّبَٰتُ** (5:4, one segment with its internal ۖ, as part 11; "- المائدة" outside); **وَعَلَى ٱلَّذِينَ هَادُواْ** (6:146); **فَأۡتُواْ بِٱلتَّوۡرَىٰةِ فَٱتۡلُوهَآ إِن كُنتُمۡ صَٰدِقِينَ** (3:93); **سَيَقُولُ**, **كَذَٰلِكَ كَذَّبَ ٱلَّذِينَ مِن قَبۡلِهِمۡ**, **كَذَّبَ**, **لَوۡ شَآءَ ٱللَّهُ مَآ أَشۡرَكۡنَا** (6:148); **وَقَالَ ٱلَّذِينَ أَشۡرَكُواْ** (16:35), **وَقَالُواْ** (43:20), two segments; **قُلۡ فَلِلَّهِ ٱلۡحُجَّةُ ٱلۡبَٰلِغَةُ**, **فَلَوۡ شَآءَ لَهَدَىٰكُمۡ أَجۡمَعِينَ** (6:149); **فَمَن شَآءَ فَلۡيُؤۡمِن وَمَن شَآءَ فَلۡيَكۡفُرۡ** (18:29, no reference printed, none added); **وَلَوۡ شَآءَ رَبُّكَ لَجَعَلَ ٱلنَّاسَ أُمَّةٗ وَٰحِدَةٗ** (11:118); **وَلَوۡ شَآءَ رَبُّكَ لَأٓمَنَ مَن فِي ٱلۡأَرۡضِ كُلُّهُمۡ** (10:99); **وَلَوۡ شَآءَ ٱللَّهُ مَا ٱقۡتَتَلُواْ وَلَٰكِنَّ ٱللَّهَ يَفۡعَلُ مَا يُرِيدُ** (2:253); **وَأَعۡرِضۡ عَنِ ٱلۡمُشۡرِكِينَ** (6:106; printed unvowelled واعرض عن المشركين, same wording, data form without TN, the printed "...." kept); **وَلَوۡ شَآءَ ٱللَّهُ مَا فَعَلُوهُۖ فَذَرۡهُمۡ وَمَا يَفۡتَرُونَ** (6:137, internal ۖ kept). All byte-exact data-form substrings.
- **Other Arabic, as printed** (images): lexical words **دم**, **مَسْفُوح** (vowelled as printed, no tanwin), **دم مسفوح**, **فسقا**, **مكروه** ×2, **انعام**, **الطيبات**, **الرجس والخبيثات**, **علم الاصول**; **كَذَبَ** (p. 1554, the author's own contrast word; it happens to occur in the Quran too); hadith words **نهى النبي ﷺ**, **حرم النبي ص**; the footnote; the misprint **ذِو ظُفُرٍ** (TN; printed joined ذِوظُفُرٍ in the legacy font's spacing, 500 dpi crop: kasra under ذ, then و); the closing formulas **والله الهادى الى الصواب** (p. 1549) and **والله الموفق للصواب** (p. 1555).
- **References.** Su: Al-Baqarah 173 = 2:173, Su: Nahl 115 = 16:115, 7:157, Su: Hajj 30 = 22:30, Su: Nisa' 160 = 4:160, Su: Ali 'Imran 93 = 3:93, Su: Nahl 35 = 16:35, Zukhruf 20 = 43:20, Hud 118,119, Yunus 99, Al-Baqarah 253, verses 106, 107 and 137 of this surah: all match the content. Al-Ma'idah references follow the book's own numbering (one ahead of the site here): TNs below. Bible: Leviticus 11:4–8, Deuteronomy 14:7–8, Leviticus 7:23–25, as printed ("Leviticus: 11, at 4-8").
- **TNs (5), all confirmed**: p. 1544 "Su: Ma'idah:4" (the book's verse 4 is site 5:3, the carrion/blood verse; wording as part 11); p. 1545 "5:5" (correction 4); p. 1546 "2-ാം വചനത്തിൽ … (4-ാം വചനത്തിൽ) … രണ്ടാം വചനത്തിൽ … 4-ാം വചനത്തിൽ" (the book's verse 2 is the rest of site 5:1, as Al-Ma'idah part 01's TN; its verse 4 is 5:3; correction 6); p. 1548 "(5:5)" after the quotation of site 5:4 (wording as part 11); p. 1550 ذِوظُفُرٍ for the verse's ذِي ظُفُرٖ.
- **Print quirks mirrored without TN** (confirmed): p. 1545 ‘all that is licentiousness (…) never closed; p. 1546 no full stop after "… എന്നു പറഞ്ഞിരിക്കുന്നത്" (correction 5); p. 1547 "those that have long claws-" dash never closed, and "(He will make … (7:157)" bracket closed only by the reference; p. 1549 "-that all the hadiths …" dash never closed, "At the same time." with a full stop; p. 1551 "- here and in Suratun Nisa'-" and "(**…**) ’" spacing; p. 1554 no stop after "(… right way)" before "That is", "(**…**). And to give", "in the Quran -both in clear form …" dash never closed, the Hud gist bracket closed only by "(Hud: 118,119)"; p. 1555 the Yunus and Al-Baqarah gist brackets closed only by their references, no stop after "(Al-Baqarah:253)", "… own words - are wont" (space before the closing dash).
- **Slips rendered by sense, no TN** (confirmed on the images): p. 1544 പന്നിമാസം (പന്നിമാംസം) "swine-flesh"; p. 1547 നലെണ്ണമല്ലാത്തതൊക്കെ (നാലെണ്ണം) "other than those four"; p. 1554 യഥാർത്ഥ്യം (യാഥാർത്ഥ്യം) "This reality". None changes the meaning. ബൈബളിലെ / ബൈബ്ളിലെ (p. 1551) are spelling variants: "the Bible".
- **Tenses** (item 9 of the brief): «147» "if they are making you out to be false" (വ്യാജമാക്കുകയാണെങ്കിൽ), table "if they have made you out to be false" (വ്യാജമാക്കിയെങ്കിൽ); «148» "may say" (പറഞ്ഞേക്കും), "have made out to be false" (perfect വ്യാജമാക്കിയിരിക്കുന്നു), "until they taste" (രുചി നോക്കുന്നതുവരെ), table "until they taste (experienced)" as printed; v. 149 table لَهَدَىٰكُمۡ "He would indeed have put you …" for … തന്നെ ചെയ്തിരുന്നു, the counterfactual rendering every earlier table gives this form (Al-An'am 03 v. 35, 05 v. 58; An-Nisa' 17 v. 90). Kept.
- **Supplied subjects** (item 10): p. 1546 "When He said …", "what He has done …", "He has later said" (Allah, subject of the verses quoted); p. 1548 "He has stated", "He also reproaches", "He has later said" (Allah); p. 1551 "you must inform them" (അറിയിക്കണം; the Prophet, addressed in verse 147); p. 1554 "He commands the Prophet ﷺ" (Allah); p. 1555 "it says in Al-Baqarah" (the Quran, subject of the preceding sentence), "In verse 137 He said" (Allah, named in the preceding sentence). p. 1544 and p. 1553 name Allah. Kept. The mushriks' argument on p. 1553 stays in the first person as printed.
- `part.json` verses "145-149", pages "1543-1555", PDF pages "135-147": correct. `status` set to "checked", `checked_on` 2026-12-21.

## Corrections made (before → after)

### Wording and punctuation

1. p. 1544: "(that is, what has been slaughtered in the name of those other than Allah): these four things-" → "(…), these four things-". No colon is printed (… അറുക്കപ്പെട്ടത്) എന്നീ നാലു വസ്തുക്കൾ-); as part 11 removed an unprinted colon.
2. p. 1544: "Many of the facts that one needs to know about these four" → "Many of the facts that it is essential to know about these four". അത്യാവശ്യം അറിഞ്ഞിരിക്കേണ്ടുന്ന; അത്യാവശ്യം was not rendered.
3. p. 1544–1545: "However, what there is to explain a little here is about some matters, not stated in other places, that have been made clear in this *[p. 1545]* verse." → "However, it is about some matters, not stated in other places, having been made clear in this verse that there is a little here to explain *[p. 1545]*." The page break falls inside the last word (വിവരിക്കു / വാനുള്ളത്); "this verse" is on p. 1544. The new order follows the Malayalam (… വ്യക്തമാക്കപ്പെട്ടിട്ടുള്ളതിനെപറ്റിയാണ് ഇവിടെ അൽപം വിവരിക്കുവാനുള്ളത്).
4. p. 1545: "(See 5:5; 7:157 …)" → "(See 5:5 *[TN: the book's 5:5 is 5:4 in this site's numbering.]*; 7:157 …)". The author's Al-Ma'idah references in this part use his own numbering (p. 1544 "Ma'idah:4" = 5:3; p. 1548 "(5:5)" after the text of site 5:4), and his 5:5 is the verse "they ask you what has been made permissible … excellent things have been made permissible for you", site 5:4. TN worded as the p. 1548 one (and part 11's "the book's 5:4 is 5:3 …"). Site 5:5 ("This day the good things have been made lawful for you") also fits the point, so the TN only states the numbering: point for the reviewer 2.
5. p. 1546: "… made unlawful for you *[TN …]*. And no one has a difference of opinion …" → "… made unlawful for you no one, moreover, has a difference of opinion …". The print has no full stop after "… എന്നു പറഞ്ഞിരിക്കുന്നത്" (the next line begins രണ്ടാം വചനത്തിൽ); missing stops are mirrored. "And" was not printed; "moreover" renders the sentence-final താനും.
6. p. 1546 TN: "… is the second part of verse 1 in this site's numbering, … in the next sentence." → "… is the rest of verse 1 in this site's numbering, … in this sentence." placed after that (now single) sentence. "the rest of verse 1" is Al-Ma'idah part 01's wording for the book's verse 2.

### Arabic-only closing formulas (consistency with earlier parts)

7. p. 1549 **والله الهادى الى الصواب**: the DOUBT note ("Arabic only … It means: ‘And Allah is the guide to what is right.’") removed.
8. p. 1555 **والله الموفق للصواب**: the DOUBT note removed likewise.
   Closing formulas printed in Arabic only are kept bold, untranslated and without DOUBT in Al-An'am 07, 08 and 11 (**الله اعلم**, **والله الموفق والمعين**), Ali 'Imran 20–21, An-Nisa' 04, 12 and most Al-Baqarah parts (09 has **والله الموفق للصواب** itself, bare). Only Al-Baqarah 18 and 43 added a DOUBT (and Al-Baqarah 03 a bracketed translation). The p. 1547 footnote is different (substantive text, not a formula) and keeps its DOUBT, as the Arabic-only footnotes in Al-Baqarah 27 and 37.

### Page marker

9. p. 1550–1551: "because of *[p. 1551]* their breach of the law" → "because of their *[p. 1551]* breach of the law". The split word is അവ / രുടെ ("their"); the marker goes after it, as earlier parts ("the date palm *[p. 1539]*").

### വ്യാജമാക്കുക (settled rendering)

10. Panel «148»: "those before them too have given the lie" → "those before them too have made out to be false".
11. p. 1553: "(In like manner those before them too gave the lie)" and "‘those before them too gave the lie’ (**كَذَّبَ**)" → "… made out to be false" in both. Every earlier Al-An'am verse and table (parts 01–06, 13 entries) renders വ്യാജമാക്കുക "make out to be false", also without an object ("those who made out to be false", 6:11); panel «147» and its table in this part already do. The author's contrast on p. 1553 (വ്യാജമാക്കി كَذَّبَ, not വ്യാജം പറഞ്ഞു "told a lie" / കളവ് പറഞ്ഞു كَذَبَ "lied") reads as clearly with it.
12. v. 148 table كَذَّبَ: "gave the lie, called (it) a falsehood" → "made out to be false, treated as a lie". "(it)" was an unprinted bracket; കളവാക്കി is "treated as lies" in Al-Baqarah part 13.

### Word table

13. v. 148 table فَتُخۡرِجُوهُ: "for you then to bring it, making it plain (bring it out), so as to disclose" → "for you then to bring it (out) making it plain, so as to disclose". The printed bracket is only (പുറത്തു) "out", inside വെളിവാക്കി (പുറത്തു)കൊണ്ടുവരുവാൻ; "bring it" inside the bracket was unprinted.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics or silently corrected misprints were found apart from the above.

## Points the brief asked about

1. TNs: the four confirmed; p. 1545 TN added (correction 4); p. 1546 wording aligned with Al-Ma'idah part 01 (correction 6); p. 1544 and p. 1548 wording as part 11.
2. DOUBTs: p. 1546 അതിനു കാരണം kept (below); p. 1547 Arabic-only footnote kept, as the Al-Baqarah 27 and 37 footnotes; the two closing-formula DOUBTs removed (corrections 7–8).
3. ZWNJ: confirmed (above).
4. Table slips kept as printed (ചിന്തപെട്ട, നിഷിദ്ധമാക്കപെട്ടതും, ഹറാമാക്കപെട്ടത്); text-layer dashes dropped per the image: confirmed.
5. Print quirks: confirmed (above), plus correction 5.
6. Slips by sense: confirmed (above).
7. Commentary Arabic: confirmed (above).
8. Renderings: വ്യാജമാക്കുക corrections 10–12; ശൗര്യം "fierceness" (as 6:65) with (അഥവാ ശിക്ഷ) "(that is, punishment)"; ന്യായം "argument" in panel «149», the table (ന്യായം, തെളിവ് "the argument, the proof") and the p. 1554 gloss of the verse, but "justification" for ന്യായമുണ്ട് / ന്യായീകരണം in the commentary (pp. 1548, 1549, 1553, 1554; reviewer point 4); പ്രബലമായ "weighty" (panel «149» bracket, p. 1546 hadiths) and ബലപ്പെട്ട "strong" (p. 1549 hadiths); മ്ലേച്ഛം "filthy", മ്ലേച്ഛത "filthiness", ദുഷിച്ച "corrupt", വിശിഷ്ട "excellent", മതിപ്പിട്ടു പറയുക "speak by estimate" (as part 10), ഊഹം "conjecture", കുറ്റവാളികൾ "guilty ones", ധിക്കാരം "defiance", തോന്നിയവാസം "licentiousness", "the Sahabis", "the Rasul of Allah" in the hadith. Kept.
9. Tenses: confirmed (above).
10. Person and supplied subjects: confirmed (above).
11. Page markers: confirmed (above); corrections 3 and 9.
12. Honorifics: ﷺ 25 (24 + 1 in Arabic), (r) 3, (a) 2, confirmed.
13. References: confirmed (above).

## Open points for the reviewer

1. **DOUBT p. 1546** (kept): "ചിലതിൽ അതിനു കാരണം, നബി ﷺ ഹറാമാക്കിയ (حرم النبي ص) എന്നും കാണുന്നു" is printed clearly; "its reason" reads oddly and may be a slip for അതിനു പകരം "instead of that". The next sentence begins ഇതിനു കാരണം "the reason for this", which may have caused it.
2. **p. 1545 "5:5"**: TN added for consistency with p. 1548 (the author's 5:5 is site 5:4). Site 5:5 also says good things are made lawful, so a reader would not be misled without it; please confirm the TN is wanted.
3. **Arabic-only text**: the closing formulas (pp. 1549, 1555) are now bare bold like Al-An'am 07, 08 and 11, while the p. 1547 footnote keeps a DOUBT with its likely meaning ("That is, what is the thing from which the exception is made by illa, and what is the thing restricted by innama?"). Al-Baqarah 18 and 43 gave formulas a DOUBT; one practice may be wanted for all surahs.
4. **ന്യായം**: "argument" where it renders الحجة, "justification" for ന്യായമുണ്ട് / ന്യായീകരണം in the commentary (including p. 1554 "Allah has complete justification", which paraphrases the verse's "complete argument"). Please confirm.
5. **ZWNJ in ‘വഹ്‌യ്’**: kept here as the image shows it; about 25 earlier entries write വഹ്യ് without it, 3 with.
6. v. 148 table وَلَآ ءَابَآؤُنَا "our fathers too (doing) not" is a literal rendering of ഞങ്ങളുടെ പിതാക്കളും (ചെയ്ക) ഇല്ല; kept.

2 DOUBT markers. 5 TNs.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| മ്ലേച്ഛം / മ്ലേച്ഛത | rijs | filthy / filthiness, filth |
| വിശിഷ്ട വസ്തുക്കൾ / ദുഷിച്ച വസ്തുക്കൾ | tayyibat / khaba'ith | excellent things / corrupt things |
| ശൗര്യം | ba's | fierceness (as 6:65) |
| മതിപ്പിട്ടു പറയുക | khars | speak by estimate (as part 10) |
| ഊന്നുവടി | — | walking-stick |
| കാലിജന്തുക്കൾ | bahimat al-an'am | cattle animals (as Al-Ma'idah 01) |
| രിബ്ബീമാർ | — | rabbis |
| മാംസഭുക്ക് / ദന്തം / തേറ്റപല്ല് | — | flesh-eating / fangs / tusks |
